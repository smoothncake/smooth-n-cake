import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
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
import type { ComponentType, ReactNode } from "react";

const links = [...mainNav, { label: "How to order", href: "#order" }];

function Contact({
  icon: Icon,
  children,
}: {
  icon: ComponentType<{ className?: string }>;
  children: ReactNode;
}) {
  return (
    <li className="flex items-center gap-2">
      <Icon className="text-butterscotch size-4 shrink-0" />
      {children}
    </li>
  );
}

function Pending({ label }: { label: string }) {
  return <span className="text-cream/45 italic">{label} to be added</span>;
}

/** Slim full-width footer: brand, links and socials, then contact and copyright. */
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
    <footer className="bg-roast text-cream mt-6 rounded-t-[28px] md:rounded-t-[40px]">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        {/* Top row */}
        <div className="flex flex-col items-center gap-5 py-8 text-center lg:flex-row lg:justify-between lg:text-left">
          <a
            href="#top"
            className="flex items-center gap-3"
            aria-label={`${siteConfig.name}, back to top`}
          >
            <BrandBadge size={44} />
            <Wordmark className="text-cream text-[28px]" />
          </a>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-1">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-cream/75 hover:text-butterscotch inline-flex min-h-11 items-center text-[15px] font-medium transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="-mx-2 flex" aria-label="Social media">
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="text-cream hover:text-butterscotch grid size-11 place-items-center transition-colors"
                  >
                    <Icon className="size-5" />
                  </a>
                ) : (
                  <span
                    aria-label={`${label} (coming soon)`}
                    title={`${label} link to be added`}
                    className="text-cream/35 grid size-11 place-items-center"
                  >
                    <Icon className="size-5" />
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom row */}
        <div className="border-cream/10 text-cream/70 flex flex-col items-center gap-4 border-t pt-5 pb-24 text-[13.5px] sm:pb-6 lg:flex-row lg:justify-between lg:pr-48">
          <address className="not-italic">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              <Contact icon={MapPin}>
                {address ? <span>{address}</span> : <Pending label="Address" />}
              </Contact>
              <Contact icon={Phone}>
                {phone ? (
                  <a
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="hover:text-butterscotch"
                  >
                    {phone}
                  </a>
                ) : (
                  <Pending label="Phone" />
                )}
              </Contact>
              <Contact icon={Mail}>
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
              </Contact>
              {whatsapp && whatsappNumber && (
                <Contact icon={WhatsAppIcon}>
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cream hover:text-butterscotch"
                  >
                    {whatsappNumber}
                  </a>
                </Contact>
              )}
            </ul>
          </address>
          <p className="text-cream/55">
            © {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
