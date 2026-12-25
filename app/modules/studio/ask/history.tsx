import {
  Button,
  ConfirmModal,
  formatDateTime,
  Panel,
  PanelRow,
  PromptModal,
} from "@operonstudio/ui";
import { useState } from "react";
import { mutedStyle } from "../style";
import type { Chat } from "./chats";
import * as classes from "./style";

const SHOWN = 5;

interface HistoryProps {
  chats: Chat[];
  onOpen: (id: number) => void;
  onRename: (id: number, title: string) => void;
  onDelete: (id: number) => void;
}

/** Past chats, newest first. Nothing is drawn until there is one. */
export function History({ chats, onOpen, onRename, onDelete }: HistoryProps) {
  const [isAll, setIsAll] = useState(false);
  const [renaming, setRenaming] = useState<Chat>();
  const [deleting, setDeleting] = useState<Chat>();
  if (chats.length === 0) return null;

  return (
    <Panel title="Past chats">
      {chats.slice(0, isAll ? undefined : SHOWN).map((chat) => (
        <PanelRow
          key={chat.id}
          label={
            <span {...classes.placeStyle}>
              <Button
                variant="link"
                aria-label={`Open the chat ${chat.title}`}
                className={classes.chatStyle.className}
                onClick={() => onOpen(chat.id)}
              >
                <span {...classes.chatTitleStyle}>{chat.title}</span>
              </Button>
              <span {...mutedStyle}>
                {formatDateTime(new Date(chat.updatedAt).toISOString())}
              </span>
            </span>
          }
          meta={
            <>
              <Button
                variant="ghost"
                size="sm"
                aria-label={`Rename the chat ${chat.title}`}
                onClick={() => setRenaming(chat)}
              >
                Rename
              </Button>
              <Button
                variant="ghost"
                size="sm"
                aria-label={`Delete the chat ${chat.title}`}
                onClick={() => setDeleting(chat)}
              >
                Delete
              </Button>
            </>
          }
        />
      ))}
      {!isAll && chats.length > SHOWN && (
        <Button variant="ghost" size="sm" onClick={() => setIsAll(true)}>
          Show all {chats.length}
        </Button>
      )}
      <PromptModal
        isOpen={renaming !== undefined}
        onClose={() => setRenaming(undefined)}
        onSubmit={(title) => renaming && onRename(renaming.id, title.trim())}
        title="Rename chat"
        initialValue={renaming?.title}
        submitText="Rename"
      />
      <ConfirmModal
        isOpen={deleting !== undefined}
        onClose={() => setDeleting(undefined)}
        onConfirm={() => deleting && onDelete(deleting.id)}
        title="Delete this chat?"
        message={`“${deleting?.title}” is removed from this browser. What was created in it stays.`}
        confirmText="Delete"
        isDestructive
      />
    </Panel>
  );
}
