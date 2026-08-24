export const projectRegistry = Object.freeze([
  {
    projectId: "demo_project",
    displayName: "Demo Project",
    ownerId: "owner-identifier",
    adapterTarget: "fixed-adapter-target",
    allowedIntents: ["brief", "status", "dispatch"],
    excluded: false,
    redactionPolicy: "summary-only",
  },
  {
    projectId: "excluded_project",
    displayName: "Excluded Project",
    ownerId: "other-owner",
    adapterTarget: null,
    allowedIntents: [],
    excluded: true,
    redactionPolicy: "none",
  },
]);

export function resolveProject(projectId) {
  const item = projectRegistry.find((project) => project.projectId === projectId);
  if (!item) return { ok: false, code: "PROJECT_NOT_REGISTERED" };
  if (item.excluded) return { ok: false, code: "PROJECT_EXCLUDED" };
  return { ok: true, project: item };
}
