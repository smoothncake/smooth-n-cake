"use client";

import { MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useSiteContent } from "@/lib/cms/store";
import { BrandBadge } from "@/components/shared/brand-badge";
import { Wordmark } from "@/components/shared/wordmark";
import { buildWhatsAppUrl, formatWhatsAppNumber } from "@/lib/whatsapp";

/** Compact dark 3-column footer that stays short and readable on mobile. */
export function SiteFooter() {
  const { contact } = useSiteContent();
  const { address, phone, email, instagram, whatsappNumber: rawWa } = contact;
  const waDigits = rawWa.replace(/\D/g, "");
  const whatsapp = waDigits
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent("Hi Smooth n' Cake! I'd like to order a cake.")}`
    : buildWhatsAppUrl();
  const whatsappNumber =
    formatWhatsAppNumber(rawWa) ?? formatWhatsAppNumber();

  return (
    <footer className="bg-ink text-cream border-cream/10 border-t">
      <div className="mx-auto max-w-[1180px] px-5 pt-10 pb-8 md:px-10">
        {/* Centered brand header */}
        <div className="flex flex-col items-center text-center">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5"
            aria-label={`${siteConfig.name}, back to top`}
          >
            <BrandBadge size={42} />
            <Wordmark className="text-cream text-[26px]" />
          </a>
          <p className="text-latte/80 mt-2 text-[11px] font-semibold tracking-[0.18em] uppercase">
            Fresh Cream Cakes · Custom Designs · Fresh Daily
          </p>
        </div>

        {/* Always 3 compact columns (stays short on mobile) */}
        <div className="mt-8 grid grid-cols-3 gap-4 text-[13px] sm:gap-8 sm:text-[14px]">
          <nav aria-label="Explore">
            <h2 className="text-butterscotch text-[11.5px] font-bold tracking-wider uppercase">
              Explore
            </h2>
            <ul className="mt-3 space-y-2">
              <li>
                <a href="#flavours" className="text-latte hover:text-cream">
                  Menu
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-latte hover:text-cream">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#custom" className="text-latte hover:text-cream">
                  Custom cakes
                </a>
              </li>
              <li>
                <a href="#story" className="text-latte hover:text-cream">
                  Our story
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Order">
            <h2 className="text-butterscotch text-[11.5px] font-bold tracking-wider uppercase">
              Order
            </h2>
            <ul className="mt-3 space-y-2">
              <li>
                <a href="#order" className="text-latte hover:text-cream">
                  How to order
                </a>
              </li>
              {whatsapp && (
                <li>
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-latte hover:text-cream"
                  >
                    WhatsApp
                  </a>
                </li>
              )}
              {instagram && (
                <li>
                  <a
                    href={instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-latte hover:text-cream"
                  >
                    Instagram
                  </a>
                </li>
              )}
            </ul>
          </nav>

          <div>
            <h2 className="text-butterscotch text-[11.5px] font-bold tracking-wider uppercase">
              Contact
            </h2>
            <address className="mt-3 space-y-2 not-italic">
              {(whatsappNumber || phone) && (
                <p>
                  {whatsapp && whatsappNumber ? (
                    <a
                      href={whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cream hover:text-butterscotch font-medium"
                    >
                      {whatsappNumber}
                    </a>
                  ) : (
                    <a
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="text-cream hover:text-butterscotch font-medium"
                    >
                      {phone}
                    </a>
                  )}
                </p>
              )}
              <p className="text-latte/85 break-words">
                <a
                  href={siteConfig.contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-butterscotch inline-flex items-start gap-1.5 transition-colors"
                >
                  <MapPin className="text-butterscotch mt-0.5 size-3.5 shrink-0" />
                  <span>{address || siteConfig.contact.address}</span>
                </a>
              </p>
              {email && (
                <p className="break-all">
                  <a
                    href={`mailto:${email}`}
                    className="text-latte hover:text-cream"
                  >
                    {email}
                  </a>
                </p>
              )}
            </address>
          </div>
        </div>
      </div>

      {/* Bottom copyright strip */}
      <div className="bg-espresso border-cream/10 border-t px-5 pt-4 pb-24 text-center sm:pb-5">
        <p className="text-latte/75 text-[12.5px]">
          © {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
