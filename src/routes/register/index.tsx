import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "#/lib/page-head";
import { RegisterPage } from "#/modules/auth/register/index";

export const Route = createFileRoute("/register/")({
  head: () => pageHead("/register"),
  component: RegisterPage,
});
