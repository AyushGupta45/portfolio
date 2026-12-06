"use client";

import { useEffect, useState } from "react";

const groups = [
  { name: "Hardware and indicators", tokens: ["red-shell", "red-hardware", "red-recess", "blue-lens", "amber-led", "green-led"] },
  { name: "Display and ink", tokens: ["display", "sidebar", "surface-secondary", "border", "text", "text-secondary"] },
  { name: "Interaction", tokens: ["text-muted", "action-primary", "action-primary-text", "action-primary-hover", "action-primary-pressed", "action-secondary", "action-secondary-border", "nav-active", "nav-hover", "hover", "pressed", "focus", "focus-on-hardware", "disabled-background", "disabled-foreground", "border-strong"] },
  { name: "Status", tokens: ["success", "warning", "error"] },
  { name: "Pokémon types", tokens: ["type-fire", "type-water", "type-grass", "type-electric", "type-psychic", "type-steel", "type-ground", "type-normal"] },
];

const pairings = [
  { label: "Body text on display", foreground: "text", background: "display", minimum: 4.5 },
  { label: "Metadata on sidebar", foreground: "text-muted", background: "sidebar", minimum: 4.5 },
  { label: "Primary action label", foreground: "action-primary-text", background: "action-primary", minimum: 4.5 },
  { label: "Focus on display", foreground: "focus", background: "display", minimum: 3 },
  { label: "Search boundary on display", foreground: "border-strong", background: "display", minimum: 3 },
];

function luminance(channels: number[]) {
  const [r, g, b] = channels.map((channel) => {
    const srgb = channel / 255;
    return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  });
  return r * 0.2126 + g * 0.7152 + b * 0.0722;
}

export function ColorSpecimens() {
  const [colors, setColors] = useState<Record<string, { hex: string; luminance: number }>>({});

  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    const scope = document.querySelector(".dex2");
    if (!context || !scope) return;
    const style = getComputedStyle(scope);
    const values = groups.flatMap(({ tokens }) => tokens).map((token) => {
      context.fillStyle = style.getPropertyValue(`--dex2-${token}`).trim();
      context.fillRect(0, 0, 1, 1);
      const channels = Array.from(context.getImageData(0, 0, 1, 1).data).slice(0, 3);
      return [token, {
        hex: "#" + channels.map((channel) => channel.toString(16).padStart(2, "0")).join("").toUpperCase(),
        luminance: luminance(channels),
      }] as const;
    });
    setColors(Object.fromEntries(values));
  }, []);

  return (
    <>
      {groups.map(({ name, tokens }) => (
        <div className="dex2-preview-color-group" key={name}>
          <h3 className="dex2-card-heading">{name}</h3>
          <ul className="dex2-preview-swatches">
            {tokens.map((token) => (
              <li key={token}>
                <span className="dex2-preview-swatch" style={{ backgroundColor: `var(--dex2-${token})` }} aria-hidden="true" />
                <span className="dex2-metadata" data-compact>{token}</span>
                <span className="dex2-metadata" data-compact>{colors[token]?.hex ?? "…"}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="dex2-preview-contrast">
        <h3 className="dex2-card-heading">Contrast samples</h3>
        <dl>
          {pairings.map(({ label, foreground, background, minimum }) => {
            const first = colors[foreground];
            const second = colors[background];
            const high = first && second ? Math.max(first.luminance, second.luminance) : null;
            const low = first && second ? Math.min(first.luminance, second.luminance) : null;
            const ratio = high !== null && low !== null ? (high + 0.05) / (low + 0.05) : null;
            return (
              <div key={label}>
                <dt>{label}</dt>
                <dd className="dex2-metadata">{ratio === null ? "…" : `${ratio.toFixed(2)}:1 · ${ratio >= minimum ? "Pass" : "Review"}`}</dd>
              </div>
            );
          })}
        </dl>
      </div>
    </>
  );
}
