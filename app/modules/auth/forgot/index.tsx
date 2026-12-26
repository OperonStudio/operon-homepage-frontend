import { Box } from "@operonstudio/ui";
import { Link } from "@tanstack/react-router";
import * as classes from "../style";

export const ForgotPasswordPage = () => (
  <Box {...classes.authContainerStyle}>
    <Box {...classes.authCardStyle}>
      <h1 {...classes.authTitleStyle}>Reset password</h1>
      <Box {...classes.authSubtitleStyle}>
        Resetting a password is not available yet.
      </Box>
      <Box {...classes.authFooterStyle}>
        <Link to="/login" {...classes.authLinkStyle}>
          Back to sign in
        </Link>
      </Box>
    </Box>
  </Box>
);
