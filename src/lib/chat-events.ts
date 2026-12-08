import type { EnquiryDetails } from "@/lib/whatsapp";

/** Cross-component channel: any button on the page can open the chat assistant. */
export const OPEN_CHAT_EVENT = "snc:open-chat";

export function openChat(details?: EnquiryDetails) {
  window.dispatchEvent(
    new CustomEvent<EnquiryDetails | undefined>(OPEN_CHAT_EVENT, {
      detail: details,
    }),
  );
}
