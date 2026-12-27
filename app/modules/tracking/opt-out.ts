/** Read by the Compose console too, which has another address. */
const COOKIE = "operon-opt-out";
/** The longest a browser keeps a cookie. */
const MAX_AGE = 400 * 24 * 60 * 60;

const listeners = new Set<() => void>();
const tell = () => {
  for (const listener of listeners) listener();
};

export const hasOptedOut = () =>
  document.cookie.split("; ").includes(`${COOKIE}=1`);

export const asksForPrivacy = () =>
  (navigator as { globalPrivacyControl?: boolean }).globalPrivacyControl ===
  true;

export const randomId = () => {
  try {
    return localStorage.getItem("operon_anonymous_id") ?? "";
  } catch {
    return "";
  }
};

function remember(isOut: boolean) {
  const { hostname } = window.location;
  const isOurs = /(^|\.)operonstudio\.tech$/.test(hostname);
  // biome-ignore lint/suspicious/noDocumentCookie: the Cookie Store API is not in every browser.
  document.cookie = `${COOKIE}=1; path=/; max-age=${isOut ? MAX_AGE : 0}; SameSite=Lax${
    isOurs ? "; domain=.operonstudio.tech; Secure" : ""
  }`;
}

/** Moves the end of the cookie, so an opt out lasts while somebody visits. */
export const renewOptOut = () => remember(true);

export async function setOptOut(isOut: boolean) {
  remember(isOut);
  try {
    const sdk = await import("@operon-studio/sdk");
    // Throws away what is waiting to be sent, and the random ids.
    if (isOut) sdk.optOut();
    else sdk.optIn();
  } finally {
    // Only now: stopping first would send what is waiting.
    tell();
  }
}

/** Hears a change here, and in another tab through the SDK's own entry. */
export function subscribeToOptOut(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}
