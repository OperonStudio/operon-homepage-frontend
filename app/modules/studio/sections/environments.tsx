import { Plus } from "@operonstudio/icons";
import {
  Badge,
  Button,
  ConfirmModal,
  CopyValue,
  createdAt,
  DataTable,
  EmptyState,
  ErrorState,
  errorText,
  formatDateTime,
  LoadingRows,
  PromptModal,
  toast,
} from "@operonstudio/ui";
import { useMutation, useQueries, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import {
  apiKeysQuery,
  deleteEnvironmentMutation,
  type Environment,
  platformKeys,
  renameEnvironmentMutation,
} from "../api";
import { Page } from "../page";
import { useCan, useCreateEnvironment, useScope } from "../scope";
import * as classes from "../style";

export const StudioEnvironments = () => {
  const { workspaceId, environmentId, environments } = useScope();
  const can = useCan();
  const queryClient = useQueryClient();
  const create = useCreateEnvironment();
  const [isNaming, setIsNaming] = useState(false);
  const [editing, setEditing] = useState<Environment | null>(null);
  const [deleting, setDeleting] = useState<Environment | null>(null);

  const rename = useMutation({
    ...renameEnvironmentMutation(workspaceId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: platformKeys.environments(workspaceId),
      });
      toast.success("Environment saved");
    },
    onError: (err) =>
      toast.error(errorText(err, "The environment was not saved. Try again.")),
  });

  const remove = useMutation({
    ...deleteEnvironmentMutation(workspaceId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: platformKeys.environments(workspaceId),
      });
      toast.success("Environment deleted");
    },
    onError: () => toast.error("The environment was not deleted. Try again."),
  });

  const rows = environments.data ?? [];
  const keys = useQueries({
    queries: rows.map(({ id }) => apiKeysQuery(workspaceId, id)),
  });

  const createButton = can("editor") && (
    <Button
      size="sm"
      startIcon={<Plus size={16} />}
      loading={create.isPending}
      onClick={() => setIsNaming(true)}
    >
      Create environment
    </Button>
  );

  return (
    <Page
      title="Environments"
      intro="Each one keeps its own content, rules, events and API keys."
      actions={environments.data?.length ? createButton : null}
    >
      {environments.isError ? (
        <ErrorState
          title="Your environments did not load"
          onRetry={() => environments.refetch()}
        />
      ) : environments.isPending ? (
        <LoadingRows />
      ) : environments.data.length === 0 ? (
        <EmptyState
          title="No environments yet"
          description="Add one for each place your app runs. Development, staging and production is a good set."
          action={createButton}
        />
      ) : (
        <DataTable
          label="Environments"
          rows={rows}
          rowKey={(environment) => environment.id}
          columns={[
            {
              key: "name",
              header: "Name",
              cell: (environment) => (
                <span {...classes.inlineStyle}>
                  {environment.name}
                  {environment.id === environmentId && (
                    <Badge color="neutral">Viewing</Badge>
                  )}
                </span>
              ),
            },
            {
              key: "keys",
              header: "API keys",
              cell: (environment) =>
                keys[rows.indexOf(environment)]?.data?.reduce(
                  (sum, project) => sum + project.keys.length,
                  0,
                ),
            },
            {
              key: "created",
              header: "Created",
              cell: (environment) => formatDateTime(createdAt(environment)),
            },
            {
              key: "id",
              header: "Environment ID",
              cell: (environment) => (
                <CopyValue
                  value={environment.id}
                  label={`the ID of ${environment.name}`}
                >
                  {`…${environment.id.slice(-6)}`}
                </CopyValue>
              ),
            },
            {
              key: "actions",
              header: "",
              align: "right",
              cell: (environment) => (
                <>
                  {can("editor") && (
                    <Button
                      variant="ghost"
                      size="sm"
                      aria-label={`Edit ${environment.name}`}
                      onClick={() => setEditing(environment)}
                    >
                      Edit
                    </Button>
                  )}
                  {can("owner") && (
                    <Button
                      variant="ghost"
                      size="sm"
                      aria-label={`Delete ${environment.name}`}
                      onClick={() => setDeleting(environment)}
                    >
                      Delete
                    </Button>
                  )}
                </>
              ),
            },
          ]}
        />
      )}
      <PromptModal
        isOpen={isNaming}
        onClose={() => setIsNaming(false)}
        onSubmit={(name) => create.mutate(name)}
        title="Name the environment"
        placeholder="Staging"
        submitText="Create environment"
      />
      <PromptModal
        isOpen={editing !== null}
        onClose={() => setEditing(null)}
        onSubmit={(name) =>
          editing && rename.mutate({ id: editing.id, name: name.trim() })
        }
        title="Edit environment"
        initialValue={editing?.name}
        placeholder="Staging"
      />
      <ConfirmModal
        isOpen={deleting !== null}
        onClose={() => setDeleting(null)}
        onConfirm={() => deleting && remove.mutate(deleting.id)}
        title={`Delete ${deleting?.name}?`}
        message="Its content, trackers and events are deleted in every project, and its API keys stop working. This cannot be undone."
        confirmText="Delete environment"
        confirmPhrase={deleting?.name}
        isDestructive
      />
    </Page>
  );
};
