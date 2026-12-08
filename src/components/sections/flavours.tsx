"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { Heart } from "lucide-react";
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
      className="group bg-cream ease-silk flex flex-col rounded-[22px] p-1.5 shadow-[0_30px_60px_-28px_rgba(0,0,0,0.85)] transition-transform duration-500 hover:-translate-y-1.5 sm:rounded-[26px] sm:p-2"
    >
      <div className="bg-oat relative aspect-square overflow-hidden rounded-[17px] sm:rounded-[20px]">
        <Image
          src={cake.image.src}
          alt={cake.image.alt}
          fill
          sizes="(min-width: 1024px) 300px, (min-width: 768px) 32vw, 48vw"
          className="ease-silk object-cover transition-transform duration-[1.1s] group-hover:scale-[1.06]"
        />
        {SIGNATURE.has(cake.slug) && (
          <span className="bg-caramel absolute top-2.5 left-2.5 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-[0.08em] text-white uppercase sm:top-3 sm:left-3 sm:text-[11px]">
            Signature
          </span>
        )}
        <button
          type="button"
          onClick={toggleFav}
          aria-pressed={fav}
          aria-label={
            fav
              ? `Remove ${cake.name} from favourites`
              : `Save ${cake.name} to favourites`
          }
          className="text-caramel absolute top-2 right-2 grid size-11 place-items-center rounded-full bg-white/95 shadow-sm transition-transform duration-300 active:scale-90 sm:top-2.5 sm:right-2.5"
        >
          <Heart
            className={cn(
              "size-[18px] transition-[fill,transform] duration-300",
              fav && "fill-caramel scale-110",
            )}
          />
        </button>
        {cake.image.placeholder && (
          <span className="bg-ink/65 text-cream/90 absolute bottom-2.5 left-2.5 rounded-full px-2 py-0.5 text-[10px] font-semibold backdrop-blur-sm">
            Sample photo
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-2 pt-3 pb-2 sm:px-3 sm:pt-4 sm:pb-3">
        <h3 className="font-display text-cocoa text-[1.05rem] leading-tight sm:text-[1.3rem]">
          {cake.name}
        </h3>
        <p className="text-cocoa-soft mt-1 line-clamp-2 hidden flex-1 text-[13.5px] leading-snug sm:block">
          {cake.description}
        </p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <div>
            <p className="text-cocoa text-[14px] font-bold sm:text-[15px]">
              Ice cake
            </p>
            <p className="text-cocoa-soft text-[11.5px] sm:text-[12.5px]">
              Made to order
            </p>
          </div>
          <OrderLink
            details={{ cakeName: `${cake.name} ice cake` }}
            aria-label={`Order ${cake.name} ice cake on WhatsApp`}
            className="bg-caramel hover:bg-caramel-deep grid size-11 shrink-0 place-items-center rounded-full text-white shadow-[0_10px_22px_-10px_rgba(166,90,18,0.9)] transition-[background-color,transform] duration-300 group-hover:scale-105 sm:size-12"
          >
            <WhatsAppIcon className="size-5" />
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
      className="bg-ink scroll-mt-6 px-3 pt-14 pb-6 md:px-5 md:pt-20"
    >
      <div className="bg-espresso mx-auto max-w-[1440px] rounded-[36px] px-4 py-16 sm:px-6 md:rounded-[52px] md:px-10 md:py-24">
        <div className="mx-auto max-w-[1240px]">
          <div className="flex flex-col items-center gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              id="flavours-title"
              kicker="Our speciality"
              title="Signature ice cakes"
              intro="Soft, creamy ice cakes in the flavours everyone asks for, made fresh to order."
              align="left"
              className="text-center md:text-left"
            />
            <OrderLink className="text-cream hover:text-butterscotch inline-flex min-h-11 items-center gap-2 text-[14px] font-bold tracking-[0.12em] uppercase transition-colors">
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
