import { useAuth } from "@operonstudio/auth";
import { errorText, toast } from "@operonstudio/ui";
import {
  queryOptions,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useState, useSyncExternalStore } from "react";
import { useCan, useScope } from "../scope";
import {
  type Chat,
  chatsKey,
  type Draft,
  noChats,
  readChats,
  subscribeToChats,
  type Turn,
  writeChats,
} from "./chats";
import {
  type Answers,
  type Flow,
  flowsFor,
  nextStep,
  type Option,
  readAnswer,
} from "./flows";
import { loadPlaces } from "./places";
import { type Reply, replyTo } from "./reply";

/** The chats of the overview: the open one, the past ones and what to do next. */
export function useAsk() {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const { workspaceId, environmentId } = useScope();
  const can = useCan();
  const key = chatsKey(user?.id ?? "", workspaceId);
  const chats = useSyncExternalStore(
    subscribeToChats,
    () => readChats(key),
    noChats,
  );
  const [openId, setOpenId] = useState<number>();
  const [searching, setSearching] = useState<{
    chatId: number;
    text: string;
  }>();
  const [problem, setProblem] = useState("");

  // `key` is the one a request began with, which may answer after the person
  // has moved to another workspace.
  const save = (change: (chats: Chat[]) => Chat[]) => {
    try {
      writeChats(key, change(readChats(key)));
    } catch {
      toast.error("This browser could not save the chat. Its storage is full.");
    }
  };
  const changeChat = (id: number, change: (chat: Chat) => Chat) =>
    save((all) => all.map((chat) => (chat.id === id ? change(chat) : chat)));

  const chat = chats.find(({ id }) => id === openId);
  const turn = chat?.turns.at(-1);
  const isAsking = Boolean(
    turn?.draft && !turn.reply && !turn.draft.isCancelled,
  );
  const draft = isAsking ? turn?.draft : undefined;

  const flows = flowsFor({ queryClient, workspaceId, environmentId });
  const stepQuery = queryOptions({
    queryKey: ["ask", turn?.id, workspaceId, environmentId, draft],
    queryFn: async () => {
      if (!draft) throw new Error("Nothing is being asked");
      return await nextStep(flows[draft.flow], draft.answers, draft.editing);
    },
    enabled: isAsking,
  });
  const step = useQuery({
    ...stepQuery,
    // Keeps the last question in place while the next one is worked out.
    placeholderData: (last, query) =>
      query?.queryKey[1] === turn?.id ? last : undefined,
  });
  const ready = step.isPlaceholderData ? undefined : step.data;

  const changeTurn = (
    chatId: number,
    turnId: number,
    change: Pick<Turn, "draft" | "reply">,
  ) =>
    changeChat(chatId, (current) => ({
      ...current,
      updatedAt: Date.now(),
      turns: current.turns.map((one) =>
        one.id === turnId ? { ...one, ...change } : one,
      ),
    }));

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

  const changeDraft = (change: Partial<Draft>) => {
    create.reset();
    setProblem("");
    if (chat && turn && draft) {
      changeTurn(chat.id, turn.id, { draft: { ...draft, ...change } });
    }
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
    if (!chat || !turn || !draft || !ready || create.isPending) return;
    setProblem("");
    const { answers } = ready;
    create.mutate({
      flow: flows[draft.flow],
      answers,
      onDone: (reply) =>
        changeTurn(chat.id, turn.id, { reply, draft: { ...draft, answers } }),
    });
  };

  /** What is typed while something is being asked is the answer to it. */
  const typeAnswer = async (text: string) => {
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

  const ask = async (question: string) => {
    const id = Date.now();
    const chatId = chat?.id ?? id;
    setOpenId(chatId);
    setSearching({ chatId, text: question });
    const { places, missing } = await loadPlaces(
      queryClient,
      workspaceId,
      environmentId,
    );
    const { starts, ...reply } = replyTo(question, { places, can });
    for (const list of missing) {
      reply.text += ` ${list} did not load, so they were not searched.`;
    }
    const next: Turn = starts
      ? { id, question, draft: starts }
      : { id, question, reply };
    save((all) => {
      const current = all.find((one) => one.id === chatId);
      return [
        {
          id: chatId,
          title: current?.title ?? question.slice(0, 80),
          updatedAt: id,
          turns: [...(current?.turns ?? []), next],
        },
        ...all.filter((one) => one.id !== chatId),
      ];
    });
    setSearching(undefined);
  };

  const open = (id?: number) => {
    setOpenId(id);
    setProblem("");
    create.reset();
  };

  return {
    chats,
    turns: chat?.turns ?? [],
    searching: searching?.chatId === openId ? searching?.text : undefined,
    isAsking,
    send: (text: string) => (isAsking ? typeAnswer(text) : ask(text)),
    open,
    rename: (id: number, title: string) =>
      changeChat(id, (current) => ({ ...current, title })),
    remove: (id: number) =>
      save((all) => all.filter((current) => current.id !== id)),
    guide: {
      flows,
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
      isCreating: create.isPending,
      failure:
        create.error && draft
          ? errorText(create.error, flows[draft.flow].failed)
          : undefined,
    },
  };
}

export type Guide = ReturnType<typeof useAsk>["guide"];
