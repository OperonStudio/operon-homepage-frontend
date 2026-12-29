import {
  Button,
  ConfirmModal,
  CopyValue,
  errorText,
  Panel,
  PanelRow,
  Select,
  toast,
} from "@operonstudio/ui";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import {
  deleteWorkspaceMutation,
  platformKeys,
  updateWorkspaceMutation,
  type Workspace,
} from "../../api";
import { useCan, useScope } from "../../scope";
import * as classes from "../../style";

/** The same choices the service accepts. */
const PERIODS = [
  { value: "0", label: "For good" },
  { value: "30", label: "30 days" },
  { value: "90", label: "90 days" },
  { value: "180", label: "180 days" },
  { value: "395", label: "13 months" },
  { value: "730", label: "2 years" },
];

export const WorkspaceSettings = () => {
  const { workspace } = useScope();
  const isOwner = useCan()("owner");
  if (!workspace) return null;
  return (
    <>
      <Panel title="Workspace">
        <PanelRow label="Name" value={workspace.name} />
        <PanelRow
          label="Workspace ID"
          value={<CopyValue value={workspace.id} label="workspace ID" />}
        />
      </Panel>
      <EventPeriod key={workspace.id} workspace={workspace} canEdit={isOwner} />
      {isOwner && <DeleteWorkspace workspace={workspace} />}
    </>
  );
};

function EventPeriod({
  workspace,
  canEdit,
}: {
  workspace: Workspace;
  canEdit: boolean;
}) {
  const queryClient = useQueryClient();
  const [asking, setAsking] = useState<number | null>(null);
  const days = workspace.eventRetentionDays ?? 0;

  const save = useMutation({
    ...updateWorkspaceMutation(workspace.id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: platformKeys.workspaces(),
      });
      toast.success("Saved");
    },
    onError: (err) =>
      toast.error(errorText(err, "The period was not saved. Try again.")),
  });

  const choose = (next: number) => {
    // Only a shorter period deletes something, so only that one is asked about.
    const isShorter = next !== 0 && (days === 0 || next < days);
    if (isShorter) setAsking(next);
    else save.mutate({ eventRetentionDays: next });
  };

  const labelOf = (value: number) =>
    PERIODS.find((period) => period.value === String(value))?.label;

  return (
    <Panel title="Events">
      <div {...classes.settingStyle}>
        <p {...classes.mutedStyle}>
          How long Analytics keeps events, in every project of {workspace.name}.
          Older ones are deleted by themselves, within a few hours.
          {!canEdit && " Only an owner can change it."}
        </p>
        <Select
          aria-label="Keep events"
          value={String(days)}
          disabled={!canEdit || save.isPending}
          onChange={(event) => choose(Number(event.target.value))}
          options={PERIODS}
        />
      </div>
      <ConfirmModal
        isOpen={asking !== null}
        onClose={() => setAsking(null)}
        onConfirm={() =>
          asking !== null && save.mutate({ eventRetentionDays: asking })
        }
        title={`Keep events for ${labelOf(asking ?? 0)}?`}
        message="Older events are deleted for good, in every project and environment of this workspace. Choosing a longer period later does not bring them back."
        confirmText="Delete older events"
        isDestructive
      />
    </Panel>
  );
}

function DeleteWorkspace({ workspace }: { workspace: Workspace }) {
  const queryClient = useQueryClient();
  const [isAsking, setIsAsking] = useState(false);
  const remove = useMutation({
    ...deleteWorkspaceMutation(workspace.id),
    onSuccess: async () => {
      toast.success(`Workspace "${workspace.name}" deleted`);
      await queryClient.invalidateQueries({
        queryKey: platformKeys.workspaces(),
      });
    },
    onError: () =>
      toast.error("The workspace was not fully deleted. Try again."),
  });

  return (
    <Panel title="Delete this workspace">
      <div {...classes.settingStyle}>
        <p {...classes.mutedStyle}>
          All its projects, content, rules, trackers and events are deleted, for
          everyone in it. Its API keys stop working on every site straight away.
        </p>
        <Button
          variant="outline"
          loading={remove.isPending}
          onClick={() => setIsAsking(true)}
        >
          Delete workspace
        </Button>
      </div>
      <ConfirmModal
        isOpen={isAsking}
        onClose={() => setIsAsking(false)}
        onConfirm={() => remove.mutate()}
        title={`Delete ${workspace.name}?`}
        message="Everything in it is deleted for everyone, and sites that use it stop receiving content. This cannot be undone, and Operon cannot bring it back."
        confirmText="Delete workspace"
        confirmPhrase={workspace.name}
        isDestructive
      />
    </Panel>
  );
}
