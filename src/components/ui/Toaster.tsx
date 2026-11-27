"use client";

import { useSyncExternalStore } from "react";
import { getServerToasts, getToasts, subscribeToasts } from "@/lib/toast";
import { cn } from "@/lib/utils";

export function Toaster() {
  const toasts = useSyncExternalStore(subscribeToasts, getToasts, getServerToasts);
  return (
    <div className="fixed bottom-[22px] right-[22px] z-50 flex flex-col gap-2" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={cn("animate-toast rounded-xl px-4.5 py-[11px] font-medium text-night shadow-[0_8px_30px_rgb(0_0_0/0.4)]", t.bad ? "bg-err" : "bg-porcelain")}>
          {t.message}
        </div>
      ))}
    </div>
  );
}
