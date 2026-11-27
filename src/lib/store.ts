"use client";

/* Data is persisted in the browser's localStorage (same key and shape as the previous version). */
import { useSyncExternalStore } from "react";
import { createSeed, SEED_VERSION } from "./seed";
import { toast } from "./toast";
import type { Database } from "./types";
import { clone } from "./utils";

const KEY = "irongate_admin_v1";
let db: Database | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function persist(next: Database): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
    return true;
  } catch {
    toast("Storage full — remove or shrink some uploaded images.", true);
    return false;
  }
}

type Loose = Record<string, unknown>;

/* v1 -> v2: bring in the live website media without discarding edits */
function migrate(data: Database) {
  const seed = createSeed();
  const fill = (d: Loose, s: Loose) => {
    for (const k in s) {
      const sv = s[k];
      if (d[k] === undefined) d[k] = clone(sv);
      else if (sv && typeof sv === "object" && !Array.isArray(sv) && d[k] && typeof d[k] === "object") fill(d[k] as Loose, sv as Loose);
    }
  };
  const byId = <T extends { id: string | number }>(arr: T[] | undefined, id: string | number) => (arr || []).find((x) => x.id === id);
  seed.hero.forEach((s) => {
    const d = byId(data.hero, s.id);
    if (d && !d.image) Object.assign(d, { image: s.image, caption: s.caption, link: s.link });
  });
  seed.group.forEach((s) => {
    const d = byId(data.group, s.id);
    if (d && !d.image) d.image = s.image;
  });
  seed.blog.forEach((s) => {
    const d = byId(data.blog, s.id);
    if (!d) return;
    if (!d.image) d.image = s.image;
    if (!d.excerpt) d.excerpt = s.excerpt;
    if (d.title === s.title) d.slug = s.slug;
  });
  seed.services.forEach((s) => {
    const d = byId(data.services, s.id);
    if (!d) return;
    if (!d.image) d.image = s.image;
    if (d.heroImage === undefined) d.heroImage = s.heroImage;
  });
  (["home", "about", "contactPage", "settings"] as const).forEach((k) => {
    const target = data as unknown as Record<string, Loose>;
    target[k] ??= {};
    fill(target[k], seed[k] as unknown as Loose);
  });
  data.version = SEED_VERSION;
}

export function loadDb(): Database {
  if (db) return db;
  let stored: Database | null = null;
  try {
    stored = JSON.parse(localStorage.getItem(KEY) ?? "null") as Database | null;
  } catch {
    stored = null;
  }
  if (!stored) {
    stored = createSeed();
    persist(stored);
  } else if (stored.version < SEED_VERSION) {
    migrate(stored);
    persist(stored);
  }
  db = stored;
  emit();
  return db;
}

/**
 * Apply a change, record it in the audit log and persist.
 * Returns false if the browser could not store the data.
 */
export function updateDb(module: string, id: string | number, data: unknown, mutate: (draft: Database) => void): boolean {
  const draft = clone(loadDb());
  mutate(draft);
  draft.audit.unshift({ ts: Date.now(), module, id: String(id), data: JSON.stringify(data ?? "").slice(0, 160) });
  draft.audit = draft.audit.slice(0, 300);
  db = draft;
  const ok = persist(draft);
  emit();
  return ok;
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => void listeners.delete(l);
};

/** Only for components rendered inside the signed-in shell, where the data is already loaded. */
export function useDb(): Database {
  const value = useSyncExternalStore(subscribe, () => db, () => null);
  if (!value) throw new Error("useDb used before the database was loaded");
  return value;
}

/* ---------- demo auth (client side only) ---------- */
const AUTH = "ig_auth";
export const isAuthed = () => sessionStorage.getItem(AUTH) === "1";
export const signOut = () => sessionStorage.removeItem(AUTH);
export function signIn(email: string, password: string): boolean {
  const { user } = loadDb();
  if (email.trim().toLowerCase() !== user.email || password !== user.password) return false;
  sessionStorage.setItem(AUTH, "1");
  return true;
}
