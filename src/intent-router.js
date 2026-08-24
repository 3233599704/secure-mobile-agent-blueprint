import { resolveProject } from "./project-registry.example.js";

const HIGH_IMPACT = new Set(["delete", "publish", "install", "restart", "network_change"]);

export function routeIntent({ authenticated, intent, projectId }) {
  if (!authenticated) return { ok: false, code: "UNAUTHORIZED" };
  if (HIGH_IMPACT.has(intent)) return { ok: false, code: "APPROVAL_REQUIRED" };
  if (!new Set(["brief", "status", "dispatch", "scan"]).has(intent)) {
    return { ok: false, code: "INTENT_NOT_ALLOWED" };
  }
  const resolved = resolveProject(projectId);
  if (!resolved.ok) return resolved;
  if (!resolved.project.allowedIntents.includes(intent)) {
    return { ok: false, code: "INTENT_NOT_ALLOWED" };
  }
  return { ok: true, target: resolved.project.adapterTarget, intent };
}
