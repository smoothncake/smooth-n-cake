import type { EnquiryDetails } from "@/lib/whatsapp";

/** Cross-component channel: cards and slides prefill the order form. */
export const PREFILL_EVENT = "snc:prefill-enquiry";

export function prefillEnquiry(details: Partial<EnquiryDetails>) {
  window.dispatchEvent(
    new CustomEvent<Partial<EnquiryDetails>>(PREFILL_EVENT, {
      detail: details,
    }),
  );
}
