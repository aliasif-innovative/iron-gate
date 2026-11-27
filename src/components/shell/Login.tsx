"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Field, Input } from "@/components/ui/form";
import { signIn } from "@/lib/store";
import { cn } from "@/lib/utils";

interface Props {
  /** the card has risen into view */
  visible: boolean;
  /** true while the intro gate is animating */
  isBusy: () => boolean;
  onSuccess: () => void;
}

const hintClass = "mt-3.5 font-mono text-[12px]";
const eyeIcon = { viewBox: "0 0 24 24", width: 20, height: 20, fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function Login({ visible, isBusy, onSuccess }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const passwordRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (isBusy()) return;
    if (signIn(email, password)) {
      setError("");
      onSuccess();
      return;
    }
    setError("Wrong email or password.");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    formRef.current?.animate(
      [0, -8, 7, -5, 3, 0].map((x) => ({ transform: `translateX(${x}px)` })),
      { duration: 400, easing: "ease" },
    );
  }

  function toggleEye() {
    setShow((s) => !s);
    requestAnimationFrame(() => {
      const input = passwordRef.current;
      if (!input) return;
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    });
  }

  return (
    <section className="grid min-h-screen place-items-center bg-[radial-gradient(900px_500px_at_50%_-10%,var(--color-navy),var(--color-night))] p-6">
      <form
        ref={formRef}
        onSubmit={submit}
        autoComplete="off"
        className={cn("w-full max-w-[380px] rounded-[18px] border border-line bg-midnight p-8", visible ? "animate-card-in" : "translate-y-4.5 scale-[0.97] opacity-0")}
      >
        <img src="https://irongate-chi.vercel.app/assets/logo/irongate-logo-white.png" alt="Irongate Security" className="mb-[22px] block h-11" />
        <h1 className="mb-1 font-display text-[34px] font-semibold">Admin sign in</h1>
        <p className="mb-[22px] text-ink-3">Manage the Irongate Security website content and enquiries.</p>
        <Field label="Email" htmlFor="lu">
          <Input id="lu" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </Field>
        <Field label="Password" htmlFor="lp">
          <div className="relative">
            <Input ref={passwordRef} id="lp" type={show ? "text" : "password"} required autoComplete="current-password" className="pr-12" value={password} onChange={(e) => setPassword(e.target.value)} />
            <button
              type="button"
              onClick={toggleEye}
              aria-label={show ? "Hide password" : "Show password"}
              aria-pressed={show}
              className={cn("absolute right-1.5 top-1/2 grid size-[38px] -translate-y-1/2 place-items-center rounded-[9px] transition-colors hover:bg-indigo/35 hover:text-white", show ? "text-indigo-soft" : "text-ink-3")}
            >
              {show ? (
                <svg {...eyeIcon}><path d="M17.9 17.9A10.1 10.1 0 0 1 12 19c-6.4 0-10-7-10-7a17.7 17.7 0 0 1 4.1-4.9M9.9 5.2A9.7 9.7 0 0 1 12 5c6.4 0 10 7 10 7a17.8 17.8 0 0 1-2.2 3.2M1 1l22 22" /><path d="M14.1 14.1a3 3 0 1 1-4.2-4.2" /></svg>
              ) : (
                <svg {...eyeIcon}><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>
              )}
            </button>
          </div>
        </Field>
        <Button type="submit" variant="primary" className="w-full">Sign in</Button>
        <div className={cn(hintClass, "text-err")} role="alert">{error}</div>
        <div className={cn(hintClass, "text-ink-3")}>Demo login: admin@irongatesecurity.ae / irongate2026</div>
      </form>
    </section>
  );
}
