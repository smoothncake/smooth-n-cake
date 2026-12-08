import { cn } from "@/lib/utils";

/** Typographic wordmark echoing the brush-script logo. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "font-script leading-none tracking-tight whitespace-nowrap",
        className,
      )}
    >
      Smooth n&rsquo; Cake
    </span>
  );
}
