import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useCan, useScope } from "../scope";
import { loadPlaces } from "./places";
import { type Reply, replyTo } from "./reply";

export interface Turn {
  id: number;
  workspaceId: string;
  question: string;
  /** Absent while the workspace is being searched. */
  reply?: Reply;
}

/** The conversation on the overview. It belongs to one workspace. */
export function useAsk() {
  const queryClient = useQueryClient();
  const { workspaceId, environmentId } = useScope();
  const can = useCan();
  const [turns, setTurns] = useState<Turn[]>([]);
  const [opened, setOpened] = useState<Reply["opens"]>();

  const send = async (question: string) => {
    const id = Date.now();
    setTurns((all) => [...all, { id, workspaceId, question }]);
    const { places, missing } = await loadPlaces(
      queryClient,
      workspaceId,
      environmentId,
    );
    const reply = replyTo(question, { places, can });
    for (const list of missing) {
      reply.text += ` ${list} did not load, so they were not searched.`;
    }
    setTurns((all) =>
      all.map((turn) => (turn.id === id ? { ...turn, reply } : turn)),
    );
    setOpened(reply.opens);
  };

  return {
    turns: turns.filter((turn) => turn.workspaceId === workspaceId),
    send,
    clear: () => setTurns([]),
    opened,
    close: () => setOpened(undefined),
  };
}
