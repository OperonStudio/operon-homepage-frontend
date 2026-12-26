import { createFileRoute } from "@tanstack/react-router";
import { ORGANIZATION, pageHead, software, WEBSITE } from "#/lib/page-head";
import { HomePage } from "#/modules/home";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead("/", [
      ORGANIZATION,
      WEBSITE,
      software("Operon", "/", "DeveloperApplication"),
    ]),
  component: HomePage,
});
