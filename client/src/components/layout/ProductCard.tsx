
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import type { Product } from "../../types/product";

interface ProductCardProps {
  product: Product;
  isWishlisted?: boolean;
  isAdded?: boolean;
  onToggleWishlist?: (productId: number) => void;
  onQuickAdd?: (productId: number) => void;
}

export default function ProductCard({
  product,
  isWishlisted = false,
  isAdded = false,
  onToggleWishlist,
  onQuickAdd,
}: ProductCardProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <article
      className={`group min-w-0 transition-colors duration-300 ${
        isDark ? "bg-[#292620]" : "bg-white"
      }`}
    >
      {/* Product image */}
      <div
        className={`relative aspect-[3/4] overflow-hidden ${
          isDark ? "bg-[#292620]" : "bg-white"
        }`}
      >
        <Link
          to="/pdp"
          state={{ product }}
          aria-label={`View ${product.title} details`}
        >
          <img
            src={product.images[0]?.url}
            alt={product.images[0]?.alt || product.title}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>

        {/* Badge and wishlist */}
        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3">
          <span
            className={`max-w-[75%] px-2.5 py-2 text-[9px] font-medium uppercase leading-tight tracking-wider sm:text-[10px] ${product.badgeStyle}`}
          >
            {product.badge}
          </span>

          <button
            type="button"
            onClick={() => onToggleWishlist?.(product.id)}
            aria-label={
              isWishlisted
                ? `Remove ${product.title} from wishlist`
                : `Add ${product.title} to wishlist`
            }
            aria-pressed={isWishlisted}
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-200 hover:bg-[#c5a880] hover:text-white ${
              isDark
                ? isWishlisted
                  ? "bg-[#292620] text-[#c5a880]"
                  : "bg-[#292620]/95 text-[#e6e2da]"
                : isWishlisted
                  ? "bg-white text-[#c5a880]"
                  : "bg-white text-black"
            }`}
          >
            <Heart
              size={18}
              strokeWidth={1.5}
              fill={isWishlisted ? "currentColor" : "none"}
            />
          </button>
        </div>

        {/* Quick add */}
        <div className="absolute inset-x-0 bottom-0 flex justify-center p-3">
          <button
            type="button"
            onClick={() => onQuickAdd?.(product.id)}
            className={`px-3 py-3 text-[10px] font-medium uppercase tracking-wider shadow-sm transition-all duration-300 hover:bg-[#c5a880] hover:text-white sm:translate-y-4 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:focus-visible:translate-y-0 sm:focus-visible:opacity-100 ${
              isDark
                ? "bg-[#292620] text-[#f0e8da]"
                : "bg-white text-black"
            }`}
          >
            {isAdded ? "Added to Bag ✓" : "Quick Add to Bag"}
          </button>
        </div>
      </div>

      {/* Product details */}
      <Link
        to="/pdp"
        state={{ product }}
        className={`block px-3 pb-4 pt-4 transition-colors duration-300 sm:px-4 sm:pb-5 ${
          isDark ? "bg-[#292620]" : "bg-white"
        }`}
      >
        <p
          className={`text-xs ${
            isDark ? "text-[#a99e8b]" : "text-[#77736c]"
          }`}
        >
          {product.material}
        </p>

        <h3
          className={`mt-1.5 line-clamp-2 min-h-[2.75rem] text-sm font-medium leading-snug sm:text-base ${
            isDark ? "text-[#f0e8da]" : "text-[#211f1b]"
          }`}
        >
          {product.title}
        </h3>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <p
            className={`text-sm ${
              isDark ? "text-[#d0c2ab]" : "text-[#625e56]"
            }`}
          >
            Rs. {product.price.toLocaleString("en-IN")}
          </p>

          <div
            className="flex shrink-0 items-center gap-1.5"
            aria-label={`${product.colors.length} color options`}
          >
            {product.colors.map((color) => (
              <span
                key={`${product.id}-${color.id}`}
                title={color.name}
                className={`h-3 w-3 rounded-full border ${
                  isDark ? "border-white/20" : "border-black/15"
                }`}
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        </div>
      </Link>
    </article>
  );
}
