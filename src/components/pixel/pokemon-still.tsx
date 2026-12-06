import Image from "next/image";
import type { DreamPokemon } from "@/data/dream-team";
import { withBasePath } from "@/lib/base-path";

export function PokemonStill({
  pokemon, decorative = false, className,
}: {
  pokemon: DreamPokemon;
  decorative?: boolean;
  className: string;
}) {
  const still = pokemon.image.replace("/pokemon/", "/pokemon/stills/").replace(/\.gif$/, ".png");
  return (
    <div className={className}>
      <Image src={withBasePath(still)} alt={decorative ? "" : pokemon.name} fill unoptimized />
    </div>
  );
}
