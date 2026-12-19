import { cn } from "@/lib/utils";

interface Props {
  title: string;
  intro?: string;
  align?: "center" | "left";
  /** "light" for the sugar page (default), "dark" inside ink panels. */
  tone?: "light" | "dark";
  id?: string;
  className?: string;
}

/** Script display title and a short intro. */
export function SectionHeading({
  title,
  intro,
  align = "center",
  tone = "light",
  id,
  className,
}: Props) {
  return (
    <div
      className={cn(
        align === "center" ? "mx-auto text-center" : "",
        "max-w-3xl",
        className,
      )}
    >
      <h2
        id={id}
        className={cn(
          "font-creamy text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.22] font-normal not-italic",
          tone === "dark" ? "text-cream" : "text-cocoa",
        )}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={cn(
            "mt-4 text-[17px] leading-relaxed",
            tone === "dark" ? "text-latte" : "text-cocoa-soft",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
