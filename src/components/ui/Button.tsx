import Link from "next/link";
import { cn } from "@/lib/utils";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[11px] border transition-[background-color,border-color,color,translate,scale,box-shadow] duration-250 ease-smooth hover:-translate-y-px active:translate-y-0 active:scale-[0.97]";

const variants = {
  default: "border-indigo text-white hover:bg-navy",
  primary: "border-indigo-soft bg-indigo-soft font-semibold text-night hover:border-white hover:bg-white hover:shadow-[0_8px_24px_-8px_rgb(169_169_220/0.55)]",
  white: "border-porcelain bg-porcelain font-semibold text-night",
  danger: "border-err/50 text-err hover:bg-err/10",
};
const sizes = {
  md: "px-4 py-[9px]",
  sm: "px-3 py-1.5 text-[13px]",
  icon: "size-10 shrink-0",
};

export interface ButtonStyle {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
}

export const buttonClass = ({ variant = "default", size = "md" }: ButtonStyle = {}, extra?: string) => cn(base, variants[variant], sizes[size], extra);

export function Button({ variant, size, className, type = "button", ...props }: React.ComponentProps<"button"> & ButtonStyle) {
  return <button type={type} className={buttonClass({ variant, size }, className)} {...props} />;
}

export function ButtonLink({ variant, size, className, ...props }: React.ComponentProps<typeof Link> & ButtonStyle) {
  return <Link className={buttonClass({ variant, size }, className)} {...props} />;
}

/** Dashed full-width "add" button */
export function AddButton({ className, ...props }: React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      className={cn(
        "block w-full rounded-[14px] border border-dashed border-indigo p-4 text-center text-ink-3 transition-[background-color,color,border-color,translate] duration-250 ease-smooth hover:-translate-y-px hover:border-indigo-soft hover:bg-midnight hover:text-white",
        className,
      )}
      {...props}
    />
  );
}
