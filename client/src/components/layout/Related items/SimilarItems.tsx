import products from "../../../data/Products";
import type { Product } from "../../../types/product";
import ProductCard from "../ProductCard";
import { useTheme } from "../../context/ThemeContext";
import { useState } from "react";


const currentProduct = products[0];

const getSimilarProducts = (
  currentProduct: Product,
  allProducts: Product[]
): Product[] => {

  // Extract keywords from title and description
  const keywords = `${currentProduct.title} ${currentProduct.description}`
    .toLowerCase()
    .split(/\W+/)
    .filter(word => word.length > 3);

  // Filter products based on matching keywords
  return allProducts
    .filter(product => product.id !== currentProduct.id)
    .map(product => {
      const productText =
        `${product.title} ${product.description}`.toLowerCase();

      const score = keywords.filter(keyword =>
        productText.includes(keyword)
      ).length;

      return { ...product, score };
    })
    .filter(product => product.score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ score, ...product }) => product);
};

const similarProducts = getSimilarProducts(
  currentProduct,
  products
);

console.log(similarProducts);


function SimilarItems() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [visibleCount, setVisibleCount] = useState(15);

  const displayedProducts = similarProducts.slice(0, visibleCount);

  return (
    <section className="px-5 py-8 sm:px-8 lg:px-10 lg:py-10 bg-[#FBFCFA]">
      <h2 className="text-gray-500 text-lg sm:text-xl lg:text-3xl font-semibold mb-6 lg:mb-8">
        Similar Items
      </h2>

      {similarProducts.length > 0 ? (
        <>
          <div className="grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-5 lg:gap-x-5 lg:gap-y-10">
            {displayedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Load More */}
          {similarProducts.length > 15 &&
            visibleCount < similarProducts.length && (
              <div className="flex justify-center mt-10">
                <button
                  type="button"
                  onClick={() =>
                    setVisibleCount((prev) =>
                      Math.min(prev + 15, similarProducts.length)
                    )
                  }
                  className="text-gray-400 font-medium text-sm sm:text-base hover:text-gray-600 transition-colors cursor-pointer"
                >
                  Load More
                </button>
              </div>
            )}
        </>
      ) : (
        <div className="flex min-h-64 flex-col items-center justify-center text-center">
          <p
            className={`font-serif text-xl ${
              isDark ? "text-[#e6dccb]" : "text-[#39332e]"
            }`}
          >
            No pieces found
          </p>

          <p
            className={`mt-2 max-w-xs text-sm font-light leading-6 ${
              isDark ? "text-[#a99e8b]" : "text-[#827a71]"
            }`}
          >
            Try adjusting your price, size, availability, or color filters.
          </p>

          <button
            type="button"
            className={`mt-5 border-b border-[#b0926b] pb-1 text-sm transition-colors hover:text-[#c5a880] ${
              isDark ? "text-[#c5a880]" : "text-[#806b53] hover:text-black"
            }`}
          >
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}


export default SimilarItems;