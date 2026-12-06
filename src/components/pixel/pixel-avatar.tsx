import Image from "next/image";
import { profile } from "@/data/profile";
import { withBasePath } from "@/lib/base-path";

export function PixelAvatar({ className, priority = false }: { className?: string; priority?: boolean }) {
  return (
    <Image
      src={withBasePath("/me.webp")}
      alt={`Pixel portrait of ${profile.name}`}
      width={500}
      height={500}
      unoptimized
      priority={priority}
      className={className}
    />
  );
}
