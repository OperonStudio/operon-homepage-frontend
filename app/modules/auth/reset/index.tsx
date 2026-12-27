import { useAuth } from "@operonstudio/auth";
import { Box, Button, errorText, Input } from "@operonstudio/ui";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { type FormEvent, useEffect, useState } from "react";
import type { ApiError } from "#/common/interface";
import { merge, siteButtonStyle } from "../../site/style";
import { MIN_PASSWORD, resetAccountApi, resetApi } from "../api";
import * as classes from "../style";

export const ResetPasswordPage = () => {
  const [token, setToken] = useState<string>();
  const [password, setPassword] = useState("");
  const { refresh } = useAuth();
  // The save signs this browser out too, whoever was signed in.
  const reset = useMutation({ mutationFn: resetApi, onSuccess: refresh });
  const clear = reset.reset;

  // The token lets whoever has it in, so it does not stay in the address.
  // A second link opened in the same tab only changes the part after the #, and
  // the newest link is the one that counts.
  useEffect(() => {
    const read = () => {
      const fromLink = window.location.hash.slice(1);
      if (fromLink) {
        window.history.replaceState(null, "", "/reset");
        setPassword("");
        clear();
      }
      setToken((held) => fromLink || held || "");
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [clear]);

  const account = useQuery({
    queryKey: ["reset-account", token],
    queryFn: () => resetAccountApi({ token: token ?? "" }),
    enabled: Boolean(token) && !reset.isSuccess,
    staleTime: Number.POSITIVE_INFINITY,
    retry: false,
  });
  const email = reset.data?.email ?? account.data?.email;
  const isOldLink = (account.error as ApiError | null)?.status === 400;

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
            The password for <b>{email ?? "your account"}</b> was changed, and
            every browser was signed out of it.
          </output>
        ) : token === "" || isOldLink ? (
          <p {...classes.authNoteStyle}>
            {isOldLink
              ? "This link was used or is too old."
              : "Open this page from the link in the email."}{" "}
            <Link to="/forgot" {...classes.authLinkStyle}>
              Ask for a new link
            </Link>
          </p>
        ) : (
          <>
            <Box {...classes.authSubtitleStyle}>
              Saving it signs this account out everywhere.
            </Box>
            <form method="post" onSubmit={submit} {...classes.authFormStyle}>
              {/* Also tells a password manager whose password this is, so it
                  does not go on filling in the old one. */}
              {email && (
                <Box {...classes.authFieldStyle}>
                  <label htmlFor="email" {...classes.authLabelStyle}>
                    Account
                  </label>
                  <Input
                    id="email"
                    size="lg"
                    {...classes.authInputStyle}
                    type="email"
                    name="email"
                    autoComplete="username"
                    readOnly
                    value={email}
                  />
                </Box>
              )}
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
                    "No clear answer came back, so your password may or may not have changed. Try again, or sign in with the new one.",
                  )}
                </p>
              )}
              <Button
                type="submit"
                size="lg"
                fullWidth
                disabled={!token || account.isPending || reset.isPending}
                {...merge(siteButtonStyle, classes.authSubmitStyle)}
              >
                {reset.isPending ? "Saving…" : "Save new password"}
              </Button>
            </form>
          </>
        )}
        <Box {...classes.authFooterStyle}>
          <Link
            to="/login"
            state={reset.isSuccess ? { email } : undefined}
            {...classes.authLinkStyle}
          >
            {reset.isSuccess ? "Sign in" : "Back to sign in"}
          </Link>
        </Box>
      </Box>
    </Box>
  );
};
