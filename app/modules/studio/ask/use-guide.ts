import { errorText } from "@operonstudio/ui";
import { queryOptions, useMutation, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useScope } from "../scope";
import type { Draft } from "./chats";
import {
  type Answers,
  type Flow,
  nextStep,
  type Option,
  readAnswer,
} from "./flows";
import type { Reply } from "./reply";

interface GuideOptions {
  /** Tells one run of the questions from another. */
  id: string | number | undefined;
  /** Both absent while nothing is being asked. */
  flow: Flow | undefined;
  draft: Draft | undefined;
  onChange: (draft: Draft) => void;
  /** It was made. Another chat may be open by then. */
  onDone: (reply: Reply, draft: Draft) => void;
}

/** Asks the questions of a flow one at a time, and makes the result. */
export function useGuide({ id, flow, draft, onChange, onDone }: GuideOptions) {
  const { workspaceId, environmentId } = useScope();
  const [problem, setProblem] = useState("");

  const stepQuery = queryOptions({
    queryKey: ["ask", id, workspaceId, environmentId, draft],
    queryFn: async () => {
      if (!flow || !draft) throw new Error("Nothing is being asked");
      return await nextStep(flow, draft.answers, draft.editing);
    },
    enabled: Boolean(flow && draft),
  });
  const step = useQuery({
    ...stepQuery,
    // Keeps the last question in place while the next one is worked out.
    placeholderData: (last, query) =>
      query?.queryKey[1] === id ? last : undefined,
  });
  const ready = step.isPlaceholderData ? undefined : step.data;

  // Everything it needs goes in with it: by the time it is done, another chat
  // or workspace may be open.
  const create = useMutation({
    mutationFn: async ({
      flow,
      answers,
    }: {
      flow: Flow;
      answers: Answers;
      onDone: (reply: Reply) => void;
    }) => await flow.create(answers),
    onSuccess: (reply, { onDone }) => onDone(reply),
  });

  const reset = () => {
    create.reset();
    setProblem("");
  };
  const changeDraft = (change: Partial<Draft>) => {
    reset();
    if (draft) onChange({ ...draft, ...change });
  };

  const answer = (option: Option) => {
    const question = ready?.question;
    if (!draft || !question) return;
    const answers = { ...draft.answers, [question.key]: option };
    if (draft.answers[question.key]?.value !== option.value) {
      for (const reset of question.resets ?? []) delete answers[reset];
    }
    changeDraft({ answers, editing: undefined });
  };
  const cancel = () => changeDraft({ isCancelled: true, editing: undefined });
  const confirm = () => {
    if (!flow || !draft || !ready || create.isPending) return;
    setProblem("");
    const { answers } = ready;
    create.mutate({
      flow,
      answers,
      onDone: (reply) => onDone(reply, { ...draft, answers }),
    });
  };

  /** What is typed while something is being asked is the answer to it. */
  const type = async (text: string) => {
    if (create.isPending) return;
    if (/^cancel$/i.test(text)) return cancel();
    if (!ready) {
      return setProblem("The question has not loaded yet. Try again.");
    }
    if (!ready.question) {
      if (/^(confirm|yes)$/i.test(text)) return confirm();
      return setProblem("Confirm this, change an answer or cancel it first.");
    }
    if (ready.options?.length === 0) {
      return setProblem("Change an earlier answer, or cancel.");
    }
    const read = await readAnswer(ready, text).catch(
      () => "Your answer could not be checked. Try again.",
    );
    if (typeof read === "string") setProblem(read);
    else answer(read);
  };

  return {
    flow,
    draft,
    step,
    problem,
    answer,
    change: (editing: string) =>
      changeDraft({
        editing,
        // As they were read, such as Spain (ES) for "spain".
        answers: Object.fromEntries(
          Object.entries(draft?.answers ?? {}).map(([key, said]) => [
            key,
            ready?.answers[key] ?? said,
          ]),
        ),
      }),
    keep: () => changeDraft({ editing: undefined }),
    cancel,
    confirm,
    type,
    reset,
    isCreating: create.isPending,
    failure:
      create.error && flow ? errorText(create.error, flow.failed) : undefined,
  };
}

export type Guide = ReturnType<typeof useGuide>;
