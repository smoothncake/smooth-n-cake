"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { img } from "@/data/images";
import { useSiteContent } from "@/lib/cms/store";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

export function Story() {
  const { story } = useSiteContent();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const cardY = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [0, 0] : [50, -50],
  );
  const cardRotate = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [0, 0] : [-3, 2],
  );

  return (
    <section
      ref={ref}
      id="story"
      aria-labelledby="story-title"
      className="overflow-x-clip px-5 py-12 md:px-10 md:py-16"
    >
      <div className="mx-auto grid max-w-[1320px] items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <motion.div
          style={{ y: cardY, rotate: cardRotate }}
          className="relative mx-auto w-full max-w-[540px]"
        >
          <div className="rounded-[32px] bg-white p-2.5 shadow-[0_50px_90px_-44px_rgba(42,26,16,0.55)] md:rounded-[40px] md:p-3">
            <div className="relative aspect-square overflow-hidden rounded-[24px] md:rounded-[30px]">
              <Image
                src={story.imageSrc || img.mural.src}
                alt={img.mural.alt}
                fill
                sizes="(min-width: 1024px) 520px, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        </motion.div>

        <ScrollReveal x={36} y={0} className="text-center">
          <h2
            id="story-title"
            className="font-creamy text-cocoa mx-auto max-w-[34rem] text-[clamp(2.15rem,4.2vw,3.5rem)] leading-[1.22] font-normal not-italic"
          >
            {story.title}
          </h2>
          <p className="text-cocoa-soft mx-auto mt-5 max-w-[32rem] text-[17px] leading-relaxed">
            {story.body}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
