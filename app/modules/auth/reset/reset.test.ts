// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import { createElement, type ReactNode } from "react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { resetAccountApi, resetApi } from "../api";
import { ResetPasswordPage } from "./index";

vi.mock("@morph-css/kit", () => ({ css: () => ({}) }));
vi.mock("../../site/style", () => ({ siteButtonStyle: {}, merge: () => ({}) }));
vi.mock("@operonstudio/auth", () => ({ useAuth: () => ({ refresh }) }));
vi.mock("../api", () => ({
  MIN_PASSWORD: 8,
  resetApi: vi.fn(),
  resetAccountApi: vi.fn(),
}));
vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, state, children }: LinkProps) =>
    createElement("a", { href: to, "data-email": state?.email }, children),
}));

interface LinkProps {
  to: string;
  state?: { email?: string };
  children: ReactNode;
}

const refresh = vi.fn();
const accounts: Record<string, string> = {
  FIRST: "one@example.test",
  SECOND: "two@example.test",
};

const open = (token: string) => {
  window.history.replaceState(null, "", `/reset#${token}`);
  render(
    createElement(
      QueryClientProvider,
      { client: new QueryClient() },
      createElement(ResetPasswordPage),
    ),
  );
};
const accountField = () => screen.findByLabelText<HTMLInputElement>("Account");
const save = async (password: string) => {
  fireEvent.change(await screen.findByLabelText("New password"), {
    target: { value: password },
  });
  fireEvent.click(screen.getByRole("button", { name: "Save new password" }));
};

beforeEach(() => {
  vi.mocked(resetAccountApi).mockImplementation(async ({ token }) => {
    if (accounts[token]) return { email: accounts[token] };
    throw Object.assign(new Error(), { status: 400 });
  });
  vi.mocked(resetApi).mockImplementation(async ({ token }) => ({
    message: "",
    email: accounts[token],
  }));
});
afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

it("names the account before and after, and hands it to the sign-in page", async () => {
  open("FIRST");
  const field = await accountField();
  expect(field.value).toBe("one@example.test");
  expect(field.autocomplete).toBe("username");
  expect(window.location.hash).toBe("");

  await save("a-new-password");
  expect((await screen.findByRole("status")).textContent).toContain(
    "one@example.test",
  );
  expect(screen.getByText("Sign in").dataset.email).toBe("one@example.test");
  expect(refresh).toHaveBeenCalled();
});

it("uses the newest link opened in the same tab", async () => {
  open("FIRST");
  await accountField();
  act(() => {
    window.history.replaceState(null, "", "/reset#SECOND");
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  });
  await waitFor(async () =>
    expect((await accountField()).value).toBe("two@example.test"),
  );
  await save("a-new-password");
  await screen.findByRole("status");
  expect(vi.mocked(resetApi).mock.calls[0][0].token).toBe("SECOND");
});

it("says a used link is old before anybody types a password", async () => {
  open("USED");
  await screen.findByText(/This link was used or is too old/);
  expect(screen.queryByLabelText("New password")).toBeNull();
});

it("never says it worked when no answer came", async () => {
  vi.mocked(resetApi).mockRejectedValue(
    Object.assign(new Error(), { status: 504 }),
  );
  open("FIRST");
  await accountField();
  await save("a-new-password");
  expect((await screen.findByRole("alert")).textContent).toContain(
    "may or may not have changed",
  );
  expect(screen.queryByRole("status")).toBeNull();
});
