export interface Toast { id: number; message: string; bad: boolean }

const EMPTY: Toast[] = [];
let toasts: Toast[] = EMPTY;
let counter = 0;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function toast(message: string, bad = false) {
  const id = ++counter;
  toasts = [...toasts, { id, message, bad }];
  emit();
  setTimeout(() => {
    toasts = toasts.filter((t) => t.id !== id);
    emit();
  }, 2800);
}

export const subscribeToasts = (l: () => void) => {
  listeners.add(l);
  return () => void listeners.delete(l);
};
export const getToasts = () => toasts;
export const getServerToasts = () => EMPTY;
