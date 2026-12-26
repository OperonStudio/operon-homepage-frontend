import { Box, Button, errorText, Input } from "@operonstudio/ui";
import { useMutation } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { type FormEvent, useState } from "react";
import { merge, siteButtonStyle } from "../../site/style";
import { forgotApi } from "../api";
import * as classes from "../style";

export const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const ask = useMutation({ mutationFn: forgotApi });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    ask.mutate({ email });
  };

  return (
    <Box {...classes.authContainerStyle}>
      <Box {...classes.authCardStyle}>
        <h1 {...classes.authTitleStyle}>Reset password</h1>
        {ask.isSuccess ? (
          <output {...classes.authNoteStyle}>
            If there is an account for <b>{email}</b>, a link is on its way. It
            works once, for one hour. Look in spam if it does not come.
          </output>
        ) : (
          <>
            <Box {...classes.authSubtitleStyle}>
              We email you a link to choose a new one.
            </Box>
            <form method="post" onSubmit={submit} {...classes.authFormStyle}>
              <Box {...classes.authFieldStyle}>
                <label htmlFor="email" {...classes.authLabelStyle}>
                  Email
                </label>
                <Input
                  id="email"
                  size="lg"
                  {...classes.authInputStyle}
                  type="email"
                  name="email"
                  placeholder="name@company.com"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </Box>
              {ask.isError && (
                <p role="alert" {...classes.authErrorStyle}>
                  {errorText(ask.error, "The link was not sent. Try again.")}
                </p>
              )}
              <Button
                type="submit"
                size="lg"
                fullWidth
                disabled={ask.isPending}
                {...merge(siteButtonStyle, classes.authSubmitStyle)}
              >
                {ask.isPending ? "Sending…" : "Email me a link"}
              </Button>
            </form>
          </>
        )}
        <Box {...classes.authFooterStyle}>
          <Link to="/login" search={(prev) => prev} {...classes.authLinkStyle}>
            Back to sign in
          </Link>
        </Box>
      </Box>
    </Box>
  );
};
