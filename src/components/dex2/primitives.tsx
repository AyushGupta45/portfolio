import { AlertTriangle, Check, ChevronRight, CircleAlert, Volume2, VolumeX } from "lucide-react";
import Link from "next/link";
import type { ComponentPropsWithoutRef, ComponentPropsWithRef, ReactNode } from "react";

type Icons = { leadingIcon?: ReactNode; trailingIcon?: ReactNode };
type ButtonVariant = "primary" | "secondary" | "quiet";

export function Icon({ children }: { children: ReactNode }) {
  return <span className="dex2-icon" aria-hidden="true">{children}</span>;
}

function ControlContent({ leadingIcon, trailingIcon, children }: Icons & { children: ReactNode }) {
  return (
    <>
      {leadingIcon && <Icon>{leadingIcon}</Icon>}
      <span>{children}</span>
      {trailingIcon && <Icon>{trailingIcon}</Icon>}
    </>
  );
}

type ButtonProps = ComponentPropsWithRef<"button"> & Icons & { variant?: ButtonVariant };

export function Button({
  variant = "primary", type = "button", leadingIcon, trailingIcon, className, children, ...props
}: ButtonProps) {
  return (
    <button {...props} type={type} className={`dex2-control dex2-button ${className ?? ""}`} data-variant={variant}>
      <ControlContent leadingIcon={leadingIcon} trailingIcon={trailingIcon}>{children}</ControlContent>
    </button>
  );
}

type IconButtonProps = ComponentPropsWithoutRef<"button"> & { "aria-label": string; children: ReactNode };

export function IconButton({ type = "button", className, children, ...props }: IconButtonProps) {
  return (
    <button {...props} type={type} className={`dex2-control dex2-button ${className ?? ""}`} data-variant="icon">
      <Icon>{children}</Icon>
    </button>
  );
}

type ActionLinkProps = ComponentPropsWithoutRef<"a"> & Icons & {
  href: string;
  variant?: ButtonVariant;
  clientNavigation?: boolean;
  scroll?: boolean;
};

export function ActionLink({
  variant = "secondary", leadingIcon, trailingIcon, className, children, clientNavigation, scroll, ...props
}: ActionLinkProps) {
  const controlClass = `dex2-control dex2-button ${className ?? ""}`;
  const content = <ControlContent leadingIcon={leadingIcon} trailingIcon={trailingIcon}>{children}</ControlContent>;

  if (clientNavigation) {
    return <Link {...props} scroll={scroll} className={controlClass} data-variant={variant}>{content}</Link>;
  }

  return (
    <a {...props} className={controlClass} data-variant={variant}>{content}</a>
  );
}

type NavItemProps = {
  number: string;
  label: string;
  icon?: ReactNode;
  active?: boolean;
  showActiveIndicator?: boolean;
} & (
  { href: string; onClick?: never; scroll?: boolean; prefetch?: boolean; replace?: boolean; onNavigate?: () => void } |
  { href?: never; onClick: () => void; scroll?: never; prefetch?: never; replace?: never; onNavigate?: never }
);

export function NavItem({ number, label, icon, active, showActiveIndicator = true, href, onClick, scroll, prefetch, replace, onNavigate }: NavItemProps) {
  const className = "dex2-nav-item dex2-navigation";
  const content = (
    <>
      <span className="dex2-metadata" aria-hidden="true">{number}</span>
      {icon && <Icon>{icon}</Icon>}
      <span className="dex2-nav-label">{label}</span>
      {active && showActiveIndicator && <Icon><ChevronRight /></Icon>}
    </>
  );

  if (href !== undefined) {
    return <Link href={href} scroll={scroll} prefetch={prefetch} replace={replace} onNavigate={onNavigate} className={className} aria-current={active ? "page" : undefined}>{content}</Link>;
  }

  return <button type="button" onClick={onClick} className={className} aria-current={active || undefined}>{content}</button>;
}

export function SectionHeader({
  eyebrow, title, description, action, as: Heading = "h2", id,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  as?: "h1" | "h2" | "h3";
  id?: string;
}) {
  return (
    <header className="dex2-section-header">
      <div>
        {eyebrow && <p className="dex2-metadata" data-uppercase>{eyebrow}</p>}
        <Heading id={id} className={Heading === "h1" ? "dex2-page-heading" : "dex2-section-heading"}>{title}</Heading>
        {description && <p className="dex2-body">{description}</p>}
      </div>
      {action}
    </header>
  );
}

export function Surface({
  tone = "display", className, children, ...props
}: ComponentPropsWithoutRef<"div"> & { tone?: "display" | "secondary" | "bordered" }) {
  return <div {...props} className={`dex2-surface ${className ?? ""}`} data-surface={tone}>{children}</div>;
}

export function Divider() {
  return <hr className="dex2-divider" />;
}

export type PokemonType = "fire" | "water" | "grass" | "electric" | "psychic" | "steel" | "ground" | "normal";

export function TypeLabel({ type, children }: { type: PokemonType; children: ReactNode }) {
  return <span className="dex2-type-label" data-type={type}>{children}</span>;
}

const STATUS_ICONS = { ready: Check, soundOn: Volume2, soundOff: VolumeX, warning: AlertTriangle, error: CircleAlert };

export function Status({ state, children }: { state: keyof typeof STATUS_ICONS; children: ReactNode }) {
  const StatusIcon = STATUS_ICONS[state];
  return (
    <span className="dex2-status dex2-secondary" data-status={state}>
      <Icon><StatusIcon /></Icon>
      <span>{children}</span>
    </span>
  );
}

export function KeyHint({ keys, children }: { keys: ReactNode; children: ReactNode }) {
  return <span className="dex2-key-hint"><kbd>{keys}</kbd><span>{children}</span></span>;
}

export function PokeBallEmblem() {
  return (
    <svg className="dex2-emblem" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="var(--dex2-ivory-display)" />
      <path d="M2 12a10 10 0 0 1 20 0Z" fill="var(--dex2-red-shell)" />
      <circle cx="12" cy="12" r="10" stroke="var(--dex2-ink)" strokeWidth="1.5" />
      <path d="M2 12h20" stroke="var(--dex2-ink)" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="3" fill="var(--dex2-ivory-display)" stroke="var(--dex2-ink)" strokeWidth="1.5" />
    </svg>
  );
}

export function Lens() {
  return <span className="dex2-lens" aria-hidden="true" />;
}

export function Led({ tone }: { tone: "amber" | "green" }) {
  return <span className="dex2-led" data-tone={tone} aria-hidden="true" />;
}
