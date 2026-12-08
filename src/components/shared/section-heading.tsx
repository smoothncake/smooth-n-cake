import { cn } from "@/lib/utils";

interface Props {
  kicker?: string;
  title: string;
  intro?: string;
  align?: "center" | "left";
  tone?: "dark" | "light";
  id?: string;
  className?: string;
}

/** Script kicker + serif title + short intro — the reference catalogue heading style. */
export function SectionHeading({
  kicker,
  title,
  intro,
  align = "center",
  tone = "dark",
  id,
  className,
}: Props) {
  return (
    <div
      className={cn(
        align === "center" ? "mx-auto text-center" : "",
        "max-w-2xl",
        className,
      )}
    >
      {kicker && (
        <p
          className={cn(
            "font-script text-[28px] leading-none md:text-[34px]",
            tone === "dark" ? "text-caramel" : "text-butterscotch",
          )}
        >
          {kicker}
        </p>
      )}
      <h2
        id={id}
        className={cn(
          "font-display mt-2 text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.05]",
          tone === "dark" ? "text-cocoa" : "text-cream",
        )}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={cn(
            "mt-4 text-[17px] leading-relaxed",
            tone === "dark" ? "text-cocoa-soft" : "text-cream/75",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
