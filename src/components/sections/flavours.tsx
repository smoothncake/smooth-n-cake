"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Heart, Plus } from "lucide-react";
import { cakes } from "@/data/cakes";
import type { Cake } from "@/types/content";
import { SectionHeading } from "@/components/shared/section-heading";
import { OrderLink } from "@/components/shared/order-link";
import { WhatsAppIcon } from "@/components/shared/social-icons";
import { useFavourite } from "@/lib/favourites";
import { cn } from "@/lib/utils";

const SIGNATURE = new Set(["butterscotch", "blueberry"]);

function CakeCard({ cake, index }: { cake: Cake; index: number }) {
  const reduce = useReducedMotion();
  const [fav, toggleFav] = useFavourite(cake.slug);
  const featured = index === 0;

  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{
        duration: 0.6,
        delay: (index % 4) * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(
        "group relative flex flex-col rounded-[24px] p-3 pt-4 transition-[background-color,box-shadow,transform] duration-500 hover:-translate-y-1.5 sm:p-5 sm:pt-6",
        featured
          ? "bg-butterscotch shadow-[0_30px_60px_-28px_rgba(234,165,60,0.75)]"
          : "ring-cocoa/[0.07] hover:bg-butterscotch bg-white shadow-[0_24px_50px_-34px_rgba(42,26,16,0.4)] ring-1 hover:shadow-[0_30px_60px_-28px_rgba(234,165,60,0.75)] hover:ring-transparent",
      )}
    >
      <button
        type="button"
        onClick={toggleFav}
        aria-pressed={fav}
        aria-label={
          fav
            ? `Remove ${cake.name} from favourites`
            : `Save ${cake.name} to favourites`
        }
        className="text-cocoa absolute top-1.5 right-1.5 z-10 grid size-11 place-items-center rounded-full transition-transform duration-300 active:scale-90 sm:top-3 sm:right-3"
      >
        <Heart
          className={cn(
            "size-[18px] transition-[fill,color,transform] duration-300",
            fav && "fill-cherry text-cherry scale-110",
          )}
        />
      </button>

      <div className="relative mx-auto mt-2 aspect-square w-[78%] overflow-hidden rounded-full shadow-[0_22px_34px_-16px_rgba(42,26,16,0.55)] ring-4 ring-white/70">
        <Image
          src={cake.image.src}
          alt={cake.image.alt}
          fill
          sizes="(min-width: 1024px) 220px, (min-width: 768px) 25vw, 36vw"
          className="ease-silk object-cover transition-transform duration-[1.1s] group-hover:scale-[1.08]"
        />
      </div>
      {cake.image.placeholder && (
        <span className="bg-ink/65 text-cream/90 absolute top-3 left-3 rounded-full px-2 py-0.5 text-[10px] font-semibold backdrop-blur-sm sm:top-4 sm:left-4">
          Sample photo
        </span>
      )}

      <div className="mt-4 flex flex-1 flex-col sm:mt-6">
        <h3 className="font-display text-cocoa text-[1.35rem] leading-tight sm:text-[1.7rem]">
          {cake.name}
        </h3>
        <p className="text-cocoa-soft mt-1 line-clamp-2 hidden flex-1 text-[13.5px] leading-snug sm:block">
          {cake.description}
        </p>
        <div className="mt-3 flex items-center justify-between gap-2 sm:mt-4">
          <div>
            <p className="text-cocoa text-[14px] font-bold sm:text-[15px]">
              Ice cake
            </p>
            <p
              className={cn(
                "text-[11.5px] font-semibold sm:text-[12.5px]",
                featured ? "text-caramel-deep" : "text-caramel",
              )}
            >
              {SIGNATURE.has(cake.slug) ? "Signature" : "Made to order"}
            </p>
          </div>
          <OrderLink
            details={{ cakeName: `${cake.name} ice cake` }}
            aria-label={`Order ${cake.name} ice cake`}
            className={cn(
              "text-cocoa grid size-11 shrink-0 place-items-center rounded-full shadow-[0_10px_22px_-12px_rgba(42,26,16,0.6)] transition-[background-color,transform] duration-300 hover:scale-105 sm:size-12",
              featured ? "bg-white" : "bg-butterscotch group-hover:bg-white",
            )}
          >
            <Plus className="size-5" strokeWidth={2.5} />
          </OrderLink>
        </div>
      </div>
    </motion.article>
  );
}

export function Flavours() {
  return (
    <section
      id="flavours"
      aria-labelledby="flavours-title"
      className="scroll-mt-6 px-5 pt-20 pb-6 md:px-10 md:pt-28"
    >
      <div className="relative">
        <div className="mx-auto max-w-[1240px]">
          <div className="flex flex-col items-center gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              id="flavours-title"
              title="Signature ice cakes"
              intro="Soft, creamy ice cakes in the flavours everyone asks for, made fresh to order."
              align="left"
              className="text-center md:text-left"
            />
            <OrderLink className="text-cocoa hover:text-caramel inline-flex min-h-11 items-center gap-2 text-[14px] font-bold tracking-[0.12em] uppercase transition-colors">
              <WhatsAppIcon className="size-4" />
              Order on WhatsApp
            </OrderLink>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {cakes.map((cake, i) => (
              <CakeCard key={cake.slug} cake={cake} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
