"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { KeyHint, Led, Lens, Surface } from "@/components/dex2/primitives";
import { legacyDestinations } from "@/lib/dex-navigation";
import { sfx } from "@/lib/sfx";
import { IntroScreen } from "./intro-screen";
import { BootSequence } from "./boot-sequence";

export function BagApp() {
  const router = useRouter();
  const [booting, setBooting] = useState(false);
  const started = useRef(false);
  const finished = useRef(false);

  useLayoutEffect(() => {
    function migrateHash() {
      const legacy = legacyDestinations.get(window.location.hash.slice(1));
      const prepaint = document.querySelector<HTMLStyleElement>("#dex-legacy-prepaint")?.sheet;
      if (prepaint) prepaint.disabled = true;
      if (!legacy) {
        delete document.documentElement.dataset.dexLegacyEntry;
        return;
      }
      document.documentElement.dataset.dexLegacyEntry = "true";
      router.replace(legacy + window.location.search, { scroll: false });
    }
    migrateHash();
    window.addEventListener("hashchange", migrateHash);
    return () => {
      window.removeEventListener("hashchange", migrateHash);
      delete document.documentElement.dataset.dexLegacyEntry;
    };
  }, [router]);

  useEffect(() => {
    if (!legacyDestinations.has(window.location.hash.slice(1))) router.prefetch("/about");
  }, [router]);

  const openBag = useCallback((keyboard = false) => {
    if (started.current || legacyDestinations.has(window.location.hash.slice(1))) return;
    started.current = true;
    if (keyboard) document.documentElement.dataset.dexEntryFocus = "true";
    sfx.boot();
    setBooting(true);
  }, []);

  const finishBoot = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    router.push("/about", { scroll: false });
  }, [router]);

  return (
    <main className="dex2 dex-intro-encounter" id="main-content">
      <div className="encounter-device">
        <header className="encounter-header">
          <span className="encounter-lens"><Lens /></span>
          <span className="encounter-leds"><Led tone="amber" /><Led tone="green" /></span>
          <span className="dex2-brand">Pokédex</span>
          <span className="dex2-metadata encounter-version">V.02</span>
        </header>
        <Surface className="encounter-display">
          <IntroScreen openBag={openBag} booting={booting} />
          {booting && <BootSequence onDone={finishBoot} />}
        </Surface>
        <footer className="encounter-footer">
          <span className="dex2-metadata" data-compact>Personal edition</span>
          {!booting && <KeyHint keys="Enter">Begin</KeyHint>}
        </footer>
      </div>
    </main>
  );
}
