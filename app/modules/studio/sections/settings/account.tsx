import { useAuth } from "@operonstudio/auth";
import {
  Button,
  ErrorState,
  errorText,
  Field,
  Input,
  LoadingRows,
  Modal,
  Panel,
} from "@operonstudio/ui";
import { useMutation, useQuery } from "@tanstack/react-query";
import { type FormEvent, useState } from "react";
import {
  deleteAccountMutation,
  type LeavingWorkspace,
  leavingQuery,
} from "../../api";
import * as classes from "../../style";
import { ChangePassword } from "./password";

export const Account = () => {
  const { user } = useAuth();
  const [open, setOpen] = useState<"password" | "delete">();
  const close = () => setOpen(undefined);
  return (
    <Panel title="Your account">
      <div {...classes.settingStyle}>
        <p {...classes.mutedStyle}>You are signed in as {user?.email}.</p>
        <Button variant="outline" onClick={() => setOpen("password")}>
          Change password
        </Button>
      </div>
      <div {...classes.settingStyle}>
        <p {...classes.mutedStyle}>
          Deleting your account also deletes the workspaces that nobody else is
          in.
        </p>
        <Button variant="outline" onClick={() => setOpen("delete")}>
          Delete account
        </Button>
      </div>
      {open === "password" && <ChangePassword onClose={close} />}
      {open === "delete" && <DeleteAccount onClose={close} />}
    </Panel>
  );
};

const names = (
  workspaces: LeavingWorkspace[],
  outcome: LeavingWorkspace["outcome"],
) =>
  workspaces
    .filter((workspace) => workspace.outcome === outcome)
    .map((workspace) => workspace.name)
    .join(", ");

function DeleteAccount({ onClose }: { onClose: () => void }) {
  const [password, setPassword] = useState("");
  const leaving = useQuery(leavingQuery);
  const remove = useMutation({
    ...deleteAccountMutation,
    // The session is gone, so everything this page holds has to go too.
    onSuccess: () => window.location.replace("/"),
  });
  const blocked = names(leaving.data ?? [], "blocked");
  const deleted = names(leaving.data ?? [], "deleted");
  const left = names(leaving.data ?? [], "left");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    remove.mutate(password);
  };

  return (
    <Modal
      isOpen
      onClose={onClose}
      title="Delete your account?"
      size="sm"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            form="delete-account"
            variant="danger"
            disabled={!leaving.data || Boolean(blocked) || !password}
            loading={remove.isPending || remove.isSuccess}
          >
            Delete account
          </Button>
        </>
      }
    >
      {leaving.isError ? (
        <ErrorState onRetry={() => leaving.refetch()} />
      ) : leaving.isPending ? (
        <LoadingRows rows={2} />
      ) : blocked ? (
        <p {...classes.lineStyle}>
          You are the only owner of <b>{blocked}</b>, and other people work
          there. Invite another owner under Team, or delete the workspace first.
        </p>
      ) : (
        <form
          id="delete-account"
          method="post"
          onSubmit={submit}
          {...classes.formStyle}
        >
          {deleted && (
            <p {...classes.lineStyle}>
              Deleted with you, with everything in them: <b>{deleted}</b>.
            </p>
          )}
          {left && (
            <p {...classes.lineStyle}>
              You leave <b>{left}</b>. The other people there keep working.
            </p>
          )}
          <p {...classes.lineStyle}>This cannot be undone.</p>
          <Field
            label="Your password"
            htmlFor="delete-password"
            hint={
              remove.isError && (
                <span role="alert">
                  {errorText(
                    remove.error,
                    "The account was not deleted. Try again.",
                  )}
                </span>
              )
            }
          >
            <Input
              id="delete-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </Field>
        </form>
      )}
    </Modal>
  );
}
