import {
  Alert,
  Button,
  Checkbox,
  ErrorState,
  LoadingRows,
  Panel,
  PanelRow,
} from "@operonstudio/ui";
import { type RefObject, useEffect, useRef, useState } from "react";
import { mutedStyle } from "../style";
import type { Draft } from "./chats";
import {
  type Answers,
  type Flow,
  manyOf,
  type Option,
  valuesOf,
} from "./flows";
import * as classes from "./style";
import type { Guide } from "./use-guide";

/** What was answered so far. With `onChange` each answer can be gone back to. */
function Answered({
  flow,
  answers,
  caption,
  onChange,
}: {
  flow: Flow;
  answers: Answers;
  caption?: string;
  onChange?: (key: string) => void;
}) {
  const rows = flow.questions.filter(({ key }) => answers[key]);
  if (rows.length === 0) return null;
  return (
    <Panel title={flow.title} caption={caption}>
      {rows.map(({ key, label }) => (
        <PanelRow
          key={key}
          label={<span {...mutedStyle}>{label}</span>}
          value={<span {...classes.answerStyle}>{answers[key].label}</span>}
          meta={
            onChange && (
              <Button
                size="sm"
                variant="ghost"
                aria-label={`Change ${label.toLowerCase()}`}
                onClick={() => onChange(key)}
              >
                Change
              </Button>
            )
          }
        />
      ))}
    </Panel>
  );
}

/** Guided questions that are over, one way or the other. */
export function ClosedGuide({ flow, draft }: { flow: Flow; draft: Draft }) {
  return (
    <>
      <Answered flow={flow} answers={draft.answers} />
      {draft.isCancelled && (
        <p {...classes.textStyle}>Cancelled. Nothing was created.</p>
      )}
    </>
  );
}

/** One question at a time, then a summary to confirm, change or cancel. */
export function OpenGuide({
  guide,
  composer,
}: {
  guide: Guide;
  composer: RefObject<HTMLTextAreaElement | null>;
}) {
  const { flow, draft, step, problem, failure, isCreating } = guide;
  const { question, line, options, answers = {} } = step.data ?? {};
  const said = problem || failure || (!draft?.editing && step.data?.problem);
  const lineRef = useRef<HTMLParagraphElement>(null);
  const at = step.data && `${question?.key ?? "summary"} ${draft?.editing}`;

  // A pressed button leaves the focus behind it. Somebody typing keeps theirs.
  useEffect(() => {
    if (!at) return;
    window.scrollTo(0, document.body.scrollHeight);
    if (document.activeElement === composer.current) return;
    const isTyped = question && !options;
    (isTyped ? composer.current : lineRef.current)?.focus();
  }, [at, question, options, composer]);

  const cancel = (
    <Button variant="ghost" onClick={guide.cancel} disabled={isCreating}>
      Cancel
    </Button>
  );

  if (step.isError) {
    return (
      <>
        <ErrorState
          title="The next question did not load"
          onRetry={() => step.refetch()}
        />
        <div {...classes.optionsStyle}>{cancel}</div>
      </>
    );
  }
  if (!flow || !draft || !step.data) return <LoadingRows rows={2} />;

  return (
    <>
      <Answered
        flow={flow}
        answers={draft.editing ? { ...draft.answers, ...answers } : answers}
        caption={question ? undefined : line}
        onChange={isCreating ? undefined : guide.change}
      />
      <p ref={lineRef} tabIndex={-1} {...classes.lineStyle}>
        {!question
          ? "Is this right?"
          : options?.length === 0
            ? question.empty
            : line}
      </p>
      {question && options?.length !== 0 && (
        <p {...classes.hintStyle}>
          {options
            ? question.many
              ? "Tick the ones you need, or type the whole list below."
              : "Choose one, or type it below."
            : "Type your answer below."}
        </p>
      )}
      {said && <Alert variant="error">{said}</Alert>}
      <div {...classes.optionsStyle}>
        {question?.many ? (
          <ChooseMany
            key={question.key}
            options={options ?? []}
            chosen={valuesOf(draft.answers[question.key])}
            onDone={guide.answer}
          />
        ) : question ? (
          (options ?? question.shortcuts)?.map((option) => (
            <Button
              key={option.value}
              variant="outline"
              onClick={() => guide.answer(option)}
            >
              {option.label}
            </Button>
          ))
        ) : (
          <Button onClick={guide.confirm} loading={isCreating}>
            Confirm
          </Button>
        )}
        {draft.editing && draft.answers[draft.editing] && (
          <Button variant="ghost" onClick={guide.keep}>
            Keep {draft.answers[draft.editing].label}
          </Button>
        )}
        {cancel}
      </div>
    </>
  );
}

/** Several answers at once. What is already chosen starts ticked. */
function ChooseMany({
  options,
  chosen,
  onDone,
}: {
  options: Option[];
  chosen: string[];
  onDone: (answer: Option) => void;
}) {
  const all = [
    ...options,
    ...chosen
      .filter((value) => !options.some((option) => option.value === value))
      .map((value) => ({ value, label: value })),
  ];
  const [values, setValues] = useState(
    chosen.length > 0 ? chosen : options.map(({ value }) => value),
  );
  return (
    <div {...classes.manyStyle}>
      {all.map(({ value, label }) => (
        <Checkbox
          key={value}
          label={label}
          checked={values.includes(value)}
          onChange={() =>
            setValues(
              all
                .map((option) => option.value)
                .filter((one) => values.includes(one) !== (one === value)),
            )
          }
        />
      ))}
      <Button
        disabled={values.length === 0}
        onClick={() => onDone(manyOf(values))}
      >
        Continue
      </Button>
    </div>
  );
}
