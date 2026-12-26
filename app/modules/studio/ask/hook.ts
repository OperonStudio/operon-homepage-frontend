import { useAuth } from "@operonstudio/auth";
import { toast } from "@operonstudio/ui";
import { useQueryClient } from "@tanstack/react-query";
import { useState, useSyncExternalStore } from "react";
import { useCan, useScope } from "../scope";
import { type Chat, chatStore, chatsKey, type Turn } from "./chats";
import { flowsFor } from "./flows";
import { loadPlaces } from "./places";
import { replyTo } from "./reply";
import { useGuide } from "./use-guide";

/** The chats of the overview: the open one, the past ones and what to do next. */
export function useAsk() {
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const { workspaceId, environmentId } = useScope();
  const can = useCan();
  const key = chatsKey(user?.id ?? "", workspaceId);
  const chats = useSyncExternalStore(
    chatStore.subscribe,
    () => chatStore.read(key),
    chatStore.empty,
  );
  const [openId, setOpenId] = useState<number>();
  const [searching, setSearching] = useState<{
    chatId: number;
    text: string;
  }>();

  // `key` is the one a request began with, which may answer after the person
  // has moved to another workspace.
  const save = (change: (chats: Chat[]) => Chat[]) => {
    try {
      chatStore.write(key, change(chatStore.read(key)));
    } catch {
      toast.error("This browser could not save the chat. Its storage is full.");
    }
  };
  const changeChat = (id: number, change: (chat: Chat) => Chat) =>
    save((all) => all.map((chat) => (chat.id === id ? change(chat) : chat)));

  const chat = chats.find(({ id }) => id === openId);
  const turn = chat?.turns.at(-1);
  const draft =
    turn?.draft && !turn.reply && !turn.draft.isCancelled
      ? turn.draft
      : undefined;
  const isAsking = draft !== undefined;

  const changeTurn = (change: Pick<Turn, "draft" | "reply">) => {
    if (!chat || !turn) return;
    changeChat(chat.id, (current) => ({
      ...current,
      updatedAt: Date.now(),
      turns: current.turns.map((one) =>
        one.id === turn.id ? { ...one, ...change } : one,
      ),
    }));
  };

  const flows = flowsFor({ queryClient, workspaceId, environmentId });
  const guide = useGuide({
    id: turn?.id,
    flow: draft && flows[draft.flow],
    draft,
    onChange: (next) =>
      draft && changeTurn({ draft: { ...next, flow: draft.flow } }),
    onDone: (reply, next) =>
      draft && changeTurn({ reply, draft: { ...next, flow: draft.flow } }),
  });

  const ask = async (question: string) => {
    const id = Date.now();
    const chatId = chat?.id ?? id;
    setOpenId(chatId);
    setSearching({ chatId, text: question });
    const { places, missing } = await loadPlaces(
      queryClient,
      workspaceId,
      environmentId,
    );
    const { starts, ...reply } = replyTo(question, { places, can });
    for (const list of missing) {
      reply.text += ` ${list} did not load, so they were not searched.`;
    }
    const next: Turn = starts
      ? { id, question, draft: starts }
      : { id, question, reply };
    save((all) => {
      const current = all.find((one) => one.id === chatId);
      return [
        {
          id: chatId,
          title: current?.title ?? question.slice(0, 80),
          updatedAt: id,
          turns: [...(current?.turns ?? []), next],
        },
        ...all.filter((one) => one.id !== chatId),
      ];
    });
    setSearching(undefined);
  };

  return {
    chats,
    turns: chat?.turns ?? [],
    searching: searching?.chatId === openId ? searching?.text : undefined,
    isAsking,
    send: (text: string) => (isAsking ? guide.type(text) : ask(text)),
    open: (id?: number) => {
      setOpenId(id);
      guide.reset();
    },
    rename: (id: number, title: string) =>
      changeChat(id, (current) => ({ ...current, title })),
    remove: (id: number) =>
      save((all) => all.filter((current) => current.id !== id)),
    flows,
    guide,
  };
}
