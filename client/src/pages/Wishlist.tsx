
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingBag, X } from "lucide-react";
import { useTheme } from "../components/context/ThemeContext";

import WishlistItem from "../components/layout/wishlist/Wishlist";
import type { WishlistProduct } from "../components/layout/wishlist/Wishlist";

interface WishlistProps {
  onClose: () => void;
}

const initialWishlist: WishlistProduct[] = [
  {
    id: 1,
    title: "Classic Tailored Wool Blazer",
    price: 12500,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400",
  },
  {
    id: 2,
    title: "Premium Oversized Cotton Shirt",
    price: 4500,
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=400",
  },
  {
    id: 3,
    title: "Elegant Women's Evening Dress",
    price: 15000,
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400",
  },
  {
    id: 4,
    title: "Minimalist Luxury Leather Jacket",
    price: 18500,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
  },
  {
    id: 5,
    title: "Classic Formal Trousers",
    price: 6500,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400",
  },
];

const Wishlist = ({ onClose }: WishlistProps) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [wishlist, setWishlist] =
    useState<WishlistProduct[]>(initialWishlist);

  const handleRemove = (id: number) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  // Prevent background scrolling while wishlist is open
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[100] flex justify-end bg-black/40 backdrop-blur-[2px]"
      onClick={onClose}
    >
      {/* Wishlist Drawer */}
      <aside
        onClick={(e) => e.stopPropagation()}
        className={`flex h-dvh w-full flex-col border-l shadow-2xl sm:w-[42%] sm:min-w-[380px] sm:max-w-[620px] animate-in slide-in-from-right duration-300 ${
          isDark
            ? "border-[#39362f] bg-[#171613]"
            : "border-[#e8e3da] bg-[#fbf9f5]"
        }`}
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between px-5 pb-5 pt-8 sm:px-8 sm:pt-10">
          <div>
            <h2
              className={`text-2xl font-semibold tracking-wide sm:text-3xl ${
                isDark ? "text-[#f0e8da]" : "text-[#292722]"
              }`}
            >
              Wishlist
            </h2>

            <p
              className={`mt-2 text-xs ${
                isDark ? "text-[#a99e8b]" : "text-[#928c82]"
              }`}
            >
              {wishlist.length} {wishlist.length === 1 ? "item" : "items"} saved
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
              isDark
                ? "text-[#a99e8b] hover:bg-white/10 hover:text-[#f0e8da]"
                : "text-[#928c82] hover:bg-black/5 hover:text-[#292722]"
            }`}
          >
            <X size={22} strokeWidth={1.6} />
          </button>
        </div>

        <div
          className={`mx-5 shrink-0 border-t sm:mx-8 ${
            isDark ? "border-[#39362f]" : "border-[#e8e3da]"
          }`}
        />

        {/* Items */}
        <div className="min-h-0 flex-1 overflow-y-auto px-5 sm:px-8">
          {wishlist.length > 0 ? (
            wishlist.map((item) => (
              <WishlistItem
                key={item.id}
                item={item}
                onRemove={handleRemove}
              />
            ))
          ) : (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <Heart
                size={48}
                strokeWidth={1}
                className={`mb-5 ${
                  isDark ? "text-[#b99a68]" : "text-[#b4a994]"
                }`}
              />

              <h3
                className={`text-lg font-semibold ${
                  isDark ? "text-[#f0e8da]" : "text-[#292722]"
                }`}
              >
                Your wishlist is empty
              </h3>

              <p
                className={`mt-2 max-w-xs text-sm ${
                  isDark ? "text-[#a99e8b]" : "text-[#928c82]"
                }`}
              >
                Save your favorite pieces here and come back whenever you're ready.
              </p>

              <button
                type="button"
                onClick={onClose}
                className="mt-6 text-sm font-semibold text-[#b99a68] underline underline-offset-4 transition-colors hover:text-[#d1b581]"
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>

        {/* Bottom Action */}
        <div
          className={`shrink-0 border-t px-5 pb-6 pt-5 sm:px-8 sm:pb-8 ${
            isDark
              ? "border-[#39362f] bg-[#171613]"
              : "border-[#e8e3da] bg-[#fbf9f5]"
          }`}
        >
          <Link
            to="/checkout"
            onClick={(e) => {
              if (wishlist.length === 0) e.preventDefault();
            }}
            aria-disabled={wishlist.length === 0}
            className={`flex w-full items-center justify-center gap-3 rounded-sm py-4 text-sm font-semibold uppercase tracking-[0.15em] transition-all ${
              wishlist.length > 0
                ? isDark
                  ? "bg-[#c5a880] text-[#171613] hover:bg-[#d5b991]"
                  : "bg-[#292722] text-white hover:bg-[#a68a55]"
                : isDark
                  ? "cursor-not-allowed bg-[#302d26] text-[#827968]"
                  : "cursor-not-allowed bg-[#d8d3ca] text-[#928c82]"
            }`}
          >
            <ShoppingBag size={18} />
            Buy Now
          </Link>

          <p
            className={`mt-3 text-center text-xs ${
              isDark ? "text-[#a99e8b]" : "text-[#928c82]"
            }`}
          >
            Your favorite pieces, all in one place.
          </p>
        </div>
      </aside>
    </div>
  );
};

export default Wishlist;
