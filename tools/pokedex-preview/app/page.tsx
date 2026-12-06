import Image from "next/image";
import { ArrowDown, ArrowRight, FileText, GraduationCap, Layers3 } from "lucide-react";
import screenshot from "../../../public/projects/scrapeflow.png";
import { education } from "../../../src/data/education";
import { experience } from "../../../src/data/experience";
import { profile } from "../../../src/data/profile";
import { projects } from "../../../src/data/projects";
import { skills } from "../../../src/data/skills";
import {
  ActionLink, Divider, Icon, KeyHint, Led, Lens, PokeBallEmblem, SectionHeader, Status, Surface, TypeLabel,
  type PokemonType,
} from "../../../src/components/dex2/primitives";
import { ColorSpecimens } from "./color-specimens";
import { ButtonSpecimens, MotionSpecimens, NavigationSpecimens, SearchSpecimens } from "./interactive-specimens";

const typeLabels: { type: PokemonType; label: string }[] = [
  { type: "fire", label: "Automation" }, { type: "water", label: "Frontend" },
  { type: "grass", label: "Data" }, { type: "electric", label: "Infrastructure" },
  { type: "psychic", label: "AI" }, { type: "steel", label: "Backend" },
  { type: "ground", label: "Systems" }, { type: "normal", label: "Web development" },
];

export default function DesignSystemPreview() {
  const project = projects.find(({ slug }) => slug === "scrapeflow");
  if (!project) throw new Error("The ScrapeFlow specimen needs its portfolio record.");

  const role = experience[0];
  const degree = education[0];
  const category = skills.find((group) => group.category === "Frontend");

  return (
    <main className="dex2-preview" id="top">
      <header className="dex2-preview-top">
        <a href="#top" className="dex2-preview-wordmark"><PokeBallEmblem /><span className="dex2-brand">Pokédex 2.0</span></a>
        <nav className="dex2-preview-index" aria-label="Design-system contents">
          <a href="#typography">Typography</a>
          <a href="#color">Colors</a>
          <a href="#buttons">Controls</a>
          <a href="#compositions">Compositions</a>
        </nav>
      </header>

      <section id="identity" className="dex2-preview-hero" aria-labelledby="page-title">
        <div className="dex2-preview-introduction">
          <h1 id="page-title" className="dex2-intro-name">Design system</h1>
          <p>Matte hardware, warm ivory and a blue lens. The interface, typography and controls for Pokédex 2.0.</p>
          <ActionLink href="#typography" variant="quiet" trailingIcon={<ArrowDown />}>Explore the specimens</ActionLink>
        </div>
        <figure className="dex2-preview-hardware">
          <div className="dex2-preview-hardware-face">
            <Lens />
            <div className="dex2-preview-hardware-detail">
              <span className="dex2-preview-leds"><Led tone="amber" /><Led tone="green" /></span>
              <span className="dex2-brand">Pokédex</span>
            </div>
          </div>
          <figcaption className="dex2-metadata">BLUE LENS / AMBER LED / GREEN LED</figcaption>
        </figure>
      </section>

      <section id="typography" className="dex2-preview-section" aria-labelledby="type-heading">
        <SectionHeader title="Typography" id="type-heading" description="Geist for reading and controls, Geist Mono for records, and Press Start 2P for the device signature." />
        <div className="dex2-preview-type-grid">
          <div>
            <div className="dex2-preview-type-row"><p className="dex2-metadata">Intro name</p><p className="dex2-intro-name">{profile.name}</p></div>
            <div className="dex2-preview-type-row"><p className="dex2-metadata">About name</p><p className="dex2-about-name">Trainer Profile</p></div>
            <div className="dex2-preview-type-row"><p className="dex2-metadata">Page heading</p><p className="dex2-page-heading">Professional Journey</p></div>
            <div className="dex2-preview-type-row"><p className="dex2-metadata">Section heading</p><p className="dex2-section-heading">Technical Abilities</p></div>
          </div>
          <div>
            <div className="dex2-preview-type-row"><p className="dex2-metadata">Project title</p><p className="dex2-project-title">{project.name}</p></div>
            <div className="dex2-preview-type-row"><p className="dex2-metadata">Card heading</p><p className="dex2-card-heading">{degree.school}</p></div>
            <div className="dex2-preview-type-row"><p className="dex2-metadata">Body</p><p className="dex2-body">Browse the Projectdex to explore registered work, including a visual workflow platform for web scraping and data processing.</p></div>
            <div className="dex2-preview-type-row"><p className="dex2-metadata">Navigation / button</p><div className="dex2-preview-inline"><span className="dex2-navigation">Projectdex</span><span className="dex2-button">Open entry</span></div></div>
            <div className="dex2-preview-type-row"><p className="dex2-metadata">Secondary / metadata / branding</p><div className="dex2-preview-stack"><span className="dex2-secondary">{project.period}</span><span className="dex2-metadata" data-uppercase>Entry #001 / Registered</span><span className="dex2-brand">Pokédex 2.0</span></div></div>
          </div>
        </div>
      </section>

      <section id="color" className="dex2-preview-section" aria-labelledby="color-heading">
        <SectionHeader title="Color system" id="color-heading" description="Red belongs to hardware and selection. Ivory carries content. Blue distinguishes focus from selection." />
        <ColorSpecimens />
      </section>

      <div className="dex2-preview-pair dex2-preview-section">
        <section id="spacing" className="dex2-preview-specimen" aria-labelledby="spacing-heading">
          <SectionHeader title="Spacing and layout" id="spacing-heading" />
          <ul className="dex2-preview-spacing">
            {[4, 8, 12, 16, 24, 32, 40, 48, 64].map((step) => (
              <li key={step}><span className="dex2-metadata">{step}px</span><span style={{ inlineSize: `var(--dex2-space-${step})` }} /></li>
            ))}
          </ul>
          <div className="dex2-preview-inset-specimens">
            <div className="dex2-preview-padding" data-size="desktop"><span className="dex2-metadata">Desktop · 24–32px</span></div>
            <div className="dex2-preview-padding" data-size="mobile"><span className="dex2-metadata">Handheld · 16px</span></div>
          </div>
          <div className="dex2-preview-gap-demo">
            <span><Icon><Layers3 /></Icon> 8px icon gap</span>
            <span>16–24px between cards</span>
            <span>32px section separation</span>
          </div>
        </section>

        <section id="surfaces" className="dex2-preview-specimen" aria-labelledby="surfaces-heading">
          <SectionHeader title="Surfaces and radii" id="surfaces-heading" />
          <div className="dex2-preview-materials">
            <div className="dex2-preview-material-hardware">
              <span className="dex2-card-heading">Outer hardware</span>
              <span className="dex2-preview-material-inner">Inner hardware</span>
            </div>
            <div className="dex2-preview-material-recess"><span className="dex2-card-heading">Display recess</span></div>
            <Surface tone="bordered">Main display · 1px subtle border</Surface>
            <Surface tone="secondary">Secondary surface</Surface>
            <Divider />
          </div>
          <ul className="dex2-preview-radii">
            {(["shell", "hardware", "display", "card", "button", "label", "round"] as const).map((radius) => (
              <li key={radius}><span style={{ borderRadius: `var(--dex2-radius-${radius})` }} /><span className="dex2-metadata" data-compact>{radius}</span></li>
            ))}
          </ul>
        </section>
      </div>

      <div className="dex2-preview-pair dex2-preview-section">
        <ButtonSpecimens />
        <NavigationSpecimens />
      </div>

      <div className="dex2-preview-pair dex2-preview-section">
        <section id="labels" className="dex2-preview-specimen" aria-labelledby="labels-heading">
          <SectionHeader title="Type labels" id="labels-heading" />
          <div className="dex2-labels">
            {typeLabels.map(({ type, label }) => <TypeLabel key={type} type={type}>{label}</TypeLabel>)}
          </div>
          <Divider />
          <SectionHeader title="Status and keyboard hints" id="status-heading" />
          <div className="dex2-labels">
            <Status state="ready">System ready</Status>
            <Status state="soundOn">Sound on</Status>
            <Status state="soundOff">Sound off</Status>
            <Status state="warning">Connection slow</Status>
            <Status state="error">Entry unavailable</Status>
          </div>
          <div className="dex2-labels">
            <KeyHint keys="Enter">Select</KeyHint>
            <KeyHint keys="Esc">Back</KeyHint>
            <KeyHint keys="Arrow keys">Navigate</KeyHint>
          </div>
        </section>
        <SearchSpecimens />
      </div>

      <section id="compositions" className="dex2-preview-section" aria-labelledby="composition-heading">
        <SectionHeader title="Compositions" id="composition-heading" description="Portfolio content at the scale of a heading, card or milestone." />
        <div className="dex2-preview-compositions">
          <Surface tone="secondary" className="dex2-preview-profile">
            <div className="dex2-identity"><PokeBallEmblem /><span className="dex2-metadata" data-uppercase>Trainer Profile</span></div>
            <h3 className="dex2-about-name">{profile.name}</h3>
            <p className="dex2-body">{profile.role}</p>
            <div className="dex2-preview-button-row">
              <ActionLink href="#experience-specimen" leadingIcon={<FileText />}>Profile summary</ActionLink>
              <ActionLink href={`mailto:${profile.email}`} variant="quiet">Contact</ActionLink>
            </div>
          </Surface>
          <Surface tone="bordered" className="dex2-preview-project">
            <Image src={screenshot} alt="ScrapeFlow workflow editor showing a connected series of nodes" sizes="(max-width: 767px) 90vw, 40vw" />
            <p className="dex2-metadata" data-uppercase>Entry #001 / Projectdex</p>
            <h3 className="dex2-project-title">{project.name}</h3>
            <p className="dex2-body">{project.lead}</p>
            <div className="dex2-labels"><TypeLabel type="psychic">AI</TypeLabel><TypeLabel type="fire">Automation</TypeLabel></div>
          </Surface>
          <div className="dex2-preview-records">
            <article id="experience-specimen">
              <p className="dex2-metadata" data-uppercase>{role.period}</p>
              <h3 className="dex2-card-heading">{role.role}</h3>
              <p className="dex2-secondary">{role.company}</p>
            </article>
            <article>
              <p className="dex2-metadata" data-uppercase>{degree.period}</p>
              <h3 className="dex2-card-heading"><Icon><GraduationCap /></Icon>{degree.degree}</h3>
              <p className="dex2-secondary">{degree.school} · {degree.grade}</p>
            </article>
            <article>
              <h3 className="dex2-card-heading">Frontend</h3>
              <div className="dex2-labels">
                {category?.skills.slice(0, 4).map((item) => <TypeLabel key={item} type="water">{item}</TypeLabel>)}
              </div>
            </article>
          </div>
        </div>
      </section>

      <div className="dex2-preview-section"><MotionSpecimens /></div>
      <footer className="dex2-preview-footer">
        <span className="dex2-metadata">PHASE 01 / LOCAL PREVIEW</span>
        <ActionLink href="#top" variant="quiet" trailingIcon={<ArrowRight />}>Back to top</ActionLink>
      </footer>
    </main>
  );
}
