import { Agents } from "./agents";
import { ChangeSteps } from "./change-steps";
import { ComposePreview } from "./compose-preview";
import { EventPicker } from "./event-picker";
import { Hero } from "./hero";

export const HomePage = () => (
  <>
    <Hero />
    <ChangeSteps />
    <ComposePreview />
    <EventPicker />
    <Agents />
  </>
);
