import { createFileRoute } from "@tanstack/react-router";
import { privateHead } from "#/lib/page-head";
import { ResetPasswordPage } from "#/modules/auth/reset/index";

export const Route = createFileRoute("/reset/")({
  head: () => privateHead("Choose a new Operon password"),
  component: ResetPasswordPage,
});
