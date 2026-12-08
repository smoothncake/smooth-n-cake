import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { img } from "@/data/images";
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
    <footer className="bg-toffee text-cream relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-full h-40 md:h-56"
        style={{
          background:
            "linear-gradient(180deg, rgba(91,47,16,0) 0%, rgba(166,90,18,0.28) 45%, var(--color-toffee) 100%)",
        }}
      />

      <div className="mx-auto max-w-[1320px] px-5 pt-16 md:px-10 md:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.2fr_auto_1.1fr_auto_1fr] lg:gap-0">
          {/* Brand */}
          <div className="flex flex-col items-center text-center lg:pr-12">
            <BrandBadge size={92} className="ring-gold/40 ring-2" />
            <Wordmark className="text-gold mt-4 text-[44px]" />
            <p className="text-gold/70 mt-1 text-[12px] font-bold tracking-[0.3em]">
              — HOME MADE CAKES —
            </p>
            <p className="text-cream/70 mt-5 max-w-[19rem] text-[14px] leading-relaxed">
              {siteConfig.tagline}
            </p>
            <ul className="mt-6 flex gap-3" aria-label="Social media">
              {socials.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="border-gold/50 text-gold hover:bg-gold hover:text-toffee grid size-11 place-items-center rounded-full border transition-colors"
                    >
                      <Icon className="size-[18px]" />
                    </a>
                  ) : (
                    <span
                      aria-label={`${label} (coming soon)`}
                      title={`${label} link to be added`}
                      className="border-gold/25 text-gold/45 grid size-11 place-items-center rounded-full border"
                    >
                      <Icon className="size-[18px]" />
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <span aria-hidden className="bg-gold/20 hidden w-px lg:block" />

          {/* Contact */}
          <div className="lg:px-12">
            <h2 className="text-gold text-[13px] font-extrabold tracking-[0.22em]">
              CONTACT US
            </h2>
            <address className="mt-6 space-y-5 text-[15px] leading-relaxed not-italic">
              <p className="flex gap-4">
                <MapPin
                  className="text-gold mt-0.5 size-5 shrink-0"
                  strokeWidth={1.5}
                />
                {address ? (
                  <span className="text-cream/85">{address}</span>
                ) : (
                  <Pending label="Address" />
                )}
              </p>
              <p className="flex gap-4">
                <Phone
                  className="text-gold mt-0.5 size-5 shrink-0"
                  strokeWidth={1.5}
                />
                {phone ? (
                  <a
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="text-cream/85 hover:text-gold"
                  >
                    {phone}
                  </a>
                ) : (
                  <Pending label="Phone number" />
                )}
              </p>
              {whatsapp && whatsappNumber && (
                <p className="flex gap-4">
                  <WhatsAppIcon className="text-gold mt-0.5 size-5 shrink-0" />
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cream/85 hover:text-gold"
                  >
                    {whatsappNumber}
                    <span className="text-cream/50"> (WhatsApp)</span>
                  </a>
                </p>
              )}
              <p className="flex gap-4">
                <Mail
                  className="text-gold mt-0.5 size-5 shrink-0"
                  strokeWidth={1.5}
                />
                {email ? (
                  <a
                    href={`mailto:${email}`}
                    className="text-cream/85 hover:text-gold"
                  >
                    {email}
                  </a>
                ) : (
                  <Pending label="Email" />
                )}
              </p>
            </address>
            <p className="font-script text-butterscotch mt-8 text-[26px]">
              Freshly baked every day!
            </p>
          </div>

          <span aria-hidden className="bg-gold/20 hidden w-px lg:block" />

          {/* Mural */}
          <div className="md:col-span-2 lg:col-span-1 lg:pl-12">
            <div className="border-gold/40 relative mx-auto aspect-[4/3] max-w-[340px] overflow-hidden rounded-t-[160px] rounded-b-[20px] border p-2">
              <div className="relative size-full overflow-hidden rounded-t-[152px] rounded-b-[14px]">
                <Image
                  src={img.mural.src}
                  alt={img.mural.alt}
                  fill
                  sizes="340px"
                  className="object-cover object-[50%_35%] opacity-90 sepia-[0.25]"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="border-gold/20 text-cream/55 mt-14 flex flex-col items-center justify-between gap-3 border-t py-7 text-[13px] sm:flex-row">
          <p>© {siteConfig.name}. All rights reserved.</p>
          <p>Handbaked with love</p>
        </div>
      </div>
    </footer>
  );
}
