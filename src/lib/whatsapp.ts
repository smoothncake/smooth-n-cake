import { whatsappConfig } from "@/config/whatsapp";

export interface EnquiryDetails {
  cakeName?: string;
  occasion?: string;
  date?: string;
  servings?: string;
  notes?: string;
}

/** Builds the enquiry text sent to WhatsApp. */
export function buildEnquiryMessage(details: EnquiryDetails = {}): string {
  const lines: string[] = [whatsappConfig.defaultMessage];
  if (details.cakeName) lines.push(`Cake: ${details.cakeName}`);
  if (details.occasion) lines.push(`Occasion: ${details.occasion}`);
  if (details.date) lines.push(`Date needed: ${details.date}`);
  if (details.servings) lines.push(`Servings: ${details.servings}`);
  if (details.notes) lines.push(`Notes: ${details.notes}`);
  return lines.join("\n");
}

/** Returns a wa.me link, or null when no number is configured. */
export function buildWhatsAppUrl(details: EnquiryDetails = {}): string | null {
  const number = whatsappConfig.number.replace(/\D/g, "");
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(buildEnquiryMessage(details))}`;
}

/** Human-readable WhatsApp number, e.g. "+91 80983 34222"; null when unset. */
export function formatWhatsAppNumber(
  number: string = whatsappConfig.number,
): string | null {
  const digits = number.replace(/\D/g, "");
  if (!digits) return null;
  if (digits.startsWith("91") && digits.length === 12) {
    return `+91 ${digits.slice(2, 7)} ${digits.slice(7)}`;
  }
  return `+${digits}`;
}
