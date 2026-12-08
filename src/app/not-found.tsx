import { ArrowLeft } from "lucide-react";
import { ActionLink, Led, Lens, PokeBallEmblem, Surface } from "@/components/dex2/primitives";

export default function NotFound() {
  return (
    <main className="dex2 dex-intro-encounter dex-not-found" id="main-content">
      <div className="encounter-device">
        <header className="encounter-header">
          <span className="encounter-lens"><Lens /></span>
          <span className="encounter-leds"><Led tone="amber" /><Led tone="green" /></span>
          <span className="dex2-brand">Pokédex</span>
        </header>
        <Surface className="encounter-display">
          <div className="encounter-intro not-found-screen">
            <div className="encounter-artwork not-found-badge" aria-hidden="true">
              <span className="dex2-metadata" data-uppercase>Status / Error</span>
              <div className="not-found-emblem">
                <PokeBallEmblem />
                <p className="not-found-code">404</p>
              </div>
            </div>
            <div className="encounter-identity">
              <p className="dex2-metadata" data-uppercase>Signal lost</p>
              <h1 className="dex2-intro-name">
                <span className="sr-only">404 — </span>Route not found
              </h1>
              <p className="dex2-body encounter-description">
                There&apos;s no route here — just tall grass. Head back to the Pokédex to continue exploring.
              </p>
              <ActionLink href="/" clientNavigation variant="primary" leadingIcon={<ArrowLeft />}>
                Return to Pokédex
              </ActionLink>
            </div>
          </div>
        </Surface>
        <footer className="encounter-footer">
          <span className="dex2-metadata" data-compact>Personal edition</span>
          <span className="dex2-metadata" data-compact>HTTP 404</span>
        </footer>
      </div>
    </main>
  );
}
