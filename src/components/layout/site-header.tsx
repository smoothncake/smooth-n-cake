"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { Menu, X } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { Wordmark } from "@/components/shared/wordmark";
import { BrandBadge } from "@/components/shared/brand-badge";
import { OrderLink } from "@/components/shared/order-link";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 60);
    setHidden(y > 600 && y > prev && !open);
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <motion.header
      animate={{ y: hidden ? "-110%" : "0%" }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-500",
        scrolled
          ? "bg-ink/95 border-cream/[0.06] border-b py-2.5 backdrop-blur-md"
          : "py-4",
      )}
    >
      <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 md:px-10 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-8">
        <a
          href="#top"
          aria-label="Smooth n' Cake — home"
          className={cn(
            "flex items-center gap-3 justify-self-start transition-colors duration-500",
            scrolled || open ? "text-cream" : "text-cocoa",
          )}
        >
          <BrandBadge
            size={scrolled ? 42 : 50}
            className="transition-[width,height] duration-500"
          />
          <Wordmark className="text-[26px] md:text-[30px]" />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {mainNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                "relative py-1 text-[15px] font-semibold transition-colors after:absolute after:-bottom-0.5 after:left-1/2 after:h-[2px] after:w-0 after:-translate-x-1/2 after:rounded-full after:transition-[width] after:duration-300 hover:after:w-full",
                scrolled
                  ? "text-latte after:bg-butterscotch hover:text-cream"
                  : "text-cocoa/75 after:bg-caramel hover:text-cocoa",
              )}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <OrderLink
          className={cn(
            "hidden min-h-11 items-center justify-self-end rounded-full px-5 text-[14px] font-bold transition-colors duration-300 lg:inline-flex",
            scrolled
              ? "bg-butterscotch text-ink hover:bg-butterscotch-soft"
              : "bg-cocoa text-cream hover:bg-caramel-deep",
          )}
        >
          Order a cake
        </OrderLink>

        <button
          type="button"
          className={cn(
            "-mr-2 grid size-11 place-items-center transition-colors lg:hidden",
            scrolled || open ? "text-cream" : "text-cocoa",
          )}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="bg-ink fixed inset-0 -z-10 flex flex-col justify-center px-8 lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-5">
              {[...mainNav, { label: "Order a cake", href: "#order" }].map(
                (item, i) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.15 + i * 0.06,
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="font-display text-cream hover:text-butterscotch text-[2.5rem] leading-tight transition-colors"
                  >
                    {item.label}
                  </motion.a>
                ),
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
