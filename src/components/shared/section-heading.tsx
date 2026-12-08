import { cn } from "@/lib/utils";

interface Props {
  kicker?: string;
  title: string;
  intro?: string;
  align?: "center" | "left";
  id?: string;
  className?: string;
}

/** Script kicker, display title and a short intro, for dark backgrounds. */
export function SectionHeading({
  kicker,
  title,
  intro,
  align = "center",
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
        <p className="font-script text-butterscotch text-[28px] leading-none md:text-[34px]">
          {kicker}
        </p>
      )}
      <h2
        id={id}
        className="font-display text-cream mt-3 text-[clamp(2.1rem,4.2vw,3.5rem)] leading-[1.05]"
      >
        {title}
      </h2>
      {intro && (
        <p className="text-latte mt-4 text-[17px] leading-relaxed">{intro}</p>
      )}
    </div>
  );
}
