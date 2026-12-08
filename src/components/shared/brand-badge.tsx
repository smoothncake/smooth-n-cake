import Image from "next/image";
import { cn } from "@/lib/utils";

/** The real round logo, masked to its circle so the black canvas never shows. */
export function BrandBadge({
  className,
  size = 160,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <span
      className={cn(
        "relative block shrink-0 overflow-hidden rounded-full",
        className,
      )}
      style={{ width: size, height: size }}
    >
      <Image
        src="/images/brand/smooth-n-cake-badge.png"
        alt="Smooth n' Cake — Home Made"
        width={2048}
        height={2048}
        sizes={`${size}px`}
        className="absolute inset-0 h-full w-full scale-[1.22] object-cover"
      />
    </span>
  );
}
