/** Shared CTA class names (links/buttons styled as buttons). */
const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 text-[15px] font-bold tracking-wide transition-[background-color,color,transform,box-shadow] duration-300 ease-silk active:scale-[0.97]";

export const caramelCta = `${base} bg-caramel text-cream shadow-[0_12px_28px_-12px_rgba(166,90,18,0.65)] hover:bg-caramel-deep hover:-translate-y-0.5`;
export const creamCta = `${base} bg-cream text-caramel hover:bg-white hover:-translate-y-0.5 shadow-[0_12px_28px_-14px_rgba(42,22,15,0.6)]`;
export const outlineLightCta = `${base} border-2 border-cream/70 text-cream hover:bg-cream hover:text-caramel`;
export const outlineCaramelCta = `${base} border-2 border-caramel text-caramel hover:bg-caramel hover:text-cream`;
