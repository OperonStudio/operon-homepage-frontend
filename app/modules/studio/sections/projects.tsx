import { Plus } from "@operonstudio/icons";
import {
  Button,
  Checkbox,
  Chip,
  ConfirmModal,
  CopyValue,
  createdAt,
  DataTable,
  EmptyState,
  ErrorState,
  errorText,
  Field,
  formatDateTime,
  Input,
  LoadingRows,
  Modal,
  PRODUCTS,
  toast,
} from "@operonstudio/ui";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { type FormEvent, useState } from "react";
import {
  createProjectMutation,
  deleteProjectMutation,
  type Project,
  platformKeys,
  projectsQuery,
  updateProjectProductsMutation,
} from "../api";
import { Page } from "../page";
import { ProjectLinks } from "../project-links";
import { useCan, useScope } from "../scope";
import * as classes from "../style";

export const StudioProjects = () => {
  const { workspaceId } = useScope();
  const can = useCan();
  const canEdit = can("editor");
  const queryClient = useQueryClient();
  const projects = useQuery(projectsQuery(workspaceId));
  const [isCreating, setIsCreating] = useState(false);
  const [deleting, setDeleting] = useState<Project | null>(null);

  const refresh = () =>
    queryClient.invalidateQueries({
      queryKey: platformKeys.projects(workspaceId),
    });
  const update = useMutation({
    ...updateProjectProductsMutation(workspaceId),
    onSuccess: refresh,
    onError: () => toast.error("The project did not change. Try again."),
  });
  const remove = useMutation({
    ...deleteProjectMutation(workspaceId),
    onSuccess: () => {
      refresh();
      toast.success("Project deleted");
    },
    onError: () => toast.error("The project was not deleted. Try again."),
  });

  const createButton = canEdit && (
    <Button
      size="sm"
      startIcon={<Plus size={16} />}
      onClick={() => setIsCreating(true)}
    >
      Create project
    </Button>
  );

  return (
    <Page
      title="Projects"
      intro="One project for each site or app, shared by every environment."
      actions={projects.data?.length ? createButton : null}
    >
      {projects.isError ? (
        <ErrorState
          title="Your projects did not load"
          onRetry={() => projects.refetch()}
        />
      ) : projects.isPending ? (
        <LoadingRows />
      ) : projects.data.length === 0 ? (
        <EmptyState
          title="No projects yet"
          description="A project is one site or app. Its content, rules and events live in it."
          action={createButton}
        />
      ) : (
        <DataTable
          label="Projects"
          rows={projects.data}
          rowKey={(project) => project.id}
          columns={[
            {
              key: "name",
              header: "Name",
              cell: (project) => project.name,
            },
            {
              key: "open",
              header: "Open",
              cell: (project) => <ProjectLinks project={project} />,
            },
            {
              key: "created",
              header: "Created",
              cell: (project) => formatDateTime(createdAt(project)),
            },
            {
              key: "id",
              header: "Project ID",
              cell: (project) => (
                <CopyValue
                  value={project.id}
                  label={`the ID of ${project.name}`}
                >
                  {`…${project.id.slice(-6)}`}
                </CopyValue>
              ),
            },
            {
              key: "products",
              header: "Used in",
              cell: (project) => (
                <ProductChips
                  project={project}
                  onChange={
                    canEdit
                      ? (products) =>
                          update.mutate({ projectId: project.id, products })
                      : undefined
                  }
                />
              ),
            },
            {
              key: "actions",
              header: "",
              align: "right",
              cell: (project) =>
                can("owner") && (
                  <Button
                    variant="ghost"
                    size="sm"
                    aria-label={`Delete ${project.name}`}
                    onClick={() => setDeleting(project)}
                  >
                    Delete
                  </Button>
                ),
            },
          ]}
        />
      )}
      {isCreating && <ProjectForm onClose={() => setIsCreating(false)} />}
      <ConfirmModal
        isOpen={deleting !== null}
        onClose={() => setDeleting(null)}
        onConfirm={() => deleting && remove.mutate(deleting.id)}
        title={`Delete ${deleting?.name}?`}
        message="Its content, rules, trackers and events are deleted, in every environment, and its API keys stop working. This cannot be undone."
        confirmText="Delete project"
        confirmPhrase={deleting?.name}
        isDestructive
      />
    </Page>
  );
};

/** Which consoles list this project. Without `onChange` they only show it. */
function ProductChips({
  project,
  onChange,
}: {
  project: Project;
  onChange?: (products: string[]) => void;
}) {
  // Absent means every product rather than none: projects predate the field.
  const enabled = project.products ?? PRODUCTS.map((p) => p.value);
  return (
    <span {...classes.inlineStyle}>
      {PRODUCTS.filter((p) => onChange || enabled.includes(p.value)).map(
        ({ value, label }) => {
          const isOn = enabled.includes(value);
          return (
            <Chip
              key={value}
              size="sm"
              color="secondary"
              variant={isOn ? "subtle" : "outline"}
              selected={isOn}
              label={label}
              aria-label={
                onChange &&
                `${isOn ? "Stop using" : "Use"} ${project.name} in ${label}`
              }
              onClick={
                onChange &&
                (() =>
                  onChange(
                    isOn
                      ? enabled.filter((p) => p !== value)
                      : [...enabled, value],
                  ))
              }
            />
          );
        },
      )}
    </span>
  );
}

/** The dialog that creates a project in the current workspace. */
export function ProjectForm({ onClose }: { onClose: () => void }) {
  const { workspaceId } = useScope();
  const queryClient = useQueryClient();
  const create = useMutation({
    ...createProjectMutation(workspaceId),
    onSuccess: (project) => {
      queryClient.invalidateQueries({
        queryKey: platformKeys.projects(workspaceId),
      });
      onClose();
      toast.success(`Project "${project.name}" created`);
    },
    onError: (err) =>
      toast.error(errorText(err, "The project was not created. Try again.")),
  });
  const [name, setName] = useState("");
  const [products, setProducts] = useState(PRODUCTS.map((p) => p.value));
  const isValid = name.trim() !== "" && products.length > 0;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (isValid) create.mutate({ name: name.trim(), products });
  };

  return (
    <Modal
      isOpen
      onClose={onClose}
      size="sm"
      title="Create project"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            form="project-form"
            disabled={!isValid}
            loading={create.isPending}
          >
            Create project
          </Button>
        </>
      }
    >
      <form id="project-form" onSubmit={submit} {...classes.formStyle}>
        <Field label="Name" htmlFor="project-name" required>
          <Input
            id="project-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Web app"
            autoFocus
          />
        </Field>
        <Field label="Use it for" hint="You can change this later.">
          <div {...classes.inlineStyle}>
            {PRODUCTS.map(({ value, label, description }) => (
              <Checkbox
                key={value}
                label={`${label}: ${description.toLowerCase()}`}
                checked={products.includes(value)}
                onChange={() =>
                  setProducts((current) =>
                    current.includes(value)
                      ? current.filter((p) => p !== value)
                      : [...current, value],
                  )
                }
              />
            ))}
          </div>
        </Field>
      </form>
    </Modal>
  );
}
