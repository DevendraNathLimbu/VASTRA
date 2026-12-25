
import { MapPin, Mail, Phone, ArrowUpRight } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const clientServices = [
  { label: "Contact Us", href: "mailto:concierge@vastra.com" },
  { label: "Shipping & Delivery", href: "#shipping" },
  { label: "Returns & Exchanges", href: "#returns" },
  { label: "Order Tracking", href: "#tracking" },
  { label: "FAQs", href: "#faqs" },
];

const theMaison = [
  { label: "Our Story", href: "#our-story" },
  { label: "Our Collections", href: "#collections" },
  { label: "Designer Brands", href: "#brands" },
  { label: "Journal & Stories", href: "#journals" },
  { label: "Authenticity Promise", href: "#authenticity" },
];

const legalPolicy = [
  { label: "Privacy Policy", href: "#privacy" },
  { label: "Terms & Conditions", href: "#terms" },
  { label: "Cookie Policy", href: "#cookies" },
  { label: "Accessibility", href: "#accessibility" },
  { label: "Sustainability", href: "#sustainability" },
];

interface FooterLink {
  label: string;
  href: string;
}

function FooterColumn({
  title,
  links,
  isDark,
}: {
  title: string;
  links: FooterLink[];
  isDark: boolean;
}) {
  return (
    <div>
      <h3
        className={`mb-6 text-xs font-semibold tracking-[0.13em] sm:text-sm ${
          isDark ? "text-[#e6dccb]" : "text-[#292622]"
        }`}
      >
        {title}
      </h3>

      <ul className="space-y-1">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className={`group inline-flex items-center gap-1 text-sm font-light transition-colors duration-200 hover:text-[#c5a880] ${
                isDark ? "text-[#a99e8b]" : "text-[#716d68]"
              }`}
            >
              {link.label}
              <ArrowUpRight
                size={12}
                strokeWidth={1.5}
                className="opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <footer
      className={`transition-colors duration-300 ${
        isDark
          ? "bg-[#181714] text-[#f0e8da] border-t-1 border-gray-700"
          : "bg-[#f8f7f4] text-[#292622]"
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-5 pb-12 pt-16 sm:px-8 sm:pb-14 sm:pt-20 lg:px-12 lg:pb-16 lg:pt-24">
        {/* Main footer columns */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-[1.35fr_1fr_1fr_1fr] lg:gap-12">
          {/* Brand and contact details */}
          <div>
            <a
              href="/"
              aria-label="VASTRA homepage"
              className="mb-6 inline-flex items-center"
            >
              <img
                src="/images/vastra-logo.png"
                alt="VASTRA"
                className="h-auto w-[100px] object-contain sm:w-[115px]"
              />
            </a>

            <p
              className={`mb-6 max-w-xs text-sm font-light leading-6 ${
                isDark ? "text-[#a99e8b]" : "text-[#716d68]"
              }`}
            >
              A considered destination for exceptional designer fashion,
              timeless pieces, and enduring personal style.
            </p>

            <div className="space-y-4">
              <div
                className={`flex items-start gap-3 text-sm font-light leading-6 ${
                  isDark ? "text-[#a99e8b]" : "text-[#716d68]"
                }`}
              >
                <MapPin
                  size={16}
                  strokeWidth={1.5}
                  className="mt-1 shrink-0 text-[#b0926b]"
                />
                <p>
                  VASTRA Maison
                  <br />
                  Kathmandu, Nepal
                </p>
              </div>

              <a
                href="mailto:concierge@vastra.com"
                className={`flex items-center gap-3 text-sm font-light transition-colors hover:text-[#c5a880] ${
                  isDark ? "text-[#a99e8b]" : "text-[#716d68]"
                }`}
              >
                <Mail
                  size={15}
                  strokeWidth={1.5}
                  className="shrink-0 text-[#b0926b]"
                />
                concierge@vastra.com
              </a>

              <a
                href="tel:+9779800000000"
                className={`flex items-center gap-3 text-sm font-light transition-colors hover:text-[#c5a880] ${
                  isDark ? "text-[#a99e8b]" : "text-[#716d68]"
                }`}
              >
                <Phone
                  size={15}
                  strokeWidth={1.5}
                  className="shrink-0 text-[#b0926b]"
                />
                +977 9800000000
              </a>
            </div>
          </div>

          {/* Link columns */}
          <FooterColumn
            title="CLIENT SERVICES"
            links={clientServices}
            isDark={isDark}
          />
          <FooterColumn
            title="THE MAISON"
            links={theMaison}
            isDark={isDark}
          />
          <FooterColumn
            title="LEGAL & POLICY"
            links={legalPolicy}
            isDark={isDark}
          />
        </div>

        {/* Footer bottom */}
        <div
          className={`border-t pt-7 sm:pt-8 ${
            isDark ? "border-[#39352d]" : "border-[#e6e1da]"
          }`}
        >
          <p
            className={`text-center text-sm font-light tracking-wide ${
              isDark ? "text-[#857c6e]" : "text-[#89837d]"
            }`}
          >
            © 2026 VASTRA. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
