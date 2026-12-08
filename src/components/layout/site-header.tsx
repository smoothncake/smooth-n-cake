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
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "ease-silk fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,padding] duration-500",
        scrolled
          ? "border-rose/70 bg-ivory/95 border-b py-3 backdrop-blur-[2px]"
          : "border-b border-transparent py-5",
      )}
    >
      <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 md:px-10">
        <a
          href="#top"
          className="text-espresso"
          aria-label="Smooth n' Cake — home"
        >
          <Wordmark className="text-[30px] md:text-[34px]" />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {mainNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-espresso/80 hover:text-espresso after:bg-champagne after:ease-silk relative text-[15px] transition-colors after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:transition-transform after:duration-500 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#enquire"
            className="border-espresso/80 text-espresso hover:bg-espresso hover:text-ivory rounded-full border px-5 py-2 text-[14px] font-medium transition-colors duration-300"
          >
            Order a cake
          </a>
        </nav>

        <button
          type="button"
          className="text-espresso -mr-2 grid size-11 place-items-center md:hidden"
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
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="bg-ivory fixed inset-0 top-0 -z-10 flex flex-col justify-center px-8 md:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-6">
              {[...mainNav, { label: "Order a cake", href: "#enquire" }].map(
                (item, i) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.15 + i * 0.06,
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="font-display text-espresso text-4xl"
                  >
                    {item.label}
                  </motion.a>
                ),
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
