import { OrderLink } from "@/components/shared/order-link";
import { ghostCta, primaryCta } from "@/components/shared/buttons";
import { WhatsAppIcon } from "@/components/shared/social-icons";

const choices = [
  "Your flavour",
  "Size and tiers",
  "Theme and colours",
  "Toppers",
  "Message on the cake",
];

/** Dark banner inviting custom orders, no chatbot needed. */
export function CustomCta() {
  return (
    <section aria-labelledby="custom-cta-title" className="px-3 py-6 md:px-5">
      <div className="bg-ink relative mx-auto grid max-w-[1440px] items-center gap-10 overflow-hidden rounded-[36px] px-6 py-16 md:rounded-[52px] md:px-12 md:py-20 lg:grid-cols-[1.3fr_1fr] lg:gap-16 lg:px-20">
        <div className="text-center lg:text-left">
          <h2
            id="custom-cta-title"
            className="font-display text-[clamp(2.6rem,6vw,5rem)] leading-[1.02]"
          >
            <span className="text-cream block">Custom cake for</span>
            <span className="text-butterscotch block">
              your special moments
            </span>
          </h2>
          <p className="text-latte mx-auto mt-5 max-w-[30rem] text-[18px] leading-relaxed lg:mx-0">
            Tell us your idea, we&rsquo;ll bake your dream cake!
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <OrderLink
              details={{ cakeName: "Customised cake" }}
              className={primaryCta}
            >
              <WhatsAppIcon className="size-5" />
              Order custom cake
            </OrderLink>
            <a href="#order" className={ghostCta}>
              Use the order form
            </a>
          </div>
        </div>

        <div className="bg-espresso rounded-[28px] p-6 md:p-8">
          <p className="text-cream text-[17px] font-semibold">
            Everything is up to you:
          </p>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {choices.map((c) => (
              <li
                key={c}
                className="border-butterscotch/40 text-butterscotch-soft rounded-full border px-4 py-2 text-[14px] font-semibold"
              >
                {c}
              </li>
            ))}
          </ul>
          <p className="text-latte mt-6 text-[15px] leading-relaxed">
            Send a photo, a sketch or just a few words. We&rsquo;ll reply on
            WhatsApp to plan the details with you.
          </p>
        </div>
      </div>
    </section>
  );
}
