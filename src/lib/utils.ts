export const cn = (...parts: (string | false | null | undefined)[]) => parts.filter(Boolean).join(" ");

export const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

export const slugify = (s: string) => String(s).toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const pad = (n: number) => String(n).padStart(2, "0");
export const formatDate = (ts: number) => {
  const d = new Date(ts);
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}, ${pad(d.getHours())}:${pad(d.getMinutes())}`;
};

export const nextId = (arr: { id: number }[]) => arr.reduce((m, x) => Math.max(m, Number(x.id) || 0), 0) + 1;

/** Read a dot-separated path, e.g. "why.approach" */
export function getPath(obj: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((a, k) => (a == null ? a : (a as Record<string, unknown>)[k]), obj);
}

/** Immutable write of a dot-separated path */
export function setPath<T extends object>(obj: T, path: string, value: unknown): T {
  const next = clone(obj);
  const keys = path.split(".");
  const last = keys.pop() as string;
  const target = keys.reduce<Record<string, unknown>>((a, k) => (a[k] ??= {}) as Record<string, unknown>, next as Record<string, unknown>);
  target[last] = value;
  return next;
}

/** Downscale an uploaded image and return it as a WebP data URL */
export function fileToDataUrl(file: File, max: number): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const r = Math.min(1, max / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * r);
      canvas.height = Math.round(img.height * r);
      canvas.getContext("2d")?.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/webp", 0.85));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("bad image"));
    };
    img.src = url;
  });
}
