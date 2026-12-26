import { Plus } from "@operonstudio/icons";
import {
  Alert,
  Button,
  ConfirmModal,
  CopyValue,
  DataTable,
  distinctNames,
  EmptyState,
  ErrorState,
  errorText,
  Field,
  formatDateTime,
  Input,
  LoadingRows,
  Modal,
  Select,
  toast,
} from "@operonstudio/ui";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { type FormEvent, useState } from "react";
import {
  type ApiKey,
  apiKeysQuery,
  type MintedKey,
  mintKeyMutation,
  platformKeys,
  revokeKeyMutation,
} from "../api";
import { Page } from "../page";
import { useCan, useScope } from "../scope";
import * as classes from "../style";

interface KeyRow {
  project: { id: string; name: string };
  key?: ApiKey;
}

export const StudioKeys = () => {
  const { workspaceId, environmentId, environment } = useScope();
  const isOwner = useCan()("owner");
  const queryClient = useQueryClient();
  const groups = useQuery(apiKeysQuery(workspaceId, environmentId));
  const [minted, setMinted] = useState<MintedKey | null>(null);
  const [naming, setNaming] = useState<KeyRow["project"] | null>(null);
  const [revoking, setRevoking] = useState<KeyRow | null>(null);

  const refresh = () =>
    queryClient.invalidateQueries({
      queryKey: platformKeys.apiKeys(workspaceId, environmentId),
    });
  const mint = useMutation({
    ...mintKeyMutation(workspaceId),
    onSuccess: (key) => {
      refresh();
      setMinted(key);
      setNaming(null);
    },
    onError: (err) =>
      toast.error(errorText(err, "The key was not made. Try again.")),
  });
  const revoke = useMutation({
    ...revokeKeyMutation(workspaceId),
    onSuccess: () => {
      refresh();
      toast.success("Key revoked");
    },
    onError: () => toast.error("The key was not revoked. Try again."),
  });

  const names = distinctNames(groups.data ?? []);
  // One row per key. A project holds two while a new one is rolled out, and
  // each needs its own Revoke.
  const rows = groups.data?.flatMap((project): KeyRow[] =>
    project.keys.length === 0
      ? [{ project }]
      : project.keys.map((key) => ({ project, key })),
  );

  return (
    <Page
      title="API keys"
      intro="Your site sends a key to read what a project publishes in one environment."
    >
      {groups.isError ? (
        <ErrorState
          title="The keys did not load"
          onRetry={() => groups.refetch()}
        />
      ) : !rows ? (
        environment ? (
          <LoadingRows />
        ) : (
          <EmptyState
            title="No environment to make keys for"
            description="Add an environment first. Each one has its own keys."
          />
        )
      ) : rows.length === 0 ? (
        <EmptyState
          title="No projects yet"
          description="Create a project first. Each one gets its own key in each environment."
        />
      ) : (
        <DataTable
          label={`API keys in ${environment?.name}`}
          rows={rows}
          rowKey={({ project, key }) => key?.id ?? project.id}
          columns={[
            {
              key: "project",
              header: "Project",
              cell: ({ project }) => names[project.id],
            },
            {
              key: "name",
              header: "Name",
              cell: ({ key }) =>
                key &&
                (key.name || <span {...classes.mutedStyle}>No name</span>),
            },
            {
              key: "kind",
              header: "For",
              cell: ({ key }) =>
                key && (key.kind === "server" ? "Your server" : "Website"),
            },
            {
              key: "key",
              header: `Key in ${environment?.name}`,
              cell: ({ key }) =>
                key ? (
                  <span {...classes.monoStyle}>{key.prefix || "opc_…"}</span>
                ) : (
                  <span {...classes.mutedStyle}>None yet</span>
                ),
            },
            {
              key: "created",
              header: "Created",
              cell: ({ key }) => key && formatDateTime(key.createdAt),
            },
            {
              key: "actions",
              header: "",
              align: "right",
              cell: (row) =>
                isOwner && (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      startIcon={<Plus size={16} />}
                      disabled={mint.isPending}
                      aria-label={`Create a key for ${row.project.name}`}
                      onClick={() => setNaming(row.project)}
                    >
                      New key
                    </Button>
                    {row.key && (
                      <Button
                        variant="ghost"
                        size="sm"
                        aria-label={`Revoke ${row.key.prefix}`}
                        onClick={() => setRevoking(row)}
                      >
                        Revoke
                      </Button>
                    )}
                  </>
                ),
            },
          ]}
        />
      )}
      {naming && (
        <KeyForm
          title={`New key for ${naming.name} in ${environment?.name}`}
          isSaving={mint.isPending}
          onClose={() => setNaming(null)}
          onSubmit={(name, kind) =>
            mint.mutate({ projectId: naming.id, environmentId, name, kind })
          }
        />
      )}
      <Modal
        isOpen={minted !== null}
        onClose={() => setMinted(null)}
        closeOnOverlayClick={false}
        title="Copy your new key"
        size="md"
        footer={
          <Button onClick={() => setMinted(null)}>I have saved it</Button>
        }
      >
        {minted && (
          <div {...classes.formStyle}>
            <Alert variant="warning">
              This is the only time the key is shown.{" "}
              {minted.kind === "server"
                ? "Keep it on your server, never in your website’s code."
                : "An older key keeps working until you revoke it."}
            </Alert>
            <CopyValue value={minted.plaintextValue} label="key" />
          </div>
        )}
      </Modal>
      <ConfirmModal
        isOpen={revoking !== null}
        onClose={() => setRevoking(null)}
        onConfirm={() =>
          revoking?.key &&
          revoke.mutate({
            projectId: revoking.project.id,
            keyId: revoking.key.id,
          })
        }
        title={`Revoke ${revoking?.key?.prefix}?`}
        message={`Anything still using this key of ${revoking?.project.name} stops working straight away.`}
        confirmText="Revoke key"
        isDestructive
      />
    </Page>
  );
};

/** Names a key and says who will hold it. */
function KeyForm({
  title,
  isSaving,
  onClose,
  onSubmit,
}: {
  title: string;
  isSaving: boolean;
  onClose: () => void;
  onSubmit: (name: string, kind?: "server") => void;
}) {
  const [name, setName] = useState("");
  const [kind, setKind] = useState<"website" | "server">("website");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (name.trim())
      onSubmit(name.trim(), kind === "server" ? kind : undefined);
  };

  return (
    <Modal
      isOpen
      onClose={onClose}
      size="sm"
      title={title}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            form="key-form"
            disabled={!name.trim()}
            loading={isSaving}
          >
            Create key
          </Button>
        </>
      }
    >
      <form id="key-form" onSubmit={submit} {...classes.formStyle}>
        <Field
          label="Name"
          htmlFor="key-name"
          hint="Where it will be used, so you know which one to revoke later."
        >
          <Input
            id="key-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder={kind === "server" ? "Checkout" : "Website"}
            autoFocus
          />
        </Field>
        <Field
          label="For"
          htmlFor="key-kind"
          hint={
            kind === "server"
              ? "Secret. It only sends events, such as purchases, from your server."
              : "Public. It reads content and sends events from your pages."
          }
        >
          <Select
            id="key-kind"
            value={kind}
            onChange={(event) =>
              setKind(event.target.value as "website" | "server")
            }
            options={[
              { value: "website", label: "Your website" },
              { value: "server", label: "Your server" },
            ]}
          />
        </Field>
      </form>
    </Modal>
  );
}
