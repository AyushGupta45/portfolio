"use client";

import { useEffect, useState } from "react";
import { MessageSquare } from "lucide-react";
import { Button } from "@/components/dex2/primitives";
import { profile } from "@/data/profile";

export function TrainerDialogue() {
  const [line, setLine] = useState(0);

  useEffect(() => {
    setLine(Math.floor(Math.random() * profile.dialogue.length));
  }, []);

  return (
    <div className="trainer-dialogue">
      <p className="dex2-body" aria-live="polite" aria-atomic="true">
        <q>{profile.dialogue[line]}</q>
      </p>
      <Button variant="quiet" leadingIcon={<MessageSquare />}
        onClick={() => setLine((current) => (current + 1) % profile.dialogue.length)}>
        Talk to the trainer
      </Button>
    </div>
  );
}
