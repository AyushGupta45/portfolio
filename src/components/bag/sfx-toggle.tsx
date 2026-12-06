"use client";

import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { isSfxMuted, setSfxMuted, sfx } from "@/lib/sfx";
import { IconButton } from "@/components/dex2/primitives";

export function SfxToggle() {
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    setMuted(isSfxMuted());
  }, []);

  const toggle = () => {
    const next = !muted;
    setSfxMuted(next);
    setMuted(next);
    if (!next) sfx.select();
  };

  return (
    <IconButton
      onClick={toggle}
      aria-label="Sound effects"
      aria-description={muted ? "Activate to unmute." : "Activate to mute."}
      title={muted ? "Unmute sound effects" : "Mute sound effects"}
      aria-pressed={!muted}
      className="dex-sound"
    >
      {muted ? <VolumeX /> : <Volume2 />}
    </IconButton>
  );
}
