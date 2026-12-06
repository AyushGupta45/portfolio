# Component reference

Import [tokens.css](../../../src/components/dex2/tokens.css) and [primitives.css](../../../src/components/dex2/primitives.css) once and mount a .dex2 boundary. Use the existing Next font variables from the layout. The React entry points are [primitives.tsx](../../../src/components/dex2/primitives.tsx) and [search-input.tsx](../../../src/components/dex2/search-input.tsx). Primitives inherit the theme and have no portfolio context, key listener or audio side effect.

| Primitive | Props and states | Intended consumer |
|---|---|---|
| Typeface classes | .dex2-intro-name, .dex2-about-name, .dex2-page-heading, .dex2-section-heading, .dex2-project-title, .dex2-card-heading, .dex2-body, .dex2-navigation, .dex2-button, .dex2-secondary, .dex2-metadata, .dex2-brand. Metadata accepts data-compact and data-uppercase. | Real heading/paragraph elements, technical text and signature branding. |
| Button | primary (default), secondary or quiet. Native type, disabled, handlers and optional leading/trailing icon slots. Activates with Enter/Space. | Commands, controls and forms. |
| IconButton | Native button, required aria-label, an icon as children, optional aria-pressed and disabled. Label remains stable for a toggle. Treat tooltip text as supplementary. | Sound control, compact actions. |
| ActionLink | Required href, secondary/primary/quiet appearance and optional icon slots. Native link semantics and Enter activation. | Résumé, contact, project/source/demo or local destinations. |
| NavItem | number, label, optional icon and trailing indicator, active, href for a destination OR onClick for an in-place command. aria-current, red fill, heavier label and optional ChevronRight indicate selection. The focus ring stays independent. | Future sidebar and contextual navigation. |
| TypeLabel | Eight type colors, text children and .dex2-labels wrapping group. No interactive semantics. | Projects, Skills and simple category metadata. |
| SectionHeader | Heading string, optional eyebrow/description/action/id and h2 or h3 using as. Maintain the surrounding heading order. | Catalogue, panels and meaningful subsection anchors. |
| Surface / Divider | display, secondary or bordered div surfaces; Divider renders a native hr. Semantic wrappers remain the caller's responsibility. | Flat content hierarchy and separation. |
| Status | ready, soundOn, soundOff, warning or error. Label text plus a decorative icon; callers may add a live region where status actually changes. | Header, footer and communication feedback. |
| SearchInput | Client component. Visible label associated by useId, controlled value/onValueChange, placeholder, name and disabled. Clear is a native button when filled; it returns focus. Native editing keys. | Future Projectdex search. |
| KeyHint | keys with kbd and a label. Informational. | Footer and keyboard instructions. |
| Icon | 16px default, decorative wrapper with consistent 1.65px stroke. Use the surrounding control for accessible names. | Action icons, status and navigation. |
| PokeBallEmblem | Crisp 20px decorative SVG; visible Trainer File text supplies identity and label. | Future Trainer File sidebar. |
| Lens / Led | Decorative inline spans. Led tones amber/green. Label meaningful system state separately with Status. | Future hardware header. |

~~~tsx
<div className="dex2">
  <SectionHeader
    eyebrow="04 / PROJECTDEX"
    title="Projects"
    description="Explore registered projects and experiments."
    action={<ActionLink href="#catalogue">See entries</ActionLink>}
  />
  <Surface id="catalogue" tone="bordered">
    <h3 className="dex2-project-title">ScrapeFlow</h3>
    <div className="dex2-labels">
      <TypeLabel type="psychic">AI</TypeLabel>
      <TypeLabel type="fire">Automation</TypeLabel>
    </div>
    <Button disabled>Open entry</Button>
  </Surface>
</div>
~~~

~~~tsx
<NavItem number="04" label="Projects" href="#projects" active />
<IconButton aria-label="Sound effects" aria-pressed={soundEnabled} onClick={toggleSound}>
  <Volume2 />
</IconButton>
<SearchInput label="Search projects" value={query} onValueChange={setQuery} placeholder="Name or technology" />
<KeyHint keys="Esc">Back</KeyHint>
~~~

Use a native navigation destination only when the URL/history contract supports it. The specimen uses local buttons to illustrate selection without coupling to the portfolio. Keep outlines clear of overflows and leave light display padding around blue focus rings. For future controls on red hardware alias the local focus outline to focus-on-hardware. A CSS-only div boundary lets consumer components opt into the shared system progressively.
