"use client";

import { useEffect, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { ChevronRight, Menu, X } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { Wordmark } from "@/components/shared/wordmark";
import { BrandBadge } from "@/components/shared/brand-badge";
import { OrderLink } from "@/components/shared/order-link";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 60);
  });

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 py-3 transition-colors duration-200",
          scrolled || open
            ? "bg-ink/95 border-cream/[0.08] border-b backdrop-blur-md"
            : "bg-transparent",
        )}
      >
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 md:px-10 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-8">
          <a
            href="#top"
            onClick={() => setOpen(false)}
            aria-label="Smooth n' Cake — home"
            className={cn(
              "flex items-center gap-2.5 justify-self-start",
              scrolled || open ? "text-cream" : "text-ink",
            )}
          >
            <BrandBadge size={42} />
            <Wordmark className="text-[24px] md:text-[28px]" />
          </a>

          <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
            {mainNav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={cn(
                  "relative py-1 text-[15px] font-semibold after:absolute after:-bottom-0.5 after:left-1/2 after:h-[2px] after:w-0 after:-translate-x-1/2 after:rounded-full after:transition-[width] after:duration-200 hover:after:w-full",
                  scrolled
                    ? "text-latte after:bg-butterscotch hover:text-cream"
                    : "text-ink/85 after:bg-caramel hover:text-ink",
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <OrderLink
            className={cn(
              "hidden min-h-11 items-center justify-self-end rounded-full px-5 text-[14px] font-bold lg:inline-flex",
              scrolled
                ? "bg-butterscotch text-ink hover:bg-butterscotch-soft"
                : "bg-ink text-cream hover:bg-caramel-deep",
            )}
          >
            Order a cake
          </OrderLink>

          <button
            type="button"
            className={cn(
              "-mr-2 grid size-11 place-items-center rounded-full transition-colors lg:hidden",
              scrolled || open ? "text-cream" : "text-ink",
            )}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer rendered outside <header> so backdrop-blur never traps fixed positioning */}
      {open && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="bg-ink text-cream fixed inset-x-0 top-[66px] bottom-0 z-50 flex flex-col justify-between overflow-y-auto px-6 py-8 pb-24 lg:hidden"
        >
          <nav
            aria-label="Mobile"
            className="flex flex-col divide-y divide-white/10"
          >
            {mainNav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-sans text-cream hover:text-butterscotch flex min-h-14 items-center justify-between py-3.5 text-[1.25rem] font-semibold transition-colors"
              >
                <span>{item.label}</span>
                <ChevronRight className="text-butterscotch/80 size-5" />
              </a>
            ))}
          </nav>

          <div className="pt-6" onClick={() => setOpen(false)}>
            <OrderLink className="bg-butterscotch text-ink hover:bg-butterscotch-soft flex min-h-12 w-full items-center justify-center rounded-full text-[15px] font-bold shadow-md">
              Order a cake
            </OrderLink>
          </div>
        </div>
      )}
    </>
  );
}
