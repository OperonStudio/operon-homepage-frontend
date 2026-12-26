import {
  Button,
  errorText,
  Field,
  Input,
  Modal,
  toast,
} from "@operonstudio/ui";
import { useMutation } from "@tanstack/react-query";
import { type FormEvent, useState } from "react";
import { changePasswordApi, MIN_PASSWORD } from "#/modules/auth/api";
import * as classes from "../../style";

export function ChangePassword({ onClose }: { onClose: () => void }) {
  const [current, setCurrent] = useState("");
  const [password, setPassword] = useState("");
  const change = useMutation({
    mutationFn: changePasswordApi,
    onSuccess: () => {
      toast.success("Password changed. Every other browser was signed out.");
      onClose();
    },
  });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    change.mutate({ current, password });
  };

  return (
    <Modal
      isOpen
      onClose={onClose}
      title="Change your password"
      size="sm"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            form="change-password"
            disabled={!current || password.length < MIN_PASSWORD}
            loading={change.isPending}
          >
            Change password
          </Button>
        </>
      }
    >
      <form
        id="change-password"
        method="post"
        onSubmit={submit}
        {...classes.formStyle}
      >
        <p {...classes.lineStyle}>
          Every other browser is signed out. Connected agents keep working until
          you disconnect them.
        </p>
        <Field label="Current password" htmlFor="current-password">
          <Input
            id="current-password"
            type="password"
            autoComplete="current-password"
            value={current}
            onChange={(event) => setCurrent(event.target.value)}
          />
        </Field>
        <Field
          label="New password"
          htmlFor="new-password"
          hint={
            change.isError ? (
              <span role="alert">
                {errorText(
                  change.error,
                  "The password was not changed. Try again.",
                )}
              </span>
            ) : (
              `At least ${MIN_PASSWORD} characters.`
            )
          }
        >
          <Input
            id="new-password"
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </Field>
      </form>
    </Modal>
  );
}
