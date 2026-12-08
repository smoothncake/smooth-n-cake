"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { OrderLink } from "@/components/shared/order-link";
import { WhatsAppIcon } from "@/components/shared/social-icons";

/** Floating order button that appears after the hero. */
export function FloatingWhatsApp() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 700));

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 22 }}
          className="fixed right-5 bottom-5 z-40 md:right-8 md:bottom-8"
        >
          <OrderLink
            aria-label="Order on WhatsApp"
            className="group flex items-center gap-2 rounded-full bg-[#1f9d55] p-4 text-white shadow-[0_16px_34px_-12px_rgba(31,157,85,0.8)] transition-colors hover:bg-[#178246] md:py-3.5 md:pr-6 md:pl-4"
          >
            <WhatsAppIcon className="size-6" />
            <span className="hidden text-[15px] font-extrabold md:inline">
              Order now
            </span>
          </OrderLink>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
