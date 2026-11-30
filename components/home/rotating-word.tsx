"use client";
import { useEffect, useState } from "react";

/**
 * Cycles through `words` (with an optional `prefix`), unfolding the full phrase
 * upward from a clipped baseline; holds the first one when motion is reduced.
 */
export function RotatingWord({
  prefix,
  words,
}: {
  prefix?: string;
  words: string[];
}) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % words.length), 2800);
    return () => clearInterval(id);
  }, [words.length]);

  return (
    <span className="inline-block overflow-hidden py-0.5 align-bottom [perspective:500px]">
      <span key={i} className="octant-word inline-block">
        {prefix ? `${prefix} ` : null}
        <span className="text-fd-foreground">{words[i]}</span>
      </span>
    </span>
  );
}
