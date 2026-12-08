"use client";

import { useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { occasions } from "@/data/occasions";
import { selectOccasion } from "@/lib/enquiry-events";
import { cn } from "@/lib/utils";

const tones = [
  "bg-blush text-espresso",
  "bg-espresso text-ivory",
  "bg-rose text-espresso",
  "bg-[#efe3cf] text-espresso",
  "bg-blush text-espresso",
];

export function Occasions() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      const pinned = window.matchMedia("(min-width: 768px)").matches && !reduce;
      setDistance(
        pinned ? Math.max(0, track.scrollWidth - window.innerWidth) : 0,
      );
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [reduce]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  return (
    <section
      ref={sectionRef}
      id="occasions"
      aria-labelledby="occasions-title"
      className="bg-ivory relative"
      style={{ height: distance ? `calc(100vh + ${distance}px)` : undefined }}
    >
      <div
        className={cn(
          "overflow-hidden",
          distance &&
            "sticky top-0 flex h-screen flex-col justify-center pt-16",
        )}
      >
        <div className="mx-auto flex w-full max-w-[1320px] items-end justify-between gap-8 px-5 pb-10 md:px-10 md:pb-14">
          <h2
            id="occasions-title"
            className="font-display text-espresso max-w-[14ch] text-[clamp(2.3rem,4.6vw,4rem)] leading-[1.02] font-light tracking-[-0.02em]"
          >
            A cake for every chapter
          </h2>
          <p className="text-cocoa hidden max-w-[22rem] text-[16px] leading-relaxed md:block">
            Pick the moment and we&rsquo;ll start the conversation from there.
          </p>
        </div>

        <motion.div
          ref={trackRef}
          style={{ x }}
          className={cn(
            "flex gap-5 px-5 pb-6 md:gap-7 md:px-[max(2.5rem,calc((100vw-1320px)/2+2.5rem))]",
            !distance &&
              "snap-x snap-mandatory scroll-px-5 [scrollbar-width:none] overflow-x-auto",
          )}
        >
          {occasions.map((o, i) => (
            <article
              key={o.slug}
              className={cn(
                "group relative flex h-[440px] w-[78vw] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[2px] p-7 sm:w-[46vw] md:h-[min(62vh,520px)] md:w-[clamp(300px,27vw,400px)] md:p-9",
                tones[i % tones.length],
              )}
            >
              <span
                aria-hidden
                className="font-script ease-silk pointer-events-none absolute -top-10 -right-4 text-[15rem] leading-none opacity-[0.13] transition-transform duration-[1.2s] group-hover:-translate-y-3 group-hover:rotate-[-4deg]"
              >
                {o.name.charAt(0)}
              </span>
              <h3 className="font-display relative text-[clamp(2rem,2.6vw,2.6rem)] leading-[1.05] font-light tracking-[-0.015em]">
                {o.name}
              </h3>
              <div className="relative">
                <p className="max-w-[28ch] text-[15px] leading-relaxed opacity-85">
                  {o.description}
                </p>
                <a
                  href="#enquire"
                  onClick={() => selectOccasion(o.name)}
                  className="mt-6 inline-flex min-h-11 items-center border-b border-current/40 pb-1 text-[14px] font-medium transition-[border-color] duration-300 hover:border-current"
                >
                  Plan this cake
                </a>
              </div>
            </article>
          ))}
          <div aria-hidden className="w-1 shrink-0 md:w-4" />
        </motion.div>
      </div>
    </section>
  );
}
