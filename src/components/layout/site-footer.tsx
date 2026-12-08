import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cakes } from "@/data/cakes";
import { mainNav } from "@/data/navigation";
import { BrandBadge } from "@/components/shared/brand-badge";
import { Wordmark } from "@/components/shared/wordmark";
import {
  FacebookIcon,
  InstagramIcon,
  WhatsAppIcon,
  YoutubeIcon,
} from "@/components/shared/social-icons";
import { buildWhatsAppUrl, formatWhatsAppNumber } from "@/lib/whatsapp";

function Pending({ label }: { label: string }) {
  return <span className="text-cream/45 italic">{label} to be added</span>;
}

const quickLinks = [...mainNav, { label: "How to order", href: "#order" }];

const headingClass = "text-cream text-[16px] font-bold";
const linkClass =
  "text-cream/70 hover:text-butterscotch inline-flex min-h-8 items-center text-[15px] transition-colors";

/** Sprig of leaves drawn in outline, bottom-right decoration. */
function Sprig({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      aria-hidden
      className={className}
    >
      <path d="M22 118C40 88 62 58 104 14" />
      <path d="M48 80c-14-4-22-16-22-30 14 2 24 14 22 30Z" />
      <path d="M48 80c4-14 16-22 30-22-2 14-14 24-30 22Z" />
      <path d="M68 54c-12-6-18-18-16-32 13 4 20 18 16 32Z" />
      <path d="M68 54c6-12 18-18 32-16-4 13-18 20-32 16Z" />
      <path d="M86 32c-6-10-6-20 0-28 7 7 8 18 0 28Z" />
      <path d="M86 32c8-6 18-8 28-4-6 7-17 10-28 4Z" />
    </svg>
  );
}

export function SiteFooter() {
  const { address, phone, email } = siteConfig.contact;
  const whatsapp = buildWhatsAppUrl();
  const whatsappNumber = formatWhatsAppNumber();
  const socials = [
    {
      label: "Instagram",
      href: siteConfig.social.instagram,
      icon: InstagramIcon,
    },
    { label: "Facebook", href: siteConfig.social.facebook, icon: FacebookIcon },
    { label: "YouTube", href: siteConfig.social.youtube, icon: YoutubeIcon },
    { label: "WhatsApp", href: whatsapp ?? "", icon: WhatsAppIcon },
  ];

  return (
    <footer className="text-cream px-3 pt-6 pb-3 md:px-5 md:pb-5">
      <div className="bg-roast relative mx-auto max-w-[1440px] overflow-hidden rounded-[28px] px-6 pt-14 md:rounded-[40px] md:px-12 lg:px-16">
        <Sprig className="text-butterscotch/70 pointer-events-none absolute -right-3 -bottom-4 size-28 md:size-36" />

        <div className="relative grid grid-cols-2 gap-x-6 gap-y-12 md:gap-x-10 lg:grid-cols-[1.35fr_0.8fr_0.8fr_1.4fr]">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <a
              href="#top"
              className="inline-flex items-center gap-3"
              aria-label={`${siteConfig.name}, back to top`}
            >
              <BrandBadge size={56} />
              <Wordmark className="text-cream text-[34px]" />
            </a>
            <p className="text-cream/70 mt-4 max-w-[19rem] text-[15px] leading-relaxed">
              {siteConfig.tagline}
            </p>
            <ul className="mt-6 flex gap-1" aria-label="Social media">
              {socials.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="text-cream hover:text-butterscotch grid size-11 place-items-center rounded-full transition-colors"
                    >
                      <Icon className="size-[22px]" />
                    </a>
                  ) : (
                    <span
                      aria-label={`${label} (coming soon)`}
                      title={`${label} link to be added`}
                      className="text-cream/35 grid size-11 place-items-center"
                    >
                      <Icon className="size-[22px]" />
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <nav aria-labelledby="footer-links">
            <h2 id="footer-links" className={headingClass}>
              Quick links
            </h2>
            <ul className="mt-4 space-y-1">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className={linkClass}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Flavours */}
          <div>
            <h2 className={headingClass}>Flavours</h2>
            <ul className="mt-4 space-y-1">
              {cakes.slice(0, 6).map((c) => (
                <li key={c.slug}>
                  <a href="#flavours" className={linkClass}>
                    {c.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 lg:col-span-1">
            <h2 className={headingClass}>Contact us</h2>
            <address className="text-cream/70 mt-4 space-y-3 text-[15px] leading-relaxed not-italic">
              <p className="flex gap-3">
                <MapPin
                  className="text-butterscotch mt-0.5 size-5 shrink-0"
                  strokeWidth={1.6}
                />
                {address ? <span>{address}</span> : <Pending label="Address" />}
              </p>
              <p className="flex gap-3">
                <Phone
                  className="text-butterscotch mt-0.5 size-5 shrink-0"
                  strokeWidth={1.6}
                />
                {phone ? (
                  <a
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="hover:text-butterscotch"
                  >
                    {phone}
                  </a>
                ) : (
                  <Pending label="Phone number" />
                )}
              </p>
              <p className="flex gap-3">
                <Mail
                  className="text-butterscotch mt-0.5 size-5 shrink-0"
                  strokeWidth={1.6}
                />
                {email ? (
                  <a
                    href={`mailto:${email}`}
                    className="hover:text-butterscotch"
                  >
                    {email}
                  </a>
                ) : (
                  <Pending label="Email" />
                )}
              </p>
            </address>
            {whatsapp && whatsappNumber && (
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group border-butterscotch/70 hover:border-butterscotch mt-6 flex max-w-[360px] items-center justify-between gap-3 rounded-full border py-1.5 pr-1.5 pl-5 transition-colors"
              >
                <span className="text-[15px]">
                  <span className="text-cream/60">WhatsApp </span>
                  {whatsappNumber}
                </span>
                <span className="bg-butterscotch text-ink grid size-10 shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="size-[18px]" />
                </span>
              </a>
            )}
          </div>
        </div>

        <div className="border-cream/15 text-cream/60 relative mt-12 flex flex-col items-center justify-between gap-3 border-t pt-6 pb-24 text-[13px] sm:flex-row sm:pr-28 sm:pb-6">
          <p>© {siteConfig.name}. All rights reserved.</p>
          <a
            href="#top"
            className="hover:text-butterscotch min-h-8 content-center"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
