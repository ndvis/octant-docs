"use client";
import { Check, Copy } from "lucide-react";
import { useState } from "react";

const COMMAND = "cargo install octant";

/** Compact copyable `cargo install octant` snippet for the landing hero. */
export function CargoInstall() {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard?.writeText(COMMAND).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <div className="inline-flex items-center gap-3 rounded-lg border bg-fd-card/80 px-4 py-2 font-mono text-sm text-fd-foreground shadow-xs">
      <span className="select-none text-fd-muted-foreground">$</span>
      <code>{COMMAND}</code>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Copied command" : "Copy cargo install command"}
        className="ml-1 inline-flex size-6 items-center justify-center rounded-md text-fd-muted-foreground transition-colors hover:bg-fd-accent hover:text-fd-foreground"
      >
        {copied ? (
          <Check className="size-3.5 text-emerald-500" />
        ) : (
          <Copy className="size-3.5" />
        )}
      </button>
    </div>
  );
}
