"use client";

import type { ReactNode } from "react";
import { buildWhatsAppUrl, type EnquiryDetails } from "@/lib/whatsapp";
import { openChat } from "@/lib/chat-events";

interface Props {
  details?: EnquiryDetails;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
}

/**
 * Opens WhatsApp prefilled with the cake details when a number is configured;
 * otherwise opens the on-page chat assistant, which takes the order.
 */
export function OrderLink({
  details = {},
  className,
  children,
  ...rest
}: Props) {
  const url = buildWhatsAppUrl(details);
  return (
    <a
      href={url ?? "#order"}
      {...(url ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={(e) => {
        if (url) return;
        e.preventDefault();
        openChat();
      }}
      className={className}
      aria-label={rest["aria-label"]}
    >
      {children}
    </a>
  );
}
