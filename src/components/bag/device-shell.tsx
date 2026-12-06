"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import { Folder, Menu, User, X } from "lucide-react";
import { Icon, IconButton, KeyHint, Led, Lens, NavItem, PokeBallEmblem, Status, Surface } from "@/components/dex2/primitives";
import { BAG_ITEMS, type BagItemId } from "@/lib/bag-items";
import { getDestination, isEditable, projectEntries, projectNumber, projectPath, sectionPath } from "@/lib/dex-navigation";
import { sfx } from "@/lib/sfx";
import { DisplayNavigationContext } from "./display-navigation";
import { ProjectReturnLink } from "./project-navigation";
import { SfxToggle } from "./sfx-toggle";

function moveSidebarFocus(event: KeyboardEvent<HTMLElement>) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    const links = Array.from(event.currentTarget.querySelectorAll("a"));
    const index = links.findIndex((link) => link === event.target);
    if (index === -1) return;
    event.preventDefault();
    const step = event.key === "ArrowUp" ? -1 : 1;
    links[(index + step + links.length) % links.length]?.focus();
    sfx.nav();
}

function PrimaryNav({ current, onNavigate }: { current: BagItemId; onNavigate?: (id: BagItemId) => void }) {
  return (
    <nav className="dex-primary-nav" aria-label="Primary sections" onKeyDown={moveSidebarFocus}>
      {BAG_ITEMS.map(({ id, label }, index) => (
        <NavItem key={id} number={String(index + 1).padStart(2, "0")} label={label}
          href={sectionPath(id)} active={current === id} scroll={false} onNavigate={() => onNavigate?.(id)} />
      ))}
    </nav>
  );
}

function ProjectNavigator({ activeSlug }: { activeSlug: string }) {
  return (
    <nav className="dex-project-nav" aria-label="Project navigation" onKeyDown={moveSidebarFocus}>
      <ProjectReturnLink />
      {projectEntries.map(({ slug, name }) => (
        <NavItem key={slug} number={projectNumber(slug)} label={name}
          href={projectPath(slug)} active={activeSlug === slug} scroll={false} replace />
      ))}
    </nav>
  );
}

function MobileDock({ current, label, onMenuNavigate }: { current: BagItemId; label: string; onMenuNavigate: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px) and (min-height: 560px)");
    const closeOnDesktop = () => { if (desktop.matches) dialog.current?.close(); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function showMenu() {
    const element = dialog.current;
    if (!element) return;
    element.showModal();
    setOpen(true);
    element.querySelector<HTMLAnchorElement>("[aria-current]")?.focus({ preventScroll: true });
  }

  const other = current !== "about" && current !== "projects";

  return (
    <div className="dex-mobile">
      <nav className="dex-dock" aria-label="Quick navigation">
        <Link href="/about" scroll={false} aria-current={current === "about" ? "page" : undefined}>
          <Icon><User /></Icon> Profile
        </Link>
        <Link href="/projects" scroll={false} aria-current={current === "projects" ? "page" : undefined}>
          <Icon><Folder /></Icon> Work
        </Link>
        <button type="button" onClick={showMenu} aria-haspopup="dialog"
          aria-expanded={open} aria-controls="dex-menu" data-current={other || undefined}
          aria-label={other ? `Menu, current section ${label}` : "Menu"}>
          <Icon><Menu /></Icon>
          <span>Menu{other && <small className="dex-dock-current">{label}</small>}</span>
        </button>
      </nav>
      <dialog id="dex-menu" ref={dialog} aria-labelledby="dex-menu-title" className="dex-menu"
        onClose={() => setOpen(false)}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className="dex-menu-content">
          <div className="dex-menu-heading">
            <h2 id="dex-menu-title" className="dex2-section-heading">Sections</h2>
            <IconButton aria-label="Close section menu" onClick={() => dialog.current?.close()}><X /></IconButton>
          </div>
          <PrimaryNav current={current} onNavigate={(id) => {
            dialog.current?.close();
            if (sectionPath(id) !== pathname.replace(/\/$/, "")) onMenuNavigate();
          }} />
        </div>
      </dialog>
    </div>
  );
}

type Position = { display: number; document: number };
const CATALOGUE = "/projects" as const;
type ProjectOrigin = { route: "/about" | typeof CATALOGUE; card: string };
type HistoryOrigin = { shell: string; detail: string; origin: ProjectOrigin | null };

export function DeviceShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const route = pathname.replace(/\/$/, "") || "/";
  const router = useRouter();
  const { item, project } = getDestination(route);
  const current = item?.id ?? "about";
  const display = useRef<HTMLElement>(null);
  const positions = useRef(new Map<string, Position>());
  const previousRoute = useRef<string | null>(null);
  const browserPath = useRef("");
  const traversal = useRef(false);
  const focusDisplay = useRef(false);
  const shell = useRef("");
  const activeOrigin = useRef<ProjectOrigin | null>(null);
  const pendingOrigin = useRef<{ detail: string; origin: ProjectOrigin | null } | null>(null);
  const [query, setQuery] = useState("");
  const [projectReturnPath, setProjectReturnPath] = useState<ProjectOrigin["route"]>(CATALOGUE);

  useEffect(() => {
    const original = history.scrollRestoration;
    history.scrollRestoration = "manual";
    const markTraversal = () => {
      traversal.current = window.location.pathname !== browserPath.current;
      const from = previousRoute.current;
      if (traversal.current && from && display.current) {
        positions.current.set(from, { display: display.current.scrollTop, document: window.scrollY });
      }
    };
    window.addEventListener("popstate", markTraversal, true);
    return () => {
      window.removeEventListener("popstate", markTraversal, true);
      history.scrollRestoration = original;
    };
  }, []);

  useLayoutEffect(() => {
    const main = display.current;
    if (!main) return;
    if (!shell.current) shell.current = Math.random().toString(36).slice(2);
    const previous = previousRoute.current;
    const leavingProject = !!previous?.startsWith("/projects/") && !project;
    const returningOrigin = leavingProject && traversal.current && activeOrigin.current?.route === route
      ? activeOrigin.current : null;
    const catalogueFallback = leavingProject && !traversal.current && route === CATALOGUE;
    const readPosition = () => ({ display: main.scrollTop, document: window.scrollY });
    const savePosition = () => positions.current.set(route, readPosition());
    const saved = traversal.current ? positions.current.get(route) : undefined;
    const entryFocus = document.documentElement.dataset.dexEntryFocus === "true";
    const moveFocus = focusDisplay.current || returningOrigin || catalogueFallback || entryFocus;

    if (project && previous !== route) {
      const pending = pendingOrigin.current;
      if (!traversal.current && pending?.detail === route) {
        const marker: HistoryOrigin = { shell: shell.current, detail: route, origin: pending.origin };
        history.replaceState({ ...history.state, dexProjectOrigin: marker }, "");
      }
      const marker = history.state?.dexProjectOrigin as HistoryOrigin | undefined;
      activeOrigin.current = marker?.shell === shell.current && marker.detail === route ? marker.origin : null;
    } else if (!project) {
      activeOrigin.current = null;
    }
    setProjectReturnPath(activeOrigin.current?.route ?? CATALOGUE);
    pendingOrigin.current = null;

    delete document.documentElement.dataset.dexEntryFocus;
    traversal.current = false;
    focusDisplay.current = false;
    previousRoute.current = route;
    browserPath.current = window.location.pathname;

    if (previous && previous !== route) {
      main.scrollTop = saved?.display ?? 0;
      window.scrollTo({ top: saved?.document ?? 0, behavior: "instant" });
    }
    if (moveFocus) {
      const card = returningOrigin && Array.from(main.querySelectorAll<HTMLAnchorElement>("[data-project-card]"))
        .find((link) => link.dataset.projectCard === returningOrigin.card);
      (card || main).focus({ preventScroll: true });
    }

    main.addEventListener("scroll", savePosition, { passive: true });
    window.addEventListener("scroll", savePosition, { passive: true });
    savePosition();
    return () => {
      main.removeEventListener("scroll", savePosition);
      window.removeEventListener("scroll", savePosition);
    };
  }, [route, project]);

  useEffect(() => {
    if (!project) return;
    const escape = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented || event.isComposing ||
          event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
          isEditable(event.target) || document.querySelector("dialog[open]")) return;
      event.preventDefault();
      sfx.back();
      if (activeOrigin.current) history.back();
      else router.push(CATALOGUE, { scroll: false });
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [project, router]);

  function onNavigationClick(event: MouseEvent) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
    if (!link || link.target || link.origin !== window.location.origin) return;
    pendingOrigin.current = null;
    if (link.dataset.projectCard && (route === CATALOGUE || route === "/about")) {
      positions.current.set(route, { display: display.current?.scrollTop ?? 0, document: window.scrollY });
      pendingOrigin.current = { detail: link.dataset.projectCard, origin: { route, card: link.dataset.projectCard } };
      focusDisplay.current = event.detail === 0;
      sfx.select();
    } else if (link.hasAttribute("data-project-return")) {
      sfx.back();
      if (activeOrigin.current) {
        event.preventDefault();
        history.back();
      }
    } else if (project && (link.hasAttribute("data-project-sibling") || link.closest(".dex-project-nav"))) {
      const sibling = link.pathname.replace(/\/$/, "").split("/").at(-1);
      if (!sibling || sibling === project.slug) return;
      pendingOrigin.current = { detail: projectPath(sibling), origin: activeOrigin.current };
      focusDisplay.current = !link.closest(".dex-project-nav");
      sfx.select();
    } else if (link.closest(".dex-primary-nav, .dex-dock") && link.pathname !== window.location.pathname) {
      sfx.select();
    }
  }

  return (
    <div className="dex2 dex-stage">
      <div className="dex-device" onClickCapture={onNavigationClick}>
        <a className="dex-skip" href="#main-content">Skip to content</a>
        <header className="dex-hardware-header">
          <div className="dex-hardware-brand">
            <div className="dex-lens-mount"><Lens /></div>
            <span className="dex-hardware-leds"><Led tone="amber" /><Led tone="green" /></span>
            <span className="dex2-brand">Pokédex</span>
          </div>
          <div className="dex-hardware-actions">
            <span className="dex2-metadata" data-compact>V.02</span>
            <SfxToggle />
          </div>
        </header>

        <Surface className="dex-screen">
          <DisplayNavigationContext.Provider value={{ query, setQuery, projectReturnPath }}>
            <aside className="dex-sidebar">
              <div className="dex2-identity dex-trainer-file">
                <PokeBallEmblem />
                <div><p className="dex2-card-heading">Trainer File</p><p className="dex2-metadata">ID / 001</p></div>
              </div>
              {project ? <ProjectNavigator activeSlug={project.slug} /> : <PrimaryNav current={current} />}
              <small className="dex2-metadata dex-personal-edition" data-compact>PERSONAL EDITION</small>
            </aside>
            <main id="main-content" ref={display} tabIndex={-1} className="dex-display">{children}</main>
          </DisplayNavigationContext.Provider>
        </Surface>

        <footer className="dex-hardware-footer">
          <Status state="ready">System ready</Status>
          <div className="dex-footer-hints">
            <KeyHint keys="↑ ↓">Sidebar</KeyHint>
            <KeyHint keys="Enter">Select</KeyHint>
            {project && <KeyHint keys="Esc">Return</KeyHint>}
          </div>
          <span className="dex2-metadata" data-compact>{item?.label ?? "Pokédex"}</span>
        </footer>
        <MobileDock current={current} label={item?.label ?? "Pokédex"} onMenuNavigate={() => {
          focusDisplay.current = true;
        }} />
      </div>
    </div>
  );
}
