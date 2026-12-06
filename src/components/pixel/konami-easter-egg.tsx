"use client";

import { useEffect, useState } from "react";
import { Sparkles } from "lucide-react";
import { isEditable } from "@/lib/dex-navigation";
import { sfx } from "@/lib/sfx";

const SEQUENCE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

/** Classic Konami code — rewards exploration, blocks nothing. */
export function KonamiEasterEgg() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const key = "dex-shiny";
    let progress = 0;
    let dismiss: number | undefined;
    try {
      document.body.classList.toggle("theme-shiny", sessionStorage.getItem(key) === "1");
    } catch {
      // The alternate shell still works when storage is unavailable.
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.isComposing || e.repeat || e.altKey || e.ctrlKey ||
          e.metaKey || e.shiftKey || isEditable(e.target)) {
        progress = 0;
        return;
      }
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key === SEQUENCE[progress]) {
        progress += 1;
        if (progress === SEQUENCE.length) {
          progress = 0;
          setShow(true);
          const shiny = document.body.classList.toggle("theme-shiny");
          sfx.fanfare();
          try {
            sessionStorage.setItem("dex-shiny", shiny ? "1" : "0");
          } catch {
            // Preserve the active appearance without storage.
          }
          window.clearTimeout(dismiss);
          dismiss = window.setTimeout(() => setShow(false), 4000);
        }
      } else {
        progress = key === SEQUENCE[0] ? 1 : 0;
      }
    };

    // Observe the sequence before a navigation region handles its own arrows.
    window.addEventListener("keydown", onKey, true);
    return () => {
      window.removeEventListener("keydown", onKey, true);
      window.clearTimeout(dismiss);
    };
  }, []);

  if (!show) return null;

  return (
    <div
      role="status"
      className="konami-toast pixel-panel pixel-corners animate-fade-up bottom-5 left-1/2 -translate-x-1/2 px-5 py-3 font-pixel text-[11px]"
      style={{ zIndex: 400 }}
    >
      <p className="text-[var(--pixel-ink)] flex items-center gap-1.5">
        a shiny developer appeared!
        <Sparkles size={12} className="shrink-0" />
      </p>
    </div>
  );
}
