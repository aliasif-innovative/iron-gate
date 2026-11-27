"use client";

/* Intro gate (same sequence as the Irongate website preloader) */
import { useCallback, useRef } from "react";

const LOGO = "https://irongate-chi.vercel.app/assets/logo/irongate-logo-white.png";
const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export interface GateOptions {
  /** zoom into the logo before the gate opens (used after sign in) */
  zoom?: boolean;
  /** runs just before the doors open */
  beforeOpen?: () => void;
}

export function useGate() {
  const ref = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  const isBusy = useCallback(() => busy.current, []);
  const hide = useCallback(() => ref.current?.classList.remove("on"), []);

  const play = useCallback(async ({ zoom = false, beforeOpen }: GateOptions = {}) => {
    const gate = ref.current;
    if (!gate || busy.current || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      beforeOpen?.();
      gate?.classList.remove("on");
      return;
    }
    busy.current = true;
    const q = (s: string) => gate.querySelector(s) as HTMLElement;
    const inner = q(".g-inner"), glow = q(".glow"), seam = q(".seam"), left = q(".leaf.l"), right = q(".leaf.r");
    gate.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    gate.classList.remove("play");
    gate.classList.add("on");
    void gate.offsetWidth;
    const images = [...gate.querySelectorAll("img")].map((i) => (i.complete ? Promise.resolve() : new Promise((r) => (i.onload = i.onerror = r))));
    await Promise.race([Promise.all(images), sleep(1500)]);
    gate.classList.add("play");
    await sleep(2100); // logo wipe + line + tagline

    const EASE = "cubic-bezier(.76,0,.24,1)";
    const animate = (el: HTMLElement, frames: Keyframe[], duration: number, delay: number, easing: string) =>
      el.animate(frames, { duration, delay, easing, fill: "forwards" });
    const openAt = zoom ? 450 : 550;
    if (zoom) {
      animate(inner, [{ transform: "scale(1)", opacity: 1 }, { transform: "scale(7)", opacity: 0 }], 850, 0, "cubic-bezier(.55,0,.9,.4)");
      animate(glow, [{ opacity: 1, scale: 1 }, { opacity: 0, scale: 4 }], 850, 0, "ease-in");
    } else {
      // same exit as the website
      animate(inner, [{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(-14px)", opacity: 0 }], 400, 200, "cubic-bezier(.45,0,.55,1)");
      animate(glow, [{ opacity: 1 }, { opacity: 0 }], 450, 200, "ease-in");
    }
    animate(seam, [{ transform: "translateX(-50%) scaleY(0)", opacity: 1 }, { transform: "translateX(-50%) scaleY(1)", opacity: 1 }], 350, zoom ? 150 : 300, "cubic-bezier(.22,1,.36,1)");
    animate(seam, [{ opacity: 1 }, { opacity: 0 }], 350, openAt + 100, "linear");
    animate(left, [{ transform: "translateX(0)" }, { transform: "translateX(-101%)" }], 1050, openAt, EASE);
    animate(right, [{ transform: "translateX(0)" }, { transform: "translateX(101%)" }], 1050, openAt, EASE);
    await sleep(openAt);
    beforeOpen?.();
    await sleep(1100);
    gate.classList.remove("on", "play");
    busy.current = false;
  }, []);

  return { ref, play, hide, isBusy };
}

export function Gate({ ref }: { ref: React.Ref<HTMLDivElement> }) {
  return (
    <div ref={ref} className="gate on" aria-hidden="true">
      <span className="leaf l" />
      <span className="leaf r" />
      <span className="seam" />
      <span className="glow" />
      <div className="g-inner">
        <div className="g-logo">
          <div className="g-mark"><div className="clip a"><img alt="" src={LOGO} /></div></div>
          <div className="g-name"><div className="clip b"><img alt="" src={LOGO} /></div></div>
        </div>
        <span className="g-line"><i /></span>
        <p className="g-meta">Admin Panel</p>
      </div>
    </div>
  );
}
