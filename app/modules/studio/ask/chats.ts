import type { Answers, FlowKey } from "./flows";
import type { Reply } from "./reply";

/** Guided questions somebody is part of the way through, or finished. */
export interface Draft {
  flow: FlowKey;
  answers: Answers;
  /** The answer being changed. */
  editing?: string;
  isCancelled?: boolean;
}

export interface Turn {
  id: number;
  question: string;
  /** With a draft, it is there once the thing was created. */
  reply?: Reply;
  draft?: Draft;
}

export interface Chat {
  id: number;
  title: string;
  updatedAt: number;
  turns: Turn[];
}

/** Past chats stay in this browser, apart for each person and workspace. */
export const chatsKey = (userId: string, workspaceId: string) =>
  `operon.chats.${userId}.${workspaceId}`;

const NONE: Chat[] = [];
const listeners = new Set<() => void>();
// useSyncExternalStore compares by reference, so the same text has to come
// back as the same list.
let cache = { raw: "", chats: NONE };

export function readChats(key: string): Chat[] {
  const raw = localStorage.getItem(key) ?? "";
  if (raw !== cache.raw) {
    try {
      cache = { raw, chats: raw ? JSON.parse(raw) : NONE };
    } catch {
      cache = { raw, chats: NONE };
    }
  }
  return cache.chats;
}

export const noChats = () => NONE;

/** Throws when the browser refuses, such as when its storage is full. */
export function writeChats(key: string, chats: Chat[]) {
  localStorage.setItem(key, JSON.stringify(chats));
  for (const listener of listeners) listener();
}

/** Hears changes made here and in other tabs. */
export function subscribeToChats(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}
