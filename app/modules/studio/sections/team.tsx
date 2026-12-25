import { useAuth } from "@operonstudio/auth";
import { Plus } from "@operonstudio/icons";
import {
  Badge,
  Button,
  ConfirmModal,
  DataTable,
  ErrorState,
  Field,
  formatDate,
  Input,
  LoadingRows,
  Modal,
  Select,
  toast,
} from "@operonstudio/ui";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { type FormEvent, useState } from "react";
import type { ApiError } from "#/common/interface";
import {
  type Invitation,
  invitationsQuery,
  inviteMemberMutation,
  membersQuery,
  platformKeys,
  revokeInvitationMutation,
} from "../api";
import { Page } from "../page";
import { useCan, useScope } from "../scope";
import * as classes from "../style";

const ROLES = [
  { value: "editor", label: "Editor, can change content and rules" },
  { value: "viewer", label: "Viewer, can only look" },
  { value: "owner", label: "Owner, can do everything" },
];

const roleName = (role: string) => role[0]?.toUpperCase() + role.slice(1);

export const StudioTeam = () => {
  const { workspaceId } = useScope();
  const { user } = useAuth();
  const isOwner = useCan()("owner");
  const queryClient = useQueryClient();
  const members = useQuery(membersQuery(workspaceId));
  const invitations = useQuery(invitationsQuery(workspaceId));
  const [isInviting, setIsInviting] = useState(false);
  const [revoking, setRevoking] = useState<Invitation | null>(null);

  const refresh = () =>
    queryClient.invalidateQueries({
      queryKey: platformKeys.invitations(workspaceId),
    });
  const invite = useMutation({
    ...inviteMemberMutation(workspaceId),
    onSuccess: (invitation) => {
      refresh();
      setIsInviting(false);
      toast.success(`Invitation sent to ${invitation.email}`);
    },
    onError: (err: ApiError) =>
      toast.error(
        err.body?.message ?? "The invitation was not sent. Try again.",
      ),
  });
  const revoke = useMutation({
    ...revokeInvitationMutation(workspaceId),
    onSuccess: refresh,
    onError: () => toast.error("The invitation was not revoked. Try again."),
  });

  const pending = invitations.data ?? [];

  return (
    <Page
      title="Team"
      intro="People here can open every project in this workspace."
      actions={
        isOwner && (
          <Button
            size="sm"
            startIcon={<Plus size={16} />}
            onClick={() => setIsInviting(true)}
          >
            Invite
          </Button>
        )
      }
    >
      {members.isError ? (
        <ErrorState
          title="Your team did not load"
          onRetry={() => members.refetch()}
        />
      ) : members.isPending ? (
        <LoadingRows />
      ) : (
        <DataTable
          label="People"
          rows={members.data}
          rowKey={(member) => member.id || member.userId}
          columns={[
            {
              key: "name",
              header: "Name",
              cell: (member) => (
                <span {...classes.inlineStyle}>
                  {member.name || member.email}
                  {member.userId === user?.id && (
                    <Badge color="neutral">You</Badge>
                  )}
                </span>
              ),
            },
            {
              key: "email",
              header: "Email",
              cell: (member) => member.email,
            },
            {
              key: "role",
              header: "Role",
              cell: (member) => roleName(member.role),
            },
          ]}
        />
      )}

      {(invitations.isError || pending.length > 0) && (
        <section {...classes.sectionStyle}>
          <h2 {...classes.headingStyle}>Waiting for an answer</h2>
          {invitations.isError ? (
            <ErrorState onRetry={() => invitations.refetch()} />
          ) : (
            <DataTable
              label="Invitations"
              rows={pending}
              rowKey={(invitation) => invitation.id}
              columns={[
                {
                  key: "email",
                  header: "Email",
                  cell: (invitation) => invitation.email,
                },
                {
                  key: "role",
                  header: "Role",
                  cell: (invitation) => roleName(invitation.role),
                },
                {
                  key: "expires",
                  header: "Expires",
                  cell: (invitation) =>
                    invitation.expiresAt && formatDate(invitation.expiresAt),
                },
                {
                  key: "actions",
                  header: "",
                  align: "right",
                  cell: (invitation) =>
                    isOwner && (
                      <Button
                        variant="ghost"
                        size="sm"
                        aria-label={`Revoke the invitation to ${invitation.email}`}
                        onClick={() => setRevoking(invitation)}
                      >
                        Revoke
                      </Button>
                    ),
                },
              ]}
            />
          )}
        </section>
      )}

      {isInviting && (
        <InviteForm
          isSending={invite.isPending}
          onClose={() => setIsInviting(false)}
          onSend={(invitation) => invite.mutate(invitation)}
        />
      )}
      <ConfirmModal
        isOpen={revoking !== null}
        onClose={() => setRevoking(null)}
        onConfirm={() => revoking && revoke.mutate(revoking.id)}
        title="Revoke this invitation?"
        message={`The link sent to ${revoking?.email} stops working.`}
        confirmText="Revoke"
        isDestructive
      />
    </Page>
  );
};

function InviteForm({
  isSending,
  onClose,
  onSend,
}: {
  isSending: boolean;
  onClose: () => void;
  onSend: (invitation: { email: string; role: string }) => void;
}) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("editor");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    onSend({ email: email.trim(), role });
  };

  return (
    <Modal
      isOpen
      onClose={onClose}
      size="sm"
      title="Invite someone"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            form="invite-form"
            disabled={!email.trim()}
            loading={isSending}
          >
            Send invitation
          </Button>
        </>
      }
    >
      <form id="invite-form" onSubmit={submit} {...classes.formStyle}>
        <Field label="Email" htmlFor="invite-email" required>
          <Input
            id="invite-email"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="name@company.com"
            autoFocus
          />
        </Field>
        <Field label="Role" htmlFor="invite-role">
          <Select
            id="invite-role"
            value={role}
            onChange={(event) => setRole(event.target.value)}
            options={ROLES}
          />
        </Field>
      </form>
    </Modal>
  );
}
