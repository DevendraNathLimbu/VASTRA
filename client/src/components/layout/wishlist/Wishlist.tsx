
import { Trash2 } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

export interface WishlistProduct {
  id: number;
  title: string;
  price: number;
  image: string;
}

interface WishlistItemProps {
  item: WishlistProduct;
  onRemove: (id: number) => void;
}

const WishlistItem = ({ item, onRemove }: WishlistItemProps) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div
      className={`group flex items-center gap-4 border-b py-5 ${
        isDark ? "border-[#39362f]" : "border-[#e8e3da]"
      }`}
    >
      {/* Product Image */}
      <div
        className={`h-24 w-24 shrink-0 overflow-hidden rounded-md sm:h-28 sm:w-28 ${
          isDark ? "bg-[#24221d]" : "bg-[#f0ede7]"
        }`}
      >
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      {/* Product Details */}
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-3">
        <h3
          className={`line-clamp-2 text-sm font-semibold leading-relaxed sm:text-base ${
            isDark ? "text-[#f0e8da]" : "text-[#292722]"
          }`}
        >
          {item.title}
        </h3>

        <p
          className={`text-sm font-medium tracking-wide sm:text-base ${
            isDark ? "text-[#c5a880]" : "text-[#a68a55]"
          }`}
        >
          Rs. {item.price.toLocaleString("en-IN")}
        </p>
      </div>

      {/* Remove Button */}
      <button
        type="button"
        onClick={() => onRemove(item.id)}
        aria-label={`Remove ${item.title} from wishlist`}
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
          isDark
            ? "text-[#a99e8b] hover:bg-red-950/30 hover:text-red-400"
            : "text-[#928c82] hover:bg-red-50 hover:text-red-600"
        }`}
      >
        <Trash2 size={18} strokeWidth={1.7} />
      </button>
    </div>
  );
};

export default WishlistItem;
