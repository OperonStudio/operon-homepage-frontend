import { createStore } from "../stored";
import type { Answers, FlowKey } from "./flows";
import type { Reply } from "./reply";

/** Guided questions somebody is part of the way through, or finished. */
export interface Draft {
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
  draft?: Draft & { flow: FlowKey };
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

export const chatStore = createStore<Chat[]>([]);
