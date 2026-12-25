
import { Link } from "react-router-dom";
import type { Brand } from "../../../types/brand";
import { useTheme } from "../../context/ThemeContext";

interface BrandCardProps {
  brand: Brand;
}

const BrandCard = ({ brand }: BrandCardProps) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <Link
      to={`/collections?brand=${encodeURIComponent(brand.name)}`}
      className="group flex flex-col items-center gap-3 text-center"
    >
      {/* Circular Logo */}
      <div
        className={`flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border p-4 transition-all duration-300 group-hover:border-[#c5a880] group-hover:shadow-lg sm:h-28 sm:w-28 ${
          isDark
            ? "border-[#403a30] bg-[#24221d]"
            : "border-[#d6d0c5] bg-white"
        }`}
      >
        <img
          src={brand.logo}
          alt={`${brand.name} logo`}
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
          loading="lazy"
        />
      </div>

      {/* Brand Name */}
      <h3
        className={`text-sm font-semibold tracking-wide transition-colors duration-300 group-hover:text-[#c5a880] sm:text-base ${
          isDark ? "text-[#e6dccb]" : "text-[#292722]"
        }`}
      >
        {brand.name}
      </h3>
    </Link>
  );
};

export default BrandCard;
