/**
 * WhatsApp enquiry configuration. The number comes from
 * NEXT_PUBLIC_WHATSAPP_NUMBER (international format, digits only, e.g. 9715XXXXXXXX).
 */
export const whatsappConfig = {
  number: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  defaultMessage: "Hello Smooth n' Cake! I'd like to enquire about a cake.",
} as const;
