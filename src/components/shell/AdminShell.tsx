"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Toaster } from "@/components/ui/Toaster";
import { isAuthed, loadDb, signOut } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Gate, useGate } from "./Gate";
import { Login } from "./Login";
import { Sidebar } from "./Sidebar";

type Screen = { name: "boot" } | { name: "login"; visible: boolean } | { name: "app"; entry: "zoom" | "fade" };

/** Auth gate + panel chrome. The requested URL is kept, so deep links survive signing in. */
export function AdminShell({ children }: { children: React.ReactNode }) {
  const { ref, play, hide, isBusy } = useGate();
  const [screen, setScreen] = useState<Screen>({ name: "boot" });
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const booted = useRef(false);

  useEffect(() => {
    if (booted.current) return;
    booted.current = true;
    loadDb();
    if (isAuthed()) {
      hide();
      setScreen({ name: "app", entry: "fade" });
      return;
    }
    setScreen({ name: "login", visible: false });
    void play({ beforeOpen: () => setScreen({ name: "login", visible: true }) });
  }, [play, hide]);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <>
      <Gate ref={ref} />
      {screen.name === "login" && (
        <Login visible={screen.visible} isBusy={isBusy} onSuccess={() => void play({ zoom: true, beforeOpen: () => setScreen({ name: "app", entry: "zoom" }) })} />
      )}
      {screen.name === "app" && (
        <div className={cn("grid min-h-screen origin-[50%_40%] grid-cols-[260px_1fr] compact:grid-cols-1", screen.entry === "zoom" ? "animate-app-zoom" : "animate-app-fade")}>
          <Sidebar
            open={menuOpen}
            onNavigate={() => setMenuOpen(false)}
            onSignOut={() => {
              signOut();
              setScreen({ name: "login", visible: true });
            }}
          />
          <main className="relative w-full min-w-0 max-w-[1160px] px-10 pb-20 pt-9 compact:px-4 compact:pb-[60px] compact:pt-16">
            <div aria-hidden className="pointer-events-none fixed -right-[10vw] -top-[20vh] -z-10 size-[60vw] rounded-full bg-[radial-gradient(circle,rgb(70_70_143/0.18),transparent_65%)]" />
            <div key={pathname} className="page-in">{children}</div>
          </main>
          <Button size="sm" className="fixed right-3.5 top-3 z-20 min-[901px]:hidden" onClick={() => setMenuOpen((o) => !o)}>Menu</Button>
        </div>
      )}
      <Toaster />
    </>
  );
}
