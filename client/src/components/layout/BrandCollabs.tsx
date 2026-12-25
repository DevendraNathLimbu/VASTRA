
import {
  BadgeCheck,
  ShieldCheck,
  Truck,
  CreditCard,
  Diamond,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const partners = [
  "MAISON ÉTOILE",
  "ATELIER NOIR",
  "LUXE COLLECTIVE",
  "ÉLAN COUTURE",
  "THE MODERN MAISON",
  "STUDIO ÉLITE",
  "HERITAGE HOUSE",
  "FORME ATELIER",
];

const trustFeatures = [
  {
    id: 1,
    icon: BadgeCheck,
    title: "Verified Authenticity",
    description:
      "Every piece is reviewed for quality, craftsmanship, and authenticity before it reaches your wardrobe.",
    footer: "Dual Inspection Protocol",
  },
  {
    id: 2,
    icon: ShieldCheck,
    title: "Secure Shopping",
    description:
      "Your personal details and transactions are protected through trusted payment and security practices.",
    footer: "Protected Checkout Experience",
  },
  {
    id: 3,
    icon: Truck,
    title: "Considered Delivery",
    description:
      "From careful packaging to dependable delivery updates, every order receives thoughtful attention.",
    footer: "Carefully Handled Orders",
  },
];

export default function BrandCollabs() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      className={`w-full overflow-hidden py-14 transition-colors duration-300 sm:py-16 md:py-20 lg:py-24 ${
        isDark ? "bg-[#171613] border-t-1 border-b-1 border-gray-700" : "bg-[#fbf9f5]"
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-14">
        {/* Part 1: Introduction */}
        <div className="mb-10 grid grid-cols-1 items-center gap-5 md:mb-14 md:grid-cols-2 md:gap-10 lg:gap-16">
          <div>
            <span className="mb-2 block text-xs font-medium uppercase tracking-[0.2em] text-[#a58a69] sm:text-sm">
              Accredited Luxury Houses
            </span>

            <h2
              className={`font-serif text-3xl font-normal leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-[3.25rem] ${
                isDark ? "text-[#f0e8da]" : "text-[#211f1b]"
              }`}
            >
              Designer Supporting Partners
            </h2>
          </div>

          <p
            className={`max-w-[440px] text-sm font-normal text-justify leading-7 sm:text-base sm:leading-8 md:ml-auto ${
              isDark ? "text-[#aaa195]" : "text-[#625e56]"
            }`}
          >
            We believe exceptional style begins with trusted craftsmanship.
            Our commitment to quality, considered service, and responsible
            sourcing helps you discover pieces worth keeping for years to come.
          </p>
        </div>
      </div>

      {/* Part 2: Animated partner marquee */}
      <div
        className={`mb-10 overflow-hidden py-7 transition-colors duration-300 sm:mb-14 sm:py-9 md:mb-16 ${
          isDark ? "bg-[#24221d]" : "bg-white"
        }`}
      >
        <div className="partner-marquee group flex w-max">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
              className="flex shrink-0 items-center"
            >
              {partners.map((partner, index) => (
                <div
                  key={`${copy}-${partner}`}
                  className="flex shrink-0 items-center gap-7 px-5 sm:gap-10 sm:px-8 md:gap-14 md:px-10"
                >
                  <span
                    className={`whitespace-nowrap font-serif text-sm font-medium tracking-[0.12em] transition-colors duration-300 sm:text-base md:text-lg ${
                      isDark
                        ? "text-[#777165] hover:text-[#d0c2ab]"
                        : "text-[#aaa69f] hover:text-[#625e56]"
                    }`}
                  >
                    {partner}
                  </span>

                  <Diamond
                    aria-hidden="true"
                    size={12}
                    strokeWidth={1.5}
                    className="shrink-0 rotate-45 text-[#c5a880]"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 md:px-10 lg:px-14">
        {/* Part 3: Trust and support cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {trustFeatures.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.id}
                className={`flex min-w-0 flex-col rounded-[5px] p-5 transition-colors duration-300 sm:p-6 md:p-7 lg:p-8 ${
                  isDark ? "bg-[#24221d]" : "bg-[#f0efe9]"
                }`}
              >
                {/* Heading and icon */}
                <div className="flex items-center gap-3">
                  <Icon
                    aria-hidden="true"
                    size={23}
                    strokeWidth={1.5}
                    className="shrink-0 text-[#c5a880]"
                  />

                  <h3
                    className={`text-base font-medium tracking-tight sm:text-lg ${
                      isDark ? "text-[#e6dccb]" : "text-[#211f1b]"
                    }`}
                  >
                    {feature.title}
                  </h3>
                </div>

                {/* Description */}
                <p
                  className={`mt-4 min-h-[84px] text-sm leading-6 sm:leading-7 ${
                    isDark ? "text-[#aaa195]" : "text-[#77736c]"
                  }`}
                >
                  {feature.description}
                </p>

                {/* Divider */}
                <div
                  className={`my-5 h-px w-full ${
                    isDark ? "bg-white/10" : "bg-black/10"
                  }`}
                />

                {/* Trust label */}
                <p className="mt-auto text-[10px] font-medium uppercase leading-relaxed tracking-[0.14em] text-[#a58a69] sm:text-xs">
                  {feature.footer}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
