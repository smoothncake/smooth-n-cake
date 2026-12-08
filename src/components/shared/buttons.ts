/** Shared CTA class names (links/buttons styled as buttons). */
const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 text-[15px] font-bold tracking-wide transition-[background-color,color,transform,box-shadow] duration-300 ease-silk active:scale-[0.97]";

/** Main action on dark backgrounds: butterscotch with ink text. */
export const primaryCta = `${base} bg-butterscotch text-ink shadow-[0_14px_34px_-14px_rgba(234,165,60,0.7)] hover:bg-butterscotch-soft hover:-translate-y-0.5`;
/** Secondary action on dark backgrounds. */
export const ghostCta = `${base} border border-cream/25 text-cream hover:bg-cream hover:text-ink`;
/** Main action on the light caramel hero: cocoa with cream text (14:1). */
export const heroCta = `${base} bg-cocoa text-cream shadow-[0_14px_34px_-14px_rgba(42,26,16,0.6)] hover:bg-caramel-deep hover:-translate-y-0.5`;
/** Main action on light cards. */
export const caramelCta = `${base} bg-caramel text-white hover:bg-caramel-deep hover:-translate-y-0.5`;
