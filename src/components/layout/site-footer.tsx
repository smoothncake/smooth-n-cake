"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { mainNav } from "@/data/navigation";
import { useSiteContent } from "@/lib/cms/store";
import { BrandBadge } from "@/components/shared/brand-badge";
import { Wordmark } from "@/components/shared/wordmark";
import {
  InstagramIcon,
  WhatsAppIcon,
} from "@/components/shared/social-icons";
import { buildWhatsAppUrl, formatWhatsAppNumber } from "@/lib/whatsapp";

const exploreLinks = [
  ...mainNav,
  { label: "Our promise", href: "#promise" },
  { label: "How to order", href: "#order" },
];

const cakeLinks = [
  { label: "Classic Ice Cakes", href: "#flavours" },
  { label: "Chocolate Flavours", href: "#flavours" },
  { label: "Special Cakes", href: "#flavours" },
  { label: "Customised Cakes", href: "#custom" },
];

/** Dark multi-column footer with brand, links, contact details and Instagram. */
export function SiteFooter() {
  const { contact } = useSiteContent();
  const { address, phone, email, instagram, tagline, whatsappNumber: rawWa } =
    contact;
  const waDigits = rawWa.replace(/\D/g, "");
  const whatsapp = waDigits
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent("Hi Smooth n' Cake! I'd like to order a cake.")}`
    : buildWhatsAppUrl();
  const whatsappNumber = formatWhatsAppNumber(rawWa) ?? formatWhatsAppNumber();

  return (
    <footer className="bg-ink text-cream border-cream/10 border-t">
      <div className="mx-auto max-w-[1320px] px-5 pt-14 pb-24 sm:pb-12 md:px-10 lg:pr-32">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1.25fr]">
          {/* Brand column */}
          <div>
            <a
              href="#top"
              className="inline-flex items-center gap-3"
              aria-label={`${siteConfig.name}, back to top`}
            >
              <BrandBadge size={48} />
              <Wordmark className="text-cream text-[30px]" />
            </a>
            <p className="text-latte mt-3 max-w-[18rem] text-[14px] leading-relaxed">
              {tagline}
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              {instagram && (
                <a
                  href={instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Smooth n' Cake on Instagram"
                  className="bg-roast text-cream hover:bg-butterscotch hover:text-ink ring-cream/10 grid size-11 place-items-center rounded-full ring-1 transition-colors"
                >
                  <InstagramIcon className="size-5" />
                </a>
              )}
              {whatsapp && (
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Smooth n' Cake on WhatsApp"
                  className="bg-roast text-cream ring-cream/10 grid size-11 place-items-center rounded-full ring-1 transition-colors hover:bg-[#1f9d55] hover:text-white"
                >
                  <WhatsAppIcon className="size-5" />
                </a>
              )}
            </div>
            <p className="text-latte/75 mt-5 text-[13px]">
              © {siteConfig.name}. All rights reserved.
            </p>
          </div>

          {/* Column 1: Know Us */}
          <nav aria-label="Explore">
            <h2 className="text-butterscotch text-[13px] font-bold tracking-wider uppercase">
              Know Us
            </h2>
            <ul className="mt-4 space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-latte hover:text-cream inline-block py-0.5 text-[14.5px] font-medium transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 2: Our Cakes */}
          <nav aria-label="Our cakes">
            <h2 className="text-butterscotch text-[13px] font-bold tracking-wider uppercase">
              Our Cakes
            </h2>
            <ul className="mt-4 space-y-2.5">
              {cakeLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-latte hover:text-cream inline-block py-0.5 text-[14.5px] font-medium transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: Contact & Address */}
          <div>
            <h2 className="text-butterscotch text-[13px] font-bold tracking-wider uppercase">
              Contact Us
            </h2>
            <address className="mt-4 not-italic">
              <ul className="space-y-3 text-[14.5px]">
                <li className="flex items-start gap-2.5">
                  <MapPin className="text-butterscotch mt-0.5 size-4 shrink-0" />
                  <span className="text-latte">
                    {address || (
                      <span className="text-latte/60 italic">
                        Address to be added
                      </span>
                    )}
                  </span>
                </li>
                {(whatsappNumber || phone) && (
                  <li className="flex items-center gap-2.5">
                    <Phone className="text-butterscotch size-4 shrink-0" />
                    {whatsapp && whatsappNumber ? (
                      <a
                        href={whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cream hover:text-butterscotch font-semibold transition-colors"
                      >
                        {whatsappNumber}
                      </a>
                    ) : (
                      <a
                        href={`tel:${phone.replace(/\s/g, "")}`}
                        className="text-cream hover:text-butterscotch font-semibold transition-colors"
                      >
                        {phone}
                      </a>
                    )}
                  </li>
                )}
                {instagram && (
                  <li className="flex items-center gap-2.5">
                    <InstagramIcon className="text-butterscotch size-4 shrink-0" />
                    <a
                      href={instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cream hover:text-butterscotch font-semibold transition-colors"
                    >
                      @smoothnkarthik
                    </a>
                  </li>
                )}
                {email && (
                  <li className="flex items-center gap-2.5">
                    <Mail className="text-butterscotch size-4 shrink-0" />
                    <a
                      href={`mailto:${email}`}
                      className="text-latte hover:text-butterscotch transition-colors"
                    >
                      {email}
                    </a>
                  </li>
                )}
              </ul>
            </address>
          </div>
        </div>
      </div>
    </footer>
  );
}
