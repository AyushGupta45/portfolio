"use client";

import { useId, useState } from "react";
import { FlipHorizontal2 } from "lucide-react";
import { PixelAvatar } from "@/components/pixel/pixel-avatar";
import "./trainer-card.css";

const badges = [
  {
    id: "interface", label: "Frontend",
    edge: "M12 5h24l10 11v16L36 43H12L2 32V16Z",
    enamel: "M14 10h20l7 8v12l-7 8H14l-7-8V18Z",
    glint: "m5 17 9-9h14m11 25-5 6h-9",
    symbol: "M15 16h18v13H15zM15 20h18m-12 4-2 2 2 2m6-4 2 2-2 2m-6 5h6",
  },
  {
    id: "core", label: "Backend",
    edge: "M17 3h14v5h5l9 9v14l-9 9h-5v5H17v-5h-5l-9-9V17l9-9h5Z",
    enamel: "M15 12h18l7 7v10l-7 7H15l-7-7V19Z",
    glint: "m6 18 8-8h14m12 19-6 9h-6",
    symbol: "M18 18h12v12H18zM22 22h4v4h-4zM21 15v3m6-3v3m-6 12v3m6-3v3m-12-12h3m-3 6h3m12-6h3m-3 6h3",
  },
  {
    id: "neural", label: "AI & ML",
    edge: "m24 2 17 12 4 10-4 10-17 12L7 34 3 24l4-10Z",
    enamel: "m24 8 13 9 3 7-3 7-13 9-13-9-3-7 3-7Z",
    glint: "m7 21 3-6 14-10 8 6m7 22-6 4",
    symbol: "m17.5 19 4.5-3m4 1 5 6m-1 4-5 4m-4-1-4-6M24 18v5m-3 1-3-2m8 3 4-1m-6 3-1 3M24 13.5a2.3 2.3 0 1 0 0 4.6 2.3 2.3 0 1 0 0-4.6ZM16 18a2.3 2.3 0 1 0 0 4.6 2.3 2.3 0 1 0 0-4.6Zm16 4a2.3 2.3 0 1 0 0 4.6 2.3 2.3 0 1 0 0-4.6Zm-8 8a2.3 2.3 0 1 0 0 4.6 2.3 2.3 0 1 0 0-4.6Z",
  },
  {
    id: "data", label: "Data",
    edge: "M24 3 43 9v16c0 9-8 15-19 21C13 40 5 34 5 25V9Z",
    enamel: "m24 8 14 5v12c0 7-7 12-14 16-7-4-14-9-14-16V13Z",
    glint: "M8 23V11l16-5 8 3m5 24c-2 3-5 5-8 7",
    symbol: "M16 19c0-2 3.6-3.5 8-3.5s8 1.5 8 3.5-3.6 3.5-8 3.5-8-1.5-8-3.5Zm0 0v10c0 2 3.6 3.5 8 3.5s8-1.5 8-3.5V19m-16 5c0 2 3.6 3.5 8 3.5s8-1.5 8-3.5",
  },
  {
    id: "device", label: "Android",
    edge: "m16 3 16 0 8 8v26l-8 8H16l-8-8V11Z",
    enamel: "m18 8 12 0 5 5v22l-5 5H18l-5-5V13Z",
    glint: "M11 24V12l6-6h11m9 23v7l-6 6",
    symbol: "M20 14h8l2 2v16l-2 2h-8l-2-2V16zM22 17h4m-3 14h2m-4-6a3 3 0 0 1 6 0zm1-2-1-1m4 1 1-1",
  },
  {
    id: "flow", label: "Automation",
    edge: "M8 5h22l15 11v16L30 43H8l-5-7 6-12-6-12Z",
    enamel: "M11 10h17l12 9v10l-12 9H11l-3-3 6-11-6-11Z",
    glint: "M9 8h19l9 6m2 18-10 8H19",
    symbol: "M16 28h5l5-8h5m-3-3 3 3-3 3m-8 9h6l5-7h4m-2-2 2 2-2 2",
  },
] as const;

type Badge = (typeof badges)[number];

function BadgeArtwork({ badge }: { badge: Badge }) {
  return (
    <svg className="trainer-badge-art" viewBox="0 0 48 48" aria-hidden="true">
      <path d={badge.edge} fill="var(--badge-rim)" stroke="var(--badge-shadow)" strokeWidth="1.5" strokeLinejoin="round" />
      <path d={badge.enamel} fill="var(--badge-enamel)" stroke="var(--badge-shadow)" strokeWidth="1" strokeLinejoin="round" />
      <path d={badge.glint} fill="none" stroke="var(--badge-sheen)" strokeWidth="1.35" strokeLinecap="round" />
      <path d={badge.symbol} fill="none" stroke="var(--badge-symbol)" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TrainerCard() {
  const collectionId = useId();
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="trainer-portrait" data-flipped={flipped}>
      <button
        type="button"
        className="trainer-card-flip"
        aria-label="Badge collection"
        aria-pressed={flipped}
        aria-controls={collectionId}
        title={flipped ? "Show trainer portrait" : "Show badge collection"}
        onClick={() => setFlipped((current) => !current)}
      >
        <span className="trainer-card-flip-icon"><FlipHorizontal2 aria-hidden="true" /></span>
      </button>
      <div className="trainer-card-rotor">
        <figure className="trainer-card-front" aria-hidden={flipped}>
          <PixelAvatar priority />
          <figcaption className="dex2-metadata" data-compact>ID / 001</figcaption>
        </figure>
        <section id={collectionId} className="trainer-card-back" aria-labelledby={`${collectionId}-heading`} aria-hidden={!flipped} inert={!flipped}>
          <h2 id={`${collectionId}-heading`} className="dex2-metadata trainer-card-heading" data-uppercase>Badge Collection</h2>
          <ul className="trainer-badges" role="list">
            {badges.map((badge) => (
              <li key={badge.id} data-badge={badge.id}>
                <BadgeArtwork badge={badge} />
                <span>{badge.label}</span>
              </li>
            ))}
          </ul>
          <footer className="dex2-metadata trainer-card-inscription" data-compact aria-hidden="true">
            <span>TRAINER / 001</span>
            <span>06 BADGES</span>
          </footer>
        </section>
      </div>
    </div>
  );
}
