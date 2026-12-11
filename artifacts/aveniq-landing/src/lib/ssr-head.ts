export const CANONICAL_ORIGIN = "https://www.theaveniq.site";

export const optimizeImageUrl = (url?: string) => {
  if (!url) return "";
  if (url.includes("res.cloudinary.com/") && url.includes("/image/upload/") && !url.includes("/f_auto")) {
    return url.replace("/image/upload/", "/image/upload/f_auto,q_auto,w_1200/");
  }
  return url;
};

export const toCanonicalOrigin = (url: string) => {
  const normalized = url.replace(/^https:\/\/theaveniq\.site(?=\/|$)/, CANONICAL_ORIGIN);
  try {
    const parsed = new URL(normalized);
    if (parsed.origin !== CANONICAL_ORIGIN) return normalized;
    const cleanPath = parsed.pathname !== "/" ? parsed.pathname.replace(/\/+$/, "") : "/";
    return `${CANONICAL_ORIGIN}${cleanPath}`;
  } catch {
    return normalized;
  }
};

export interface SsrHeadState {
  title?: string;
  description?: string;
  canonical?: string;
  ogType?: string;
  ogImage?: string;
  keywords?: string;
  robots?: string;
  schemas: Array<Record<string, unknown>>;
}

const KEY = "__AVENIQ_SSR_HEAD__";

function ensureState(): SsrHeadState {
  const g = globalThis as Record<string, any>;
  if (!g[KEY]) {
    g[KEY] = { schemas: [] };
  }
  return g[KEY];
}

export function resetSsrHead() {
  (globalThis as Record<string, any>)[KEY] = { schemas: [] };
}

export function recordSsrMeta(meta: Omit<SsrHeadState, "schemas">) {
  if (typeof window !== "undefined") return;
  const state = ensureState();
  Object.assign(state, meta);
}

export function recordSsrSchemas(schema: Record<string, unknown> | Array<Record<string, unknown>>) {
  if (typeof window !== "undefined") return;
  const state = ensureState();
  if (Array.isArray(schema)) {
    state.schemas.push(...schema);
  } else {
    state.schemas.push(schema);
  }
}

export function getSsrHead(): SsrHeadState {
  return ensureState();
}
