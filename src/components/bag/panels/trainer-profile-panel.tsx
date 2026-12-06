import { ArrowRight, ExternalLink, MapPin } from "lucide-react";
import { ActionLink, Icon, Surface } from "@/components/dex2/primitives";
import { PixelAvatar } from "@/components/pixel/pixel-avatar";
import { PokemonStill } from "@/components/pixel/pokemon-still";
import { profile } from "@/data/profile";
import { DREAM_TEAM } from "@/data/dream-team";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { withBasePath } from "@/lib/base-path";
import { projectEntries } from "@/lib/dex-navigation";
import { TrainerDialogue } from "./trainer-dialogue";
import "./trainer-profile.css";

const currentJob = experience.find(({ current }) => current);
const discipline = education[0]?.degree.split(" in ").at(-1);
const academicField = discipline === "AI & Data Science" ? "Artificial Intelligence and Data Science" : discipline;
const background = currentJob
  ? `Currently a ${currentJob.role} at ${currentJob.company}${academicField ? `, with an academic background in ${academicField}` : ""}.`
  : academicField && `My academic background is in ${academicField}.`;
const tones: Record<string, string> = { Electric: "electric", Fire: "fire", Water: "water", Ghost: "psychic", Fighting: "ground" };

const highlights = [
  { label: "Registered projects", value: projectEntries.length },
  { label: "Current employer", value: currentJob?.company === "Tata Consultancy Services" ? "TCS" : currentJob?.company },
  { label: "Academic field", value: discipline === "AI & Data Science" ? "AI & DS" : discipline },
];

export function TrainerProfilePanel() {
  return (
    <article className="trainer-profile-content" aria-labelledby="trainer-name">
      <section className="trainer-hero" aria-labelledby="trainer-name">
        <p className="dex2-metadata trainer-eyebrow" data-uppercase>Trainer Profile</p>
        <figure className="trainer-portrait">
          <PixelAvatar priority />
          <figcaption className="dex2-metadata" data-compact>ID / 001</figcaption>
        </figure>
        <div className="trainer-identity">
          <h1 id="trainer-name" className="dex2-about-name">{profile.name}</h1>
          <p className="trainer-role">{profile.role}</p>
          <p className="trainer-location dex2-secondary">
            <Icon><MapPin /></Icon>
            {profile.location.split(",")[0]}
          </p>
          <p className="trainer-summary dex2-body">
            I build applications at the intersection of full-stack development, AI and automation. {background}
          </p>
          <div className="trainer-actions">
            <ActionLink href={withBasePath(profile.links.resume)} variant="primary" target="_blank" rel="noopener"
              aria-label="View résumé (opens in a new tab)" trailingIcon={<ExternalLink />}>
              View résumé
            </ActionLink>
            <ActionLink href="/contact" clientNavigation scroll={false} trailingIcon={<ArrowRight />}>
              Contact
            </ActionLink>
          </div>
        </div>
      </section>

      <Surface tone="secondary" className="trainer-highlights">
        <dl aria-label="Profile highlights">
          {highlights.filter(({ value }) => value !== undefined).map(({ label, value }) => (
            <div key={label}>
              <dt className="dex2-metadata" data-uppercase>{label}</dt>
              <dd className="dex2-section-heading">{value}</dd>
            </div>
          ))}
        </dl>
      </Surface>

      <section className="trainer-team" aria-labelledby="dream-team-title">
        <div className="trainer-team-heading">
          <h2 id="dream-team-title" className="dex2-section-heading">Dream team</h2>
          <span className="dex2-metadata">PARTY / {String(DREAM_TEAM.length).padStart(2, "0")}</span>
        </div>
        <ul className="trainer-roster">
          {DREAM_TEAM.map((pokemon) => (
            <li key={pokemon.id} data-tone={tones[pokemon.type[0]] ?? "normal"}>
              <PokemonStill pokemon={pokemon} decorative className="trainer-team-sprite" />
              <p className="trainer-companion-name">{pokemon.name}</p>
              <p className="trainer-companion-types dex2-secondary">{pokemon.type.join(" · ")}</p>
            </li>
          ))}
        </ul>
        <TrainerDialogue />
      </section>
    </article>
  );
}
