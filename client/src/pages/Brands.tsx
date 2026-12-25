
import { useTheme } from "../components/context/ThemeContext";
import AnnouncementBar from "../components/layout/AnnouncementBar";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";

import BrandCard from "../components/layout/brand/BrandCard";

const brands = [
  {
    id: 1,
    name: "Gucci",
    logo: "https://placehold.co/200x200/png?text=GUCCI",
  },
  {
    id: 2,
    name: "Prada",
    logo: "https://placehold.co/200x200/png?text=PRADA",
  },
  {
    id: 3,
    name: "Chanel",
    logo: "https://placehold.co/200x200/png?text=CHANEL",
  },
  {
    id: 4,
    name: "Dior",
    logo: "https://placehold.co/200x200/png?text=DIOR",
  },
  {
    id: 5,
    name: "Versace",
    logo: "https://placehold.co/200x200/png?text=VERSACE",
  },
  {
    id: 6,
    name: "Armani",
    logo: "https://placehold.co/200x200/png?text=ARMANI",
  },
  {
    id: 7,
    name: "Burberry",
    logo: "https://placehold.co/200x200/png?text=BURBERRY",
  },
  {
    id: 8,
    name: "Balenciaga",
    logo: "https://placehold.co/200x200/png?text=BALENCIAGA",
  },
  {
    id: 9,
    name: "Givenchy",
    logo: "https://placehold.co/200x200/png?text=GIVENCHY",
  },
  {
    id: 10,
    name: "Saint Laurent",
    logo: "https://placehold.co/200x200/png?text=YSL",
  },
  {
    id: 11,
    name: "Fendi",
    logo: "https://placehold.co/200x200/png?text=FENDI",
  },
  {
    id: 12,
    name: "Hermes",
    logo: "https://placehold.co/200x200/png?text=HERMES",
  },
  {
    id: 13,
    name: "Loewe",
    logo: "https://placehold.co/200x200/png?text=LOEWE",
  },
  {
    id: 14,
    name: "Valentino",
    logo: "https://placehold.co/200x200/png?text=VALENTINO",
  },
  {
    id: 15,
    name: "Tom Ford",
    logo: "https://placehold.co/200x200/png?text=TOM+FORD",
  },
];

const Brands = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <>
      <AnnouncementBar />
      <Header />

      <section
        className={`px-5 py-14 transition-colors duration-300 sm:px-8 lg:px-12 lg:py-20 ${
          isDark ? "bg-[#171613] border-t-1 border-gray-700" : "bg-[#fbf9f5]"
        }`}
      >
        {/* Section Heading */}
        <div className="mb-10 text-center">
          <span className="text-xs font-medium uppercase tracking-[0.3em] text-[#c5a880]">
            Discover Excellence
          </span>

          <h2
            className={`mt-3 text-2xl font-semibold tracking-wide sm:text-3xl ${
              isDark ? "text-[#f0e8da]" : "text-[#292722]"
            }`}
          >
            Explore Our Brands
          </h2>

          <p
            className={`mx-auto mt-3 max-w-xl text-sm leading-relaxed ${
              isDark ? "text-[#a99e8b]" : "text-[#858078]"
            }`}
          >
            Discover exceptional collections from the world's most
            distinguished fashion houses.
          </p>
        </div>

        {/* Brands Grid */}
        <div className="mx-auto grid max-w-6xl grid-cols-2 justify-items-center gap-x-4 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {brands.map((brand) => (
            <BrandCard key={brand.id} brand={brand} />
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Brands;
