import { createFileRoute } from "@tanstack/react-router";
import { privateHead } from "#/lib/page-head";
import { LoginPage } from "#/modules/auth/login/index";

export const Route = createFileRoute("/login/")({
  head: () => privateHead("Sign in to Operon"),
  component: LoginPage,
});
