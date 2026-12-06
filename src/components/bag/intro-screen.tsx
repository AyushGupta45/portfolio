"use client";

import { useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/dex2/primitives";
import { PixelAvatar } from "@/components/pixel/pixel-avatar";
import { PokemonStill } from "@/components/pixel/pokemon-still";
import { DREAM_TEAM } from "@/data/dream-team";
import { profile } from "@/data/profile";

const encounterCompanions = DREAM_TEAM.filter(({ name }) => name === "Pikachu" || name === "Lucario");

export function IntroScreen({ openBag, booting }: { openBag: (keyboard: boolean) => void; booting: boolean }) {
  useEffect(() => {
    if (booting) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Enter" || event.defaultPrevented || event.isComposing || event.repeat ||
          event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.target !== document.body) return;
      event.preventDefault();
      openBag(true);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [booting, openBag]);

  return (
    <div className="encounter-intro" inert={booting} data-booting={booting || undefined}>
      <figure className="encounter-artwork">
        <figcaption className="dex2-metadata" data-uppercase>Trainer ID / 001</figcaption>
        <PixelAvatar className="encounter-portrait" priority />
        {encounterCompanions.map((pokemon) => (
          <PokemonStill key={pokemon.id} pokemon={pokemon} className={`encounter-companion encounter-${pokemon.name.toLowerCase()}`} />
        ))}
      </figure>
      <div className="encounter-identity">
        <p className="dex2-metadata" data-uppercase>A new encounter</p>
        <h1 className="dex2-intro-name">{profile.name}</h1>
        <p className="encounter-role">{profile.role}</p>
        <p className="dex2-body encounter-description">Building with code, AI and automation. Explore my journey, projects and abilities.</p>
        <Button trailingIcon={<ArrowRight />} onClick={(event) => openBag(event.detail === 0)}>
          Open Pokédex
        </Button>
      </div>
    </div>
  );
}
