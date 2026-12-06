"use client";

import { useEffect, useRef } from "react";
import { Button, PokeBallEmblem } from "@/components/dex2/primitives";

export function BootSequence({ onDone }: { onDone: () => void }) {
  const frame = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!frame.current) return;
    const duration = Number.parseFloat(getComputedStyle(frame.current).getPropertyValue("--dex2-motion-boot"));
    if (!duration) {
      onDone();
      return;
    }

    const skip = frame.current.querySelector("button");
    if (document.documentElement.dataset.dexEntryFocus === "true") skip?.focus({ preventScroll: true });

    const timer = window.setTimeout(onDone, duration);
    const onKey = (event: KeyboardEvent) => {
      const nativeSkip = event.target === skip && (event.key === "Enter" || event.key === " ");
      if (nativeSkip || event.key === "Tab" || event.repeat || event.isComposing ||
          event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented) return;
      event.preventDefault();
      onDone();
    };
    const onPointer = (event: PointerEvent) => {
      if (event.target instanceof Node && skip?.contains(event.target)) return;
      onDone();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [onDone]);

  return (
    <div className="encounter-boot" ref={frame}>
      <div className="encounter-boot-content">
        <PokeBallEmblem />
        <p className="dex2-section-heading" role="status">Opening Trainer File</p>
        <span className="encounter-boot-track" aria-hidden="true"><span /></span>
        <Button variant="quiet" onClick={onDone}>Skip startup</Button>
      </div>
    </div>
  );
}
