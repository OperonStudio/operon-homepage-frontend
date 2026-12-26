import { Box, Button, Input } from "@operonstudio/ui";
import { Link } from "@tanstack/react-router";
import { merge, siteButtonStyle } from "../../site/style";
import * as classes from "../style";
import { useLoginPage } from "./hook";

export const LoginPage = () => {
  const { form, handleFormChange, loading, handleLogin } = useLoginPage();
  const { email, password } = form;
  return (
    <Box {...classes.authContainerStyle}>
      <Box {...classes.authCardStyle}>
        <h1 {...classes.authTitleStyle}>Sign in</h1>
        <Box {...classes.authSubtitleStyle}>Sign in to your Operon account</Box>

        {/* Without a method, a form sent before the script has loaded puts the
            password in the address. */}
        <form method="post" onSubmit={handleLogin} {...classes.authFormStyle}>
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
              onChange={handleFormChange}
            />
          </Box>
          <Box {...classes.authFieldStyle}>
            <Box {...classes.authLabelRowStyle}>
              <label htmlFor="password" {...classes.authLabelStyle}>
                Password
              </label>
              <Link
                to="/forgot"
                search={(prev) => prev}
                {...classes.authLinkStyle}
              >
                Forgot password?
              </Link>
            </Box>
            <Input
              id="password"
              size="lg"
              {...classes.authInputStyle}
              type="password"
              name="password"
              placeholder="Enter Password"
              required
              autoComplete="current-password"
              value={password}
              onChange={handleFormChange}
            />
          </Box>
          <Button
            type="submit"
            size="lg"
            fullWidth
            disabled={loading}
            aria-label="Sign in"
            {...merge(siteButtonStyle, classes.authSubmitStyle)}
          >
            {loading ? "Signing in…" : "Sign in"}
          </Button>
        </form>

        <Box {...classes.authFooterStyle}>
          Don&apos;t have an account?{" "}
          <Link
            to="/register"
            search={(prev) => prev}
            {...classes.authLinkStyle}
          >
            Create one
          </Link>
        </Box>
      </Box>
    </Box>
  );
};
