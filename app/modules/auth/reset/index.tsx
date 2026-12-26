import { Box, Button, errorText, Input } from "@operonstudio/ui";
import { useMutation } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { type FormEvent, useEffect, useState } from "react";
import { merge, siteButtonStyle } from "../../site/style";
import { MIN_PASSWORD, resetApi } from "../api";
import * as classes from "../style";

export const ResetPasswordPage = () => {
  const [token, setToken] = useState<string>();
  const [password, setPassword] = useState("");
  const reset = useMutation({ mutationFn: resetApi });

  // The token lets whoever has it in, so it does not stay in the address.
  useEffect(() => {
    const fromLink = window.location.hash.slice(1);
    if (fromLink) window.history.replaceState(null, "", "/reset");
    setToken((held) => held || fromLink);
  }, []);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (token) reset.mutate({ token, password });
  };

  return (
    <Box {...classes.authContainerStyle}>
      <Box {...classes.authCardStyle}>
        <h1 {...classes.authTitleStyle}>New password</h1>
        {reset.isSuccess ? (
          <output {...classes.authNoteStyle}>
            Your password was changed, and every browser was signed out.
          </output>
        ) : token === "" ? (
          <p {...classes.authNoteStyle}>
            Open this page from the link in the email.{" "}
            <Link to="/forgot" {...classes.authLinkStyle}>
              Ask for a new link
            </Link>
          </p>
        ) : (
          <>
            <Box {...classes.authSubtitleStyle}>
              Saving it signs you out everywhere else.
            </Box>
            <form method="post" onSubmit={submit} {...classes.authFormStyle}>
              <Box {...classes.authFieldStyle}>
                <label htmlFor="password" {...classes.authLabelStyle}>
                  New password
                </label>
                <Input
                  id="password"
                  size="lg"
                  {...classes.authInputStyle}
                  type="password"
                  name="password"
                  placeholder={`At least ${MIN_PASSWORD} characters`}
                  required
                  minLength={MIN_PASSWORD}
                  autoComplete="new-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
              </Box>
              {reset.isError && (
                <p role="alert" {...classes.authErrorStyle}>
                  {errorText(
                    reset.error,
                    "The password was not changed. Try again.",
                  )}
                </p>
              )}
              <Button
                type="submit"
                size="lg"
                fullWidth
                disabled={!token || reset.isPending}
                {...merge(siteButtonStyle, classes.authSubmitStyle)}
              >
                {reset.isPending ? "Saving…" : "Save new password"}
              </Button>
            </form>
          </>
        )}
        <Box {...classes.authFooterStyle}>
          <Link to="/login" {...classes.authLinkStyle}>
            {reset.isSuccess ? "Sign in" : "Back to sign in"}
          </Link>
        </Box>
      </Box>
    </Box>
  );
};
