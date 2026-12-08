import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export const InstagramIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
);
export const FacebookIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M14.5 8H17V4.5h-2.5A4 4 0 0 0 10.5 8.5V11H8v3.5h2.5V21H14v-6.5h2.6L17 11h-3V8.9c0-.5.4-.9.5-.9Z" />
  </svg>
);
export const YoutubeIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
    <path d="m10.5 9.5 4 2.5-4 2.5Z" fill="currentColor" />
  </svg>
);
export const WhatsAppIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M3.5 20.5 5 16.3A8.5 8.5 0 1 1 8 19.2Z" />
    <path d="M9 8.6c.2-.4.6-.5.9-.4l.8 1.7c.1.3 0 .5-.2.7l-.4.4c.5 1.1 1.3 1.9 2.4 2.4l.4-.4c.2-.2.5-.3.7-.2l1.7.8c.2.3 0 .7-.4.9-.9.6-2.1.5-3.5-.4a8 8 0 0 1-2.6-2.6c-.9-1.4-1-2.6-.4-3.5Z" />
  </svg>
);
