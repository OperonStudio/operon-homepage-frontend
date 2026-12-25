import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "#/lib/page-head";
import { RegisterPage } from "#/modules/auth/register/index";

export const Route = createFileRoute("/register/")({
  head: () =>
    pageHead({
      title: "Create your Operon account",
      description: "Create an Operon account and make your first change.",
      path: "/register",
    }),
  component: RegisterPage,
});
