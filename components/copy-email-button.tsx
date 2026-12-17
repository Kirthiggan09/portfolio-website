"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmailButton({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 2200);
  }

  const label = state === "copied" ? "Email copied" : state === "failed" ? "Copy failed, select the address" : "Copy email address";

  return (
    <button type="button" className="btn btn-ghost" onClick={copy} aria-live="polite">
      {state === "copied" ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
      <span>{label}</span>
    </button>
  );
}
