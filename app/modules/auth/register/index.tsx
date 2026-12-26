import { Box, Button, Input } from "@operonstudio/ui";
import { Link } from "@tanstack/react-router";
import { merge, siteButtonStyle } from "../../site/style";
import * as classes from "../style";
import { useRegisterPage } from "./hook";

export const RegisterPage = () => {
  const { form, loading, handleRegister, handleFormChange } = useRegisterPage();
  const { email, name, password } = form;
  return (
    <Box {...classes.authContainerStyle}>
      <Box {...classes.authCardStyle}>
        <h1 {...classes.authTitleStyle}>Create your account</h1>
        <Box {...classes.authSubtitleStyle}>Start building with Operon</Box>

        <form
          method="post"
          onSubmit={handleRegister}
          {...classes.authFormStyle}
        >
          <Box {...classes.authFieldStyle}>
            <label htmlFor="name" {...classes.authLabelStyle}>
              Full name
            </label>
            <Input
              id="name"
              size="lg"
              {...classes.authInputStyle}
              type="text"
              name="name"
              placeholder="Jane Doe"
              required
              autoComplete="name"
              value={name}
              onChange={handleFormChange}
            />
          </Box>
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
            <label htmlFor="password" {...classes.authLabelStyle}>
              Password
            </label>
            <Input
              id="password"
              size="lg"
              {...classes.authInputStyle}
              type="password"
              name="password"
              placeholder="Enter Password"
              required
              autoComplete="new-password"
              value={password}
              onChange={handleFormChange}
            />
          </Box>
          <Button
            type="submit"
            size="lg"
            fullWidth
            disabled={loading}
            aria-label="Create account"
            {...merge(siteButtonStyle, classes.authSubmitStyle)}
          >
            {loading ? "Creating account…" : "Create account"}
          </Button>
        </form>

        <Box {...classes.authFooterStyle}>
          Already have an account?{" "}
          <Link to="/login" search={(prev) => prev} {...classes.authLinkStyle}>
            Sign in
          </Link>
        </Box>
      </Box>
    </Box>
  );
};
