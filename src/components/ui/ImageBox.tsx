"use client";

import { useRef } from "react";
import { toast } from "@/lib/toast";
import { cn, fileToDataUrl } from "@/lib/utils";

interface Props {
  label: string;
  value: string;
  onChange: (value: string) => void;
  wide?: boolean;
  /** larger preview, used inside forms */
  large?: boolean;
  logo?: boolean;
}

export function ImageBox({ label, value, onChange, wide, large, logo }: Props) {
  const input = useRef<HTMLInputElement>(null);

  async function upload(file: File | undefined) {
    if (!file) return;
    try {
      onChange(await fileToDataUrl(file, wide ? 1600 : 600));
      toast("Image ready — press Save");
    } catch {
      toast("Could not read that image.", true);
    }
  }

  return (
    <div className={cn("shrink-0", !wide ? "w-32" : large ? "w-[260px]" : "w-[180px]")}>
      <label className="mb-1.5 block text-[13px] font-medium">{label}</label>
      <button
        type="button"
        onClick={() => input.current?.click()}
        style={value ? { backgroundImage: `url("${value}")` } : undefined}
        className={cn(
          "grid w-full place-items-center rounded-xl border border-indigo bg-center bg-no-repeat p-1.5 text-center text-[12px] transition-[border-color,background-color,scale] duration-300 ease-smooth hover:scale-[1.02] hover:border-indigo-soft",
          !wide ? "h-32 bg-contain" : cn("bg-cover", large ? "h-[150px]" : "h-[100px]"),
          logo ? "bg-porcelain text-night" : "bg-night text-ink-3",
        )}
        aria-label={value ? `Replace ${label}` : `Upload ${label}`}
      >
        {!value && "Click to upload"}
      </button>
      <input
        ref={input}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          void upload(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
      {value && (
        <button type="button" onClick={() => onChange("")} className="mt-1.5 block w-full py-px text-[13px] text-ink-3 hover:text-err">
          Remove image
        </button>
      )}
    </div>
  );
}
