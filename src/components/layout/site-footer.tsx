"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { mainNav } from "@/data/navigation";
import { siteConfig } from "@/config/site";
import { BrandBadge } from "@/components/shared/brand-badge";
import { Wordmark } from "@/components/shared/wordmark";

export function SiteFooter() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [120, 0]);
  const { email, address, instagram } = siteConfig.contact;
  const hasContact = Boolean(email || address || instagram);

  return (
    <footer ref={ref} className="bg-espresso text-ivory overflow-hidden">
      <div className="mx-auto max-w-[1320px] px-5 pt-24 pb-10 md:px-10 md:pt-32">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-6">
            <BrandBadge size={96} />
            <p className="font-display mt-8 max-w-[18ch] text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.05] font-light tracking-[-0.02em]">
              Made at home, for your table.
            </p>
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <ul className="text-ivory/75 space-y-3 text-[15px]">
              {[...mainNav, { label: "Order a cake", href: "#enquire" }].map(
                (item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="hover:text-ivory transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </nav>
          {hasContact && (
            <address className="text-ivory/75 space-y-3 text-[15px] not-italic md:col-span-3">
              {email && (
                <a href={`mailto:${email}`} className="hover:text-ivory block">
                  {email}
                </a>
              )}
              {instagram && (
                <a
                  href={instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ivory block"
                >
                  Instagram
                </a>
              )}
              {address && <p>{address}</p>}
            </address>
          )}
        </div>

        <motion.div
          style={{ y }}
          aria-hidden
          className="text-champagne mt-20 select-none"
        >
          <Wordmark className="block text-center text-[clamp(4.5rem,17vw,15rem)]" />
        </motion.div>

        <div className="border-ivory/15 text-ivory/55 mt-10 flex flex-col justify-between gap-3 border-t pt-6 text-[13px] sm:flex-row">
          <p>© {siteConfig.name}</p>
          <p>Homemade cakes, made to order</p>
        </div>
      </div>
    </footer>
  );
}
