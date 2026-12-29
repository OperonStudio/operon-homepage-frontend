import { useAuth } from "@operonstudio/auth";
import {
  Button,
  ErrorState,
  errorText,
  LoadingRows,
  Modal,
  toast,
  writeScope,
} from "@operonstudio/ui";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useLocation, useNavigate } from "@tanstack/react-router";
import type { ApiError } from "#/common/interface";
import {
  acceptInvitationMutation,
  invitationQuery,
  platformKeys,
} from "../api";
import * as classes from "../style";

/**
 * Answers the link in an invitation email, `/studio/team?token=…`.
 *
 * Asks before joining. Accepting on arrival would let any signed-in person
 * claim any invitation link they happened to click.
 */
export const InvitationAnswer = () => {
  const { searchStr } = useLocation();
  const token = new URLSearchParams(searchStr).get("token") ?? "";
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user, logout } = useAuth();
  const invitation = useQuery(invitationQuery(token));
  const { data: info, isPending, error } = invitation;
  // The server says 404 for a link it does not know. Anything else is a fault.
  const isFault = Boolean(error) && (error as ApiError).status !== 404;

  // Without the token, so that a reload does not ask again.
  const close = () => navigate({ to: "/studio/team", replace: true });

  const accept = useMutation({
    ...acceptInvitationMutation,
    onSuccess: async ({ status }) => {
      await queryClient.invalidateQueries({
        queryKey: platformKeys.workspaces(),
      });
      if (info) {
        queryClient.invalidateQueries({
          queryKey: platformKeys.members(info.workspaceId),
        });
        writeScope("workspace", info.workspaceId);
      }
      toast.success(
        status === "already_member"
          ? "You are already in this workspace"
          : "You joined the workspace",
      );
      close();
    },
    onError: (err) =>
      toast.error(errorText(err, "You did not join. Try again.")),
  });

  if (!token) return null;

  const isOpen = info?.status === "pending" && !info.expired;
  const isForUser = info?.email.toLowerCase() === user?.email?.toLowerCase();

  const switchAccount = async () => {
    const next = encodeURIComponent(window.location.href);
    try {
      await logout();
    } finally {
      window.location.href = `/login?next=${next}`;
    }
  };

  return (
    <Modal
      isOpen
      onClose={close}
      title={
        isPending || isOpen || isFault
          ? "Invitation"
          : "This link no longer works"
      }
      size="sm"
      footer={
        <>
          <Button variant="outline" onClick={close}>
            {isOpen && isForUser ? "Not now" : "Close"}
          </Button>
          {isOpen &&
            (isForUser ? (
              <Button
                loading={accept.isPending}
                onClick={() => accept.mutate(token)}
              >
                Join workspace
              </Button>
            ) : (
              <Button onClick={switchAccount}>Switch account</Button>
            ))}
        </>
      }
    >
      {isPending ? (
        <LoadingRows rows={1} />
      ) : isFault ? (
        <ErrorState onRetry={() => invitation.refetch()} />
      ) : !info || !isOpen ? (
        <p {...classes.lineStyle}>
          It expired, was revoked, or was already used. Ask the workspace owner
          for a new one.
        </p>
      ) : isForUser ? (
        <p {...classes.lineStyle}>
          You were invited to join a workspace as {info.role}.
        </p>
      ) : (
        <p {...classes.lineStyle}>
          This was sent to <strong>{info.email}</strong>, and you are signed in
          as <strong>{user?.email}</strong>. Switch account to accept it.
        </p>
      )}
    </Modal>
  );
};
