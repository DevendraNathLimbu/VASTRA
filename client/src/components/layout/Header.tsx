
import { useState } from "react";
import {
  Moon,
  Sun,
  Search,
  Heart,
  ShoppingCart,
  UserRound,
  Menu,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import Wishlist from "../../pages/Wishlist";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Collections", to: "/collections" },
  { label: "New In", to: "/new-in" },
  { label: "Brands", to: "/brands" },
  { label: "Journals", to: "/journals" },
];

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  const [activeLink, setActiveLink] = useState("Home");
  const [wishlistCount] = useState(0);
  const [cartCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const iconButton = `relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 ${
    isDark
      ? "text-[#e6e2da] hover:bg-white/10 focus-visible:ring-[#e6e2da]"
      : "text-[#37342e] hover:bg-black/5 focus-visible:ring-[#37342e]"
  }`;

  const activeText = isDark ? "text-[#f5e6c8]" : "text-[#171613]";
  const inactiveText = isDark
    ? "text-[#aaa49a] hover:text-[#f5e6c8]"
    : "text-[#625e56] hover:text-[#171613]";

  const underlineColor = isDark ? "bg-[#c9a96e]" : "bg-[#37342e]";

  return (
    <>
    <header
      className={`relative z-50 w-full transition-colors duration-300 ${
        isDark
          ? "bg-[#171613] text-[#e6e2da]"
          : "bg-[#e6e2da] text-[#37342e]"
      }`}
    >
      <div className="mx-auto flex min-h-[76px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 xl:px-14">

        {/* Logo */}
        <Link
          to="/"
          aria-label="VASTRA home"
          className="flex shrink-0 items-center"
        >
          <img
            src="/images/vastra-logo.png"
            alt="VASTRA"
            className="h-10 w-auto max-w-[120px] object-contain sm:h-12 sm:max-w-[150px]"
          />
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 md:flex lg:gap-9 xl:gap-12"
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              onClick={() => setActiveLink(link.label)}
              aria-current={
                activeLink === link.label ? "page" : undefined
              }
              className={`group relative whitespace-nowrap py-2 text-sm font-normal tracking-wide transition-colors duration-200 lg:text-base ${
                activeLink === link.label ? activeText : inactiveText
              }`}
            >
              {link.label}

              <span
                className={`absolute bottom-0 left-0 h-[1.5px] w-full origin-left ${underlineColor} transition-transform duration-300 ease-out ${
                  activeLink === link.label
                    ? "scale-x-100"
                    : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </Link>
          ))}
        </nav>

        {/* Action icons */}
        <div className="flex shrink-0 items-center gap-0.5 sm:gap-1.5 lg:gap-4">

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              isDark ? "Switch to light theme" : "Switch to dark theme"
            }
            className={iconButton}
          >
            {isDark ? (
              <Sun size={21} strokeWidth={1.5} />
            ) : (
              <Moon size={21} strokeWidth={1.5} />
            )}
          </button>

          <button
            type="button"
            aria-label="Search"
            className={iconButton}
          >
            <Search size={21} strokeWidth={1.5} />
          </button>

          <button
          type="button"
          onClick={() => setIsWishlistOpen(true)}
          aria-label="Open wishlist"
          className={iconButton}
        >
            <Heart size={21} strokeWidth={1.5} />
            <span className={`absolute right-0 top-0 flex h-[17px] min-w-[17px] items-center justify-center rounded-full px-1 text-[10px] leading-none text-white ${
              isDark ? "bg-[#a88953]" : "bg-[#37342e]"
            }`}>
              {wishlistCount}
            </span>
          </button>

          <Link
            to="/cart"
            aria-label={`Shopping cart, ${cartCount} items`}
            className={iconButton}
          >
            <ShoppingCart size={21} strokeWidth={1.5} />
            <span className={`absolute right-0 top-0 flex h-[17px] min-w-[17px] items-center justify-center rounded-full px-1 text-[10px] leading-none text-white ${
              isDark ? "bg-[#a88953]" : "bg-[#37342e]"
            }`}>
              {cartCount}
            </span>
          </Link>

          <Link
            to="/profile"
            aria-label="Your profile"
            className={iconButton}
          >
            <UserRound size={21} strokeWidth={1.5} />
          </Link>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={
              mobileMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
            className={`${iconButton} md:hidden`}
          >
            {mobileMenuOpen ? (
              <X size={22} strokeWidth={1.5} />
            ) : (
              <Menu size={22} strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      <div
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-in-out md:hidden ${
          mobileMenuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="min-h-0 overflow-hidden"
        >
          <div className={`border-t px-5 pb-4 pt-2 ${
            isDark ? "border-white/10" : "border-black/10"
          }`}>
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={() => {
                  setActiveLink(link.label);
                  setMobileMenuOpen(false);
                }}
                aria-current={
                  activeLink === link.label ? "page" : undefined
                }
                className={`block border-b py-3 text-sm tracking-wide transition-colors ${
                  isDark ? "border-white/10" : "border-black/10"
                } ${
                  activeLink === link.label
                    ? isDark
                      ? "font-semibold text-[#f5e6c8]"
                      : "font-semibold text-[#171613]"
                    : inactiveText
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
    {isWishlistOpen && (
        <Wishlist onClose={() => setIsWishlistOpen(false)} />
      )}
    </>
  );
}
