
import { useTheme } from "../context/ThemeContext";

const attireCategories = [
  {
    id: 1,
    title: "Ready-to-Wear Tailoring",
    description:
      "Effortless silhouettes designed to make every day feel exceptional.",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85",
    imagePosition: "object-center",
  },
  {
    id: 2,
    title: "Statement Occasionwear",
    description:
      "Make every celebration memorable with pieces that stand out.",
    image:
      "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1200&q=85",
    imagePosition: "object-center",
  },
  {
    id: 3,
    title: "Everyday Essentials",
    description:
      "Timeless wardrobe staples that balance comfort and sophistication.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85",
    imagePosition: "object-center",
  },
  {
    id: 4,
    title: "Artisanal Accessories",
    description:
      "Thoughtfully chosen details that complete your signature look.",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85",
    imagePosition: "object-center",
  },
];

export default function AttireExpertise() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      className={`w-full px-4 py-14 transition-colors duration-300 sm:px-6 sm:py-16 md:px-10 md:py-20 lg:px-14 lg:py-24 ${
        isDark ? "bg-[#171613]" : "bg-[#fbf9f5]"
      }`}
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section heading */}
        <div className="mb-8 sm:mb-10 md:mb-12">
          <span
            className={`mb-2 block text-xs font-medium uppercase tracking-[0.2em] sm:text-sm ${
              isDark ? "text-[#a99b83]" : "text-[#77736c]"
            }`}
          >
            Set Your Fit-in Clothing
          </span>

          <h2
            className={`font-serif text-3xl font-medium tracking-tight sm:text-4xl md:text-5xl ${
              isDark ? "text-[#f0e8da]" : "text-black"
            }`}
          >
            Attire Expertise
          </h2>
        </div>

        {/* Category grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:gap-7">
          {attireCategories.map((category) => (
            <a
              key={category.id}
              href={`/collections/${category.id}`}
              className={`group relative isolate h-[320px] overflow-hidden transition-colors duration-300 sm:h-[340px] md:h-[390px] lg:h-[440px] xl:h-[480px] ${
                isDark ? "bg-[#24211c]" : "bg-[#e6e2da]"
              }`}
            >
              {/* Background image with hover zoom */}
              <img
                src={category.image}
                alt={category.title}
                loading="lazy"
                className={`absolute inset-0 h-full w-full object-cover ${category.imagePosition} transition-transform duration-700 ease-out group-hover:scale-110`}
              />

              {/* Image overlay */}
              <div
                className={`absolute inset-0 transition-opacity duration-300 ${
                  isDark
                    ? "bg-gradient-to-t from-[#100e0b]/85 via-[#100e0b]/35 to-[#100e0b]/5 group-hover:from-[#100e0b]/90"
                    : "bg-gradient-to-t from-black/75 via-black/20 to-transparent group-hover:from-black/80"
                }`}
              />

              {/* Bottom-left content */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 md:p-8 lg:p-9">
                <h3 className="font-serif text-2xl font-medium leading-tight text-white sm:text-2xl md:text-3xl">
                  {category.title}
                </h3>

                <p className="mt-2 max-w-md text-sm leading-6 text-white/85 sm:text-base">
                  {category.description}
                </p>

                <span
                  className={`mt-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] sm:text-sm ${
                    isDark ? "text-[#e5c99b]" : "text-white"
                  }`}
                >
                  Discover More
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-300 group-hover:translate-x-2"
                  >
                    →
                  </span>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
