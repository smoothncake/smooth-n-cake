"use client";

import type { ReactNode } from "react";
import { buildWhatsAppUrl, type EnquiryDetails } from "@/lib/whatsapp";
import { prefillEnquiry } from "@/lib/enquiry-events";

interface Props {
  details?: EnquiryDetails;
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
}

/**
 * Opens WhatsApp prefilled with the cake details when a number is configured;
 * otherwise scrolls to the on-page order form and prefills it.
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
      onClick={() => !url && prefillEnquiry(details)}
      className={className}
      aria-label={rest["aria-label"]}
    >
      {children}
    </a>
  );
}
