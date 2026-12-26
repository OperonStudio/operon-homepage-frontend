import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "#/lib/page-head";
import { LoginPage } from "#/modules/auth/login/index";

export const Route = createFileRoute("/login/")({
  head: () =>
    pageHead({
      title: "Sign in to Operon",
      description: "Sign in to your Operon account.",
      path: "/login",
    }),
  component: LoginPage,
});
