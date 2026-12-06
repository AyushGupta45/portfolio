"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/dex2/primitives";
import { profile } from "@/data/profile";
import { sfx } from "@/lib/sfx";

const lines = profile.dialogue;

export function TrainerDialogue() {
  const [line, setLine] = useState(0);
  const [visibleCount, setVisibleCount] = useState<number | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    setLine(Math.floor(Math.random() * lines.length));
    return () => window.clearInterval(timer.current);
  }, []);

  function advance() {
    window.clearInterval(timer.current);
    const next = (line + 1) % lines.length;
    const text = lines[next];
    setLine(next);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisibleCount(null);
      setAnnouncement(text);
      return;
    }

    let count = 0;
    setVisibleCount(count);
    sfx.blip();
    timer.current = window.setInterval(() => {
      count++;
      setVisibleCount(count);
      if (count % 2 === 0 && text[count - 1] !== " ") sfx.blip();
      if (count >= text.length) {
        window.clearInterval(timer.current);
        setVisibleCount(null);
        setAnnouncement(text);
      }
    }, 30);
  }

  const text = lines[line];

  return (
    <div className="trainer-dialogue">
      <p className="dex2-body trainer-dialogue-line">
        {lines.map((sample) => (
          <q key={sample} className="trainer-dialogue-size" aria-hidden="true">{sample}</q>
        ))}
        <q aria-hidden="true">{visibleCount === null ? text : text.slice(0, visibleCount)}</q>
        <span className="sr-only">{text}</span>
      </p>
      <span className="sr-only" role="status" aria-atomic="true">{announcement}</span>
      <Button variant="quiet" onClick={advance} leadingIcon={(
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
          <rect x="1.5" y="3" width="13" height="10" rx="1" />
          <path d="m4 5.5 2 2-2 2m3.5.5h4" />
        </svg>
      )}>
        Talk to the trainer
      </Button>
    </div>
  );
}
