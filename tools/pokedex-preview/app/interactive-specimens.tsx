"use client";

import { ArrowRight, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { useState } from "react";
import { BAG_ITEMS } from "../../../src/lib/bag-items";
import { Button, IconButton, NavItem, PokeBallEmblem, SectionHeader, Status } from "../../../src/components/dex2/primitives";
import { SearchInput } from "../../../src/components/dex2/search-input";

export function ButtonSpecimens() {
  const [feedback, setFeedback] = useState("Activate a control to test feedback.");
  const [sound, setSound] = useState(false);

  return (
    <section id="buttons" className="dex2-preview-specimen" aria-labelledby="buttons-heading">
      <SectionHeader title="Buttons" id="buttons-heading" description="Try hover, press and Tab focus on each variant." />
      <div className="dex2-preview-button-row">
        <Button onClick={() => setFeedback("Primary action selected.")} trailingIcon={<ArrowRight />}>Select entry</Button>
        <Button variant="secondary" onClick={() => setFeedback("Secondary action selected.")}>View summary</Button>
        <Button variant="quiet" onClick={() => setFeedback("Quiet action selected.")}>Show notes</Button>
        <IconButton aria-label="Demo sound" aria-pressed={sound} onClick={() => setSound(!sound)}>
          {sound ? <Volume2 /> : <VolumeX />}
        </IconButton>
      </div>
      <div className="dex2-preview-button-row">
        <Button disabled>Select entry</Button>
        <Button variant="secondary" disabled>View summary</Button>
        <Button variant="quiet" disabled>Show notes</Button>
        <IconButton aria-label="Disabled settings" disabled><VolumeX /></IconButton>
      </div>
      <p className="dex2-secondary" role="status">{feedback} Demo sound is {sound ? "on" : "off"}.</p>
    </section>
  );
}

export function NavigationSpecimens() {
  const [active, setActive] = useState("projects");

  return (
    <section id="navigation" className="dex2-preview-specimen" aria-labelledby="navigation-heading">
      <SectionHeader title="Navigation" id="navigation-heading" description="Select a row, then use Tab to compare focus and selection." />
      <div className="dex2-preview-trainer-file">
        <div className="dex2-identity">
          <PokeBallEmblem />
          <div>
            <p className="dex2-card-heading">Trainer File</p>
            <p className="dex2-metadata" data-compact>TRAINER ID PENDING</p>
          </div>
        </div>
        <nav className="dex2-preview-nav-items" aria-label="Navigation specimen">
          {BAG_ITEMS.map(({ id, label, icon: ItemIcon }, index) => (
            <NavItem
              key={id}
              number={String(index + 1).padStart(2, "0")}
              label={label}
              icon={<ItemIcon />}
              active={id === active}
              onClick={() => setActive(id)}
            />
          ))}
        </nav>
      </div>
    </section>
  );
}

export function SearchSpecimens() {
  const [query, setQuery] = useState("");
  const [filled, setFilled] = useState("ScrapeFlow");

  return (
    <section id="search" className="dex2-preview-specimen" aria-labelledby="search-heading">
      <SectionHeader title="Search fields" id="search-heading" />
      <SearchInput label="Search projects" name="query" placeholder="Project name or technology" value={query} onValueChange={setQuery} />
      <SearchInput label="Filled example" placeholder="Project name" value={filled} onValueChange={setFilled} />
      <SearchInput label="Disabled example" placeholder="Search unavailable" value="" onValueChange={setQuery} disabled />
    </section>
  );
}

export function MotionSpecimens() {
  const [replay, setReplay] = useState(0);

  return (
    <section id="motion" className="dex2-preview-specimen" aria-labelledby="motion-heading">
      <SectionHeader title="Motion" id="motion-heading" description="The entrance moves four pixels. With reduced motion, it appears immediately." />
      <Button variant="secondary" leadingIcon={<RotateCcw />} onClick={() => setReplay(replay + 1)}>Replay entrance</Button>
      <div key={replay} data-replay={replay > 0} className="dex2-preview-motion-result">
        <Status state="ready">Display ready</Status>
      </div>
      <p className="dex2-secondary dex2-preview-motion-preference">
        <span>System preference: standard motion.</span>
        <span>System preference: reduced motion.</span>
      </p>
    </section>
  );
}
