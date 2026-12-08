"use client";

import type { ReactNode } from "react";
import type { EnquiryDetails } from "@/lib/whatsapp";
import { openChat } from "@/lib/chat-events";

interface Props {
  details?: EnquiryDetails;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
}

/**
 * Opens the on-page cake assistant pre-seeded with the selected cake or
 * occasion so it can collect quantity, date and customisation before drafting
 * the WhatsApp message.
 */
export function OrderLink({
  details = {},
  className,
  children,
  ...rest
}: Props) {
  return (
    <button
      type="button"
      onClick={() => openChat(details)}
      className={className}
      aria-label={rest["aria-label"]}
    >
      {children}
    </button>
  );
}
