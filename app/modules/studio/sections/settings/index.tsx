import { Page } from "../../page";
import { Account } from "./account";
import { WorkspaceSettings } from "./workspace";

export const StudioSettings = () => (
  <Page
    title="Settings"
    intro="What this workspace keeps, and your own account."
    always={<Account />}
  >
    <WorkspaceSettings />
  </Page>
);
