import { useTheme } from "../components/context/ThemeContext";
import products from "../data/Products";
import type { Product } from "../types/product";
import ProductCard from "../components/layout/ProductCard";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import AnnouncementBar from "../components/layout/AnnouncementBar";
import ScrollToTop from "../components/layout/ScrollToTop";

const getNewArrivals = (allProducts: Product[]): Product[] => {
  const currentDate = new Date();

  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(currentDate.getDate() - 30);

  return allProducts
    .filter((product) => {
      const createdDate = new Date(product.createdAt);

      return (
        createdDate >= thirtyDaysAgo &&
        createdDate <= currentDate
      );
    })
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    );
};

const newArrivals = getNewArrivals(products);


function NewIn() {
     const { theme } = useTheme();
     const isDark = theme === "dark";

    return(
        <>
        <AnnouncementBar/>
        <Header/>
         <div
          className={`min-w-0 px-5 py-8 transition-colors duration-300 sm:px-8 lg:px-44 lg:py-10 ${
            isDark ? "bg-[#171613] border-t-1 border-gray-700" : "bg-[#fbf9f5]"
          }`}
        >
          <h2
                className={`font-serif text-3xl sm:text-4xl mb-8 ${
                  isDark ? "text-[#f0e8da]" : "text-[#292622]"
                }`}
              >
                New-In
              </h2>
            <div className="grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-5 lg:gap-x-5 lg:gap-y-10">
                 {newArrivals.map((product) => (
                <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                <span className="line block w-100% h-[1px] bg-[#999] mt-20"></span>
        </div>
        <Footer/>
        <ScrollToTop/>
        </>
    )
}

export default NewIn;