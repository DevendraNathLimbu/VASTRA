
import { useRef } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

interface Review {
  id: number;
  rating: number;
  review: string;
  name: string;
  location: string;
}

const reviews: Review[] = [
  {
    id: 1,
    rating: 5,
    review:
      "An exceptional experience from start to finish. The craftsmanship is remarkable, and the piece arrived in immaculate condition.",
    name: "Charlotte Bennett",
    location: "London, UK",
  },
  {
    id: 2,
    rating: 5,
    review:
      "VASTRA has completely changed how I shop for designer fashion. Every detail feels considered, authentic, and truly luxurious.",
    name: "Isabella Laurent",
    location: "Paris, France",
  },
  {
    id: 3,
    rating: 4,
    review:
      "A beautiful addition to my collection. The quality exceeded my expectations, and the entire purchasing experience felt effortless.",
    name: "Olivia Williams",
    location: "New York, USA",
  },
  {
    id: 4,
    rating: 5,
    review:
      "The attention to detail is extraordinary. From the careful packaging to the authenticity checks, everything felt premium.",
    name: "Amelia Clarke",
    location: "Melbourne, Australia",
  },
  {
    id: 5,
    rating: 5,
    review:
      "Finding rare designer pieces has never been easier. My order arrived exactly as described, and I couldn't be happier.",
    name: "Sophie Martin",
    location: "Toronto, Canada",
  },
  {
    id: 6,
    rating: 4,
    review:
      "A thoughtful and trustworthy destination for luxury fashion. The piece is gorgeous, and the service was excellent throughout.",
    name: "Emily Carter",
    location: "Dubai, UAE",
  },
];

export default function Reviews() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const carouselRef = useRef<HTMLDivElement>(null);

  const moveCarousel = (direction: "left" | "right") => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const firstCard = carousel.querySelector<HTMLElement>(
      "[data-review-card]"
    );

    if (!firstCard) return;

    const styles = window.getComputedStyle(carousel);
    const gap = parseFloat(styles.columnGap) || 0;
    const distance = firstCard.offsetWidth + gap;

    carousel.scrollBy({
      left: direction === "right" ? distance : -distance,
      behavior: "smooth",
    });
  };

  return (
    <section
      className={`py-16 transition-colors duration-300 sm:py-20 lg:py-24 ${
        isDark ? "bg-[#171613]" : "bg-[#e6e2da]"
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

        {/* Section heading */}
        <div className="mb-10 flex flex-col gap-7 lg:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p
              className={`mb-4 flex items-center gap-2 text-xs font-normal tracking-[0.18em] sm:text-sm ${
                isDark ? "text-[#a99e8b]" : "text-[#89837e]"
              }`}
            >
              <Star
                size={14}
                strokeWidth={1.4}
                className="text-[#c5a880]"
              />
              Verified Patron Acclaim
            </p>

            <h2
              className={`font-serif text-3xl font-normal leading-tight sm:text-4xl lg:text-5xl ${
                isDark ? "text-[#f0e8da]" : "text-[#292522]"
              }`}
            >
              Worn &amp; Revered by
              <br className="hidden sm:block" /> Connoisseurs Worldwide
            </h2>
          </div>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between lg:max-w-[590px] lg:gap-8">
            <p
              className={`max-w-[410px] text-sm font-light leading-7 sm:text-base ${
                isDark ? "text-[#aaa195]" : "text-[#716b66]"
              }`}
            >
              Over 12,000 authenticated designer pieces delivered across 45
              countries with flawless client discretion.
            </p>

            {/* Carousel controls */}
            <div className="flex shrink-0 items-center gap-3">
              <button
                type="button"
                onClick={() => moveCarousel("left")}
                aria-label="Previous review"
                className={`flex h-11 w-11 items-center justify-center rounded-sm transition-colors duration-200 hover:bg-[#c5a880] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a88b65] ${
                  isDark
                    ? "bg-[#302d26] text-[#e6e2da]"
                    : "bg-white text-[#39332e]"
                }`}
              >
                <ChevronLeft size={20} strokeWidth={1.5} />
              </button>

              <button
                type="button"
                onClick={() => moveCarousel("right")}
                aria-label="Next review"
                className={`flex h-11 w-11 items-center justify-center rounded-sm transition-colors duration-200 hover:bg-[#c5a880] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a88b65] ${
                  isDark
                    ? "bg-[#302d26] text-[#e6e2da]"
                    : "bg-white text-[#39332e]"
                }`}
              >
                <ChevronRight size={20} strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        {/* Review carousel */}
        <div
          ref={carouselRef}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-6"
        >
          {reviews.map((review) => (
            <article
              key={review.id}
              data-review-card
              className={`flex min-w-0 shrink-0 snap-start flex-[0_0_100%] flex-col p-6 transition-colors duration-300 sm:flex-[0_0_calc(50%-12px)] sm:p-7 lg:flex-[0_0_calc(33.333333%-16px)] lg:p-8 ${
                isDark ? "bg-[#24221d]" : "bg-white"
              }`}
            >
              {/* Star rating */}
              <div
                className="mb-6 flex items-center gap-1"
                aria-label={`${review.rating} out of 5 stars`}
              >
                {Array.from({ length: 5 }, (_, index) => {
                  const filled = index < review.rating;

                  return (
                    <Star
                      key={index}
                      size={17}
                      strokeWidth={1.5}
                      className={
                        filled
                          ? "fill-[#c5a880] text-[#c5a880]"
                          : "fill-transparent text-[#c5a880]"
                      }
                    />
                  );
                })}
              </div>

              {/* Review text */}
              <blockquote
                className={`mb-8 flex-1 font-serif text-lg font-medium leading-8 sm:text-xl ${
                  isDark ? "text-[#e6dccb]" : "text-[#39332e]"
                }`}
              >
                &ldquo;{review.review}&rdquo;
              </blockquote>

              <div
                className={`mb-5 h-px w-full ${
                  isDark ? "bg-white/10" : "bg-[#e9e5e0]"
                }`}
              />

              {/* Reviewer details */}
              <div className="flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <h3
                    className={`truncate text-sm font-medium tracking-wide sm:text-base ${
                      isDark ? "text-[#f0e8da]" : "text-[#292522]"
                    }`}
                  >
                    {review.name}
                  </h3>
                  <p
                    className={`mt-1 text-xs font-light tracking-wide sm:text-sm ${
                      isDark ? "text-[#a99e8b]" : "text-[#96908a]"
                    }`}
                  >
                    {review.location}
                  </p>
                </div>

                <span className="shrink-0 pb-0.5 text-[10px] font-medium tracking-[0.16em] text-[#b0926b] sm:text-xs">
                  ACQUIRED
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
