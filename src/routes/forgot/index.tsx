import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "#/lib/page-head";
import { ForgotPasswordPage } from "#/modules/auth/forgot/index";

export const Route = createFileRoute("/forgot/")({
  head: () =>
    pageHead({
      title: "Reset your Operon password",
      description: "Get a link to reset your Operon password.",
      path: "/forgot",
    }),
  component: ForgotPasswordPage,
});
