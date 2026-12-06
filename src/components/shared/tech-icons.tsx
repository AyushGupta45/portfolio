import type { SimpleIcon } from "simple-icons";

/** Decorative Simple Icons mark paired with a visible technology label. */
export function TechIcon({
  icon,
  size = 14,
  className,
}: {
  icon: SimpleIcon;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
    >
      <path fill="currentColor" d={icon.path} />
    </svg>
  );
}
