import { createFileRoute } from "@tanstack/react-router";
import { privateHead } from "#/lib/page-head";
import { ForgotPasswordPage } from "#/modules/auth/forgot/index";

export const Route = createFileRoute("/forgot/")({
  head: () => privateHead("Reset your Operon password"),
  component: ForgotPasswordPage,
});
