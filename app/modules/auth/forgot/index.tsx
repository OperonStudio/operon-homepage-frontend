import { Box, Button, Input } from "@operonstudio/ui";
import { Link } from "@tanstack/react-router";
import { merge, siteButtonStyle } from "../../site/style";
import * as classes from "../style";
import { useForgotPasswordPage } from "./hook";

export const ForgotPasswordPage = () => {
  const { form, handleFormChange, handleReset } = useForgotPasswordPage();
  const { email } = form;
  return (
    <Box {...classes.authContainerStyle}>
      <Box {...classes.authCardStyle}>
        <h1 {...classes.authTitleStyle}>Reset Password</h1>
        <Box {...classes.authSubtitleStyle}>
          Enter your email to receive a reset link
        </Box>

        <form onSubmit={handleReset} {...classes.authFormStyle}>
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
              value={email}
              onChange={handleFormChange}
            />
          </Box>
          <Button
            type="submit"
            size="lg"
            fullWidth
            {...merge(siteButtonStyle, classes.authSubmitStyle)}
          >
            Send Reset Link
          </Button>
        </form>

        <Box {...classes.authFooterStyle}>
          Remembered your password?{" "}
          <Link to="/login" {...classes.authLinkStyle}>
            Sign in
          </Link>
        </Box>
      </Box>
    </Box>
  );
};
