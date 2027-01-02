import orchestrator from "./orchestrator.js";

export default async function globalSetup() {
  await orchestrator.waitForAllServices();
}
