"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { legacyDestinations } from "@/lib/dex-navigation";
import { sfx } from "@/lib/sfx";
import { IntroScreen } from "./intro-screen";
import { BootSequence } from "./boot-sequence";

/** Soft specular sheen that trails the pointer across the whole screen.
 * Desktop fine-pointer devices only; off under reduced motion. */
function ScreenGlare() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const x = (e.clientX / window.innerWidth - 0.5) * 60;
        const y = (e.clientY / window.innerHeight - 0.5) * 40;
        el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <div ref={ref} className="screen-glare" aria-hidden="true" />;
}

/** Tiny pixel sparkles dropped behind the cursor as it moves. */
function CursorTrail() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let last = 0;
    const colors = ["#f5d442", "#e8452f", "#7fb2e5", "#f5efe2"];
    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - last < 48) return;
      last = now;
      const spark = document.createElement("span");
      spark.className = "cursor-spark";
      const size = Math.random() > 0.5 ? 5 : 3;
      spark.style.width = `${size}px`;
      spark.style.height = `${size}px`;
      spark.style.left = `${e.clientX - size / 2}px`;
      spark.style.top = `${e.clientY - size / 2}px`;
      spark.style.background = colors[Math.floor(Math.random() * colors.length)];
      document.body.appendChild(spark);
      spark.addEventListener("animationend", () => spark.remove());
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return null;
}


export function BagApp() {
  const router = useRouter();
  const [booting, setBooting] = useState(false);
  const started = useRef(false);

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

  const openBag = useCallback((keyboard = false) => {
    if (started.current || legacyDestinations.has(window.location.hash.slice(1))) return;
    started.current = true;
    if (keyboard) document.documentElement.dataset.dexEntryFocus = "true";
    sfx.boot();
    setBooting(true);
  }, []);

  const finishBoot = useCallback(() => {
    router.push("/about", { scroll: false });
  }, [router]);

  return (
    <main className="theme-pixel dex-intro-encounter" id="main-content">
      <div className="app-scanlines" aria-hidden="true" />
      <ScreenGlare />
      <CursorTrail />
      {booting ? <BootSequence onDone={finishBoot} /> : <IntroScreen openBag={openBag} />}
    </main>
  );
}
