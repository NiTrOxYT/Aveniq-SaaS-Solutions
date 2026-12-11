import type { Project } from "@/hooks/use-projects";

const KEY = "__AVENIQ_SSR_PROJECTS__";

export function setSsrProjects(projects: Project[]) {
  (globalThis as Record<string, any>)[KEY] = projects;
}

export function getInitialProjects(): Project[] {
  if (typeof window === "undefined") {
    return (globalThis as Record<string, any>)[KEY] || [];
  }
  const win = window as Record<string, any>;
  if (Array.isArray(win[KEY])) {
    return win[KEY];
  }
  try {
    const el = document.getElementById("__AVENIQ_PROJECTS__");
    if (el?.textContent) {
      const parsed = JSON.parse(el.textContent);
      if (Array.isArray(parsed)) {
        win[KEY] = parsed;
        return parsed;
      }
    }
  } catch {
    // Ignore malformed embedded SSR JSON and fall back to live fetch
  }
  return [];
}
