
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import products from "../../data/Products";
import ProductCard from "../../components/layout/ProductCard";
import { useTheme } from "../context/ThemeContext";

export default function NewArrivals() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const viewportRef = useRef<HTMLDivElement>(null);
  const firstCardRef = useRef<HTMLDivElement>(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(5);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [addedProducts, setAddedProducts] = useState<number[]>([]);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth < 640) {
        setVisibleCount(1);
      } else if (window.innerWidth < 768) {
        setVisibleCount(2);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(3);
      } else {
        setVisibleCount(5);
      }
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);

    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  const maxIndex = Math.max(0, products.length - visibleCount);

  useEffect(() => {
    setCurrentIndex((index) => Math.min(index, maxIndex));
  }, [maxIndex]);

  const [stepSize, setStepSize] = useState(0);

  useEffect(() => {
    const measureCards = () => {
      const card = firstCardRef.current;
      const viewport = viewportRef.current;

      if (!card || !viewport) return;

      const gap = parseFloat(getComputedStyle(viewport).columnGap) || 0;
      setStepSize(card.getBoundingClientRect().width + gap);
    };

    measureCards();

    const observer = new ResizeObserver(measureCards);
    if (viewportRef.current) observer.observe(viewportRef.current);
    if (firstCardRef.current) observer.observe(firstCardRef.current);

    return () => observer.disconnect();
  }, [visibleCount]);

  const moveCarousel = (direction: "left" | "right") => {
    setCurrentIndex((index) => {
      if (direction === "right") {
        return index >= maxIndex ? 0 : index + 1;
      }

      return index <= 0 ? maxIndex : index - 1;
    });
  };

  const toggleWishlist = (id: number) => {
    setWishlist((current) =>
      current.includes(id)
        ? current.filter((itemId) => itemId !== id)
        : [...current, id],
    );
  };

  const handleQuickAdd = (id: number) => {
    setAddedProducts((current) =>
      current.includes(id) ? current : [...current, id],
    );
  };

  return (
    <section
      id="new-arrivals"
      className={`w-full overflow-hidden px-4 py-14 transition-colors duration-300 sm:px-6 sm:py-16 md:px-10 md:py-20 lg:px-14 lg:py-24 ${
        isDark ? "bg-[#201e19]" : "bg-[#efe9df]"
      }`}
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-8 flex items-end justify-between gap-4 sm:mb-10">
          <div>
            <p className={`mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] sm:text-sm ${
              isDark ? "text-[#c5a880]" : "text-[#a58a69]"
            }`}>
              <span className="h-1.5 w-1.5 rounded-full bg-[#c5a880]" />
              Direct From Our Store
            </p>

            <h2 className={`font-serif text-3xl font-medium tracking-tight sm:text-4xl md:text-5xl ${
              isDark ? "text-[#f0e8da]" : "text-black"
            }`}>
              New Arrivals
            </h2>
          </div>

          <div className="flex shrink-0 gap-2 pb-1">
            <button
              type="button"
              onClick={() => moveCarousel("left")}
              aria-label="Previous products"
              className={`flex h-10 w-10 items-center justify-center transition-colors sm:h-12 sm:w-12 ${
                isDark
                  ? "bg-[#302d26] text-[#e6e2da] hover:bg-[#b99a68] hover:text-[#171613]"
                  : "bg-white text-black hover:bg-[#c5a880] hover:text-white"
              }`}
            >
              <ArrowLeft size={20} strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={() => moveCarousel("right")}
              aria-label="Next products"
              className={`flex h-10 w-10 items-center justify-center transition-colors sm:h-12 sm:w-12 ${
                isDark
                  ? "bg-[#302d26] text-[#e6e2da] hover:bg-[#b99a68] hover:text-[#171613]"
                  : "bg-white text-black hover:bg-[#c5a880] hover:text-white"
              }`}
            >
              <ArrowRight size={20} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div ref={viewportRef} className="overflow-hidden">
          <div
            className="flex gap-3 transition-transform duration-500 ease-in-out sm:gap-4"
            style={{
              transform: `translateX(-${currentIndex * stepSize}px)`,
            }}
          >
            {products.map((product, index) => (
              <div
                key={product.id}
                ref={index === 0 ? firstCardRef : undefined}
                className={`min-w-0 shrink-0 basis-full sm:basis-[calc((100%-1rem)/2)] md:basis-[calc((100%-2rem)/3)] lg:basis-[calc((100%-4rem)/5)] ${
                  isDark ? "bg-[#292620]" : "bg-white"
                }`}
              >
                <ProductCard
                  product={product}
                  isWishlisted={wishlist.includes(product.id)}
                  isAdded={addedProducts.includes(product.id)}
                  onToggleWishlist={toggleWishlist}
                  onQuickAdd={handleQuickAdd}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex justify-center sm:mt-16 md:mt-20">
          <a
            href="/lookbook/winter-2026"
            className={`group inline-flex items-center gap-3 py-3 text-center text-xs font-medium uppercase tracking-[0.12em] transition-colors duration-300 hover:text-[#c5a880] sm:text-sm md:text-base ${
              isDark ? "text-[#e6dccb]" : "text-[#292621]"
            }`}
          >
            <span>View Complete Winter 2026 Lookbook</span>
            <ArrowRight
              size={19}
              strokeWidth={1.5}
              className="shrink-0 transition-transform duration-300 group-hover:translate-x-2"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
