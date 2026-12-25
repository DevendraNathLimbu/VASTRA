
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
} from "lucide-react";

import { useTheme } from "../../context/ThemeContext";
import products from "../../../data/Products";
import ProductCard from "../ProductCard";

const PAGE_SIZE = 12;

const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

function FilterHeading({
  title,
  open,
  onClick,
  isDark,
}: {
  title: string;
  open: boolean;
  onClick: () => void;
  isDark: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-between gap-3 py-1 text-left"
      aria-expanded={open}
    >
      <span
        className={`text-xs font-semibold tracking-[0.13em] ${
          isDark ? "text-[#e6dccb]" : "text-[#302b26]"
        }`}
      >
        {title}
      </span>
      <ChevronDown
        size={16}
        strokeWidth={1.5}
        className={`shrink-0 transition-transform ${
          isDark ? "text-[#a99e8b]" : "text-[#756b60]"
        } ${open ? "rotate-180" : ""}`}
      />
    </button>
  );
}

export default function CollectionListing() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  const requestedPage = Math.max(1, Number(searchParams.get("page")) || 1);

  // Draft filter values change in the sidebar. The Set button applies them.
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [inStockOnly, setInStockOnly] = useState(false);

  const [appliedFilters, setAppliedFilters] = useState({
    minPrice: 0,
    maxPrice: Infinity,
    selectedColors: [] as string[],
    selectedSizes: [] as string[],
    inStockOnly: false,
  });

  const [openFilters, setOpenFilters] = useState<string[]>([
    "Price",
    "Size",
    "Availability",
    "Color",
  ]);

  const toggleFilter = (name: string) => {
    setOpenFilters((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name],
    );
  };

  const toggleValue = (
    value: string,
    selected: string[],
    setSelected: (values: string[]) => void,
  ) => {
    setSelected(
      selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value],
    );
  };

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Price: apply only if the price range is restricted
      const matchesPrice =
        product.price >= appliedFilters.minPrice &&
        product.price <= appliedFilters.maxPrice;

      // Color: ignore if no colors are selected
      const matchesColor =
        appliedFilters.selectedColors.length === 0 ||
        product.colors.some((color) =>
          appliedFilters.selectedColors.some(
            (selected) =>
              color.toLowerCase() === selected.toLowerCase()
          )
        );

      // Size: ignore if no sizes are selected
      const matchesSize =
        appliedFilters.selectedSizes.length === 0 ||
        (product.sizes?.some((size) =>
          appliedFilters.selectedSizes.includes(size)
        ) ?? false);

      // Stock: ignore unless the user enables in-stock only
      const matchesStock =
        !appliedFilters.inStockOnly || product.inStock === true;

      return matchesPrice && matchesColor && matchesSize && matchesStock;
    });
  }, [appliedFilters]);

  // const totalPages = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  // const safePage = Math.min(requestedPage, totalPages);

  // const pageProducts = filteredProducts.slice(
  //   (safePage - 1) * PAGE_SIZE,
  //   safePage * PAGE_SIZE,
  // );

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / PAGE_SIZE)
  );

  const safePage = Math.min(
    Math.max(1, Number(searchParams.get("page")) || 1),
    totalPages
  );

  const pageProducts = filteredProducts.slice(
    (safePage - 1) * PAGE_SIZE,
    Math.min(safePage * PAGE_SIZE, filteredProducts.length)
  );

  console.log(filteredProducts);
  console.log(pageProducts);

  // Keep the URL in sync if a filter reduces the number of available pages.
  useEffect(() => {
    if (requestedPage > totalPages) {
      const params = new URLSearchParams(searchParams);
      if (totalPages === 1) params.delete("page");
      else params.set("page", String(totalPages));
      setSearchParams(params, { replace: true });
    }
  }, [requestedPage, totalPages, searchParams, setSearchParams]);

  const applyFilters = () => {
    setAppliedFilters({
      minPrice,
      maxPrice,
      selectedColors: [...selectedColors],
      selectedSizes: [...selectedSizes],
      inStockOnly,
    });
    setSearchParams({});
  };

  const resetFilters = () => {
    setMinPrice(0);
    setMaxPrice(1000);
    setSelectedColors([]);
    setSelectedSizes([]);
    setInStockOnly(false);
    setAppliedFilters({
      minPrice: 0,
      maxPrice: 1000,
      selectedColors: [],
      selectedSizes: [],
      inStockOnly: false,
    });
    setSearchParams({});
  };

  const pageHref = (page: number) => {
    const params = new URLSearchParams(searchParams);
    if (page <= 1) params.delete("page");
    else params.set("page", String(page));

    const query = params.toString();
    // A relative query preserves the current collection route.
    return query ? `?${query}` : window.location.pathname;
  };

  return (
    <section
      className={`transition-colors duration-300 ${
        isDark ? "bg-[#171613]" : "bg-[#fbf9f5]"
      }`}
    >
      <div className="relative mx-auto max-w-[1600px]">

        {/* FILTER SIDEBAR - ABSOLUTE OVERLAY */}

        {showFilters && (
          <>
            {/* Optional backdrop */}
            <div
              className="fixed inset-0 z-40 bg-black/20 lg:bg-transparent"
              onClick={() => setShowFilters(false)}
            />

            <aside
              className={`
                absolute
                left-5
                top-0
                z-50
                w-[calc(100%-40px)]
                max-w-[350px]
                max-h-[80vh]
                overflow-y-auto
                border
                px-5
                py-8
                shadow-xl
                sm:left-8
                sm:w-[350px]
                sm:px-8
                lg:left-10
                ${
                  isDark
                    ? "border-[#39352d] bg-[#24221d]"
                    : "border-[#e5e5e5] bg-white"
                }
              `}
            >
              <div className="mb-8 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal
                    size={17}
                    strokeWidth={1.5}
                    className="text-[#c5a880]"
                  />

                  <h2
                    className={`font-serif text-2xl ${
                      isDark ? "text-[#f0e8da]" : "text-[#292622]"
                    }`}
                  >
                    Refine Selection
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={resetFilters}
                  className={`shrink-0 text-xs underline decoration-[#b8aa99] underline-offset-4 transition-colors hover:text-[#c5a880] ${
                    isDark ? "text-[#aaa195]" : "text-[#766d63]"
                  }`}
                >
                  Clear all
                </button>
              </div>

              <p
                className={`mb-7 text-sm font-light leading-6 ${
                  isDark ? "text-[#aaa195]" : "text-[#716960]"
                }`}
              >
                Discover pieces that reflect your personal style.
              </p>

              <div className="space-y-6">

                {/* PRICE RANGE */}

                <div
                  className={`border-b pb-6 ${
                    isDark ? "border-[#39352d]" : "border-[#e8e8e8]"
                  }`}
                >
                  <FilterHeading
                    title="PRICE RANGE"
                    open={openFilters.includes("Price")}
                    onClick={() => toggleFilter("Price")}
                    isDark={isDark}
                  />

                  {openFilters.includes("Price") && (
                    <div className="mt-5">
                      <div className="grid grid-cols-2 gap-3">

                        <div>
                          <label
                            htmlFor="min-price"
                            className={`mb-2 block text-[10px] font-medium uppercase tracking-[0.12em] ${
                              isDark ? "text-[#a99e8b]" : "text-[#82776b]"
                            }`}
                          >
                            Minimum ($)
                          </label>

                          <div
                            className={`flex items-center border focus-within:border-[#a88965] ${
                              isDark
                                ? "border-[#494337] bg-[#302d26]"
                                : "border-[#e5e0d8] bg-[#fbfaf8]"
                            }`}
                          >
                            <span className="pl-3 text-sm text-[#c5a880]">
                              $
                            </span>

                            <input
                              id="min-price"
                              type="number"
                              min={0}
                              max={maxPrice}
                              step={25}
                              value={minPrice}
                              onChange={(event) =>
                                setMinPrice(
                                  Math.max(
                                    0,
                                    Math.min(
                                      Number(event.target.value),
                                      maxPrice
                                    )
                                  )
                                )
                              }
                              className={`w-full min-w-0 bg-transparent px-2 py-3 text-sm outline-none ${
                                isDark ? "text-[#f0e8da]" : "text-[#292622]"
                              }`}
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="max-price"
                            className={`mb-2 block text-[10px] font-medium uppercase tracking-[0.12em] ${
                              isDark ? "text-[#a99e8b]" : "text-[#82776b]"
                            }`}
                          >
                            Maximum ($)
                          </label>

                          <div
                            className={`flex items-center border focus-within:border-[#a88965] ${
                              isDark
                                ? "border-[#494337] bg-[#302d26]"
                                : "border-[#e5e0d8] bg-[#fbfaf8]"
                            }`}
                          >
                            <span className="pl-3 text-sm text-[#c5a880]">
                              $
                            </span>

                            <input
                              id="max-price"
                              type="number"
                              min={minPrice}
                              max={100000}
                              step={25}
                              value={maxPrice}
                              onChange={(event) =>
                                setMaxPrice(
                                  Math.max(
                                    minPrice,
                                    Number(event.target.value)
                                  )
                                )
                              }
                              className={`w-full min-w-0 bg-transparent px-2 py-3 text-sm outline-none ${
                                isDark ? "text-[#f0e8da]" : "text-[#292622]"
                              }`}
                            />
                          </div>
                        </div>

                      </div>

                      <p
                        className={`mt-3 text-[11px] font-light ${
                          isDark ? "text-[#857c6e]" : "text-[#a0988d]"
                        }`}
                      >
                        Enter your preferred price range.
                      </p>
                    </div>
                  )}
                </div>

                {/* SIZE */}

                <div
                  className={`border-b pb-6 ${
                    isDark ? "border-[#39352d]" : "border-[#e8e8e8]"
                  }`}
                >
                  <FilterHeading
                    title="SIZE"
                    open={openFilters.includes("Size")}
                    onClick={() => toggleFilter("Size")}
                    isDark={isDark}
                  />

                  {openFilters.includes("Size") && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {sizes.map((size) => {
                        const active = selectedSizes.includes(size);

                        return (
                          <button
                            key={size}
                            type="button"
                            aria-pressed={active}
                            onClick={() =>
                              toggleValue(
                                size,
                                selectedSizes,
                                setSelectedSizes
                              )
                            }
                            className={`flex h-10 min-w-10 items-center justify-center border px-3 text-xs transition-colors ${
                              active
                                ? isDark
                                  ? "border-[#c5a880] bg-[#c5a880] text-[#171613]"
                                  : "border-[#292622] bg-[#292622] text-white"
                                : isDark
                                  ? "border-[#494337] bg-[#302d26] text-[#d0c2ab] hover:border-[#c5a880]"
                                  : "border-[#dedede] bg-white text-[#504940] hover:border-[#292622]"
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* AVAILABILITY */}

                <div
                  className={`border-b pb-6 ${
                    isDark ? "border-[#39352d]" : "border-[#e8e8e8]"
                  }`}
                >
                  <FilterHeading
                    title="AVAILABILITY"
                    open={openFilters.includes("Availability")}
                    onClick={() => toggleFilter("Availability")}
                    isDark={isDark}
                  />

                  {openFilters.includes("Availability") && (
                    <label
                      className={`mt-4 flex cursor-pointer items-center gap-3 text-sm font-light ${
                        isDark ? "text-[#d0c2ab]" : "text-[#514a42]"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={inStockOnly}
                        onChange={(event) =>
                          setInStockOnly(event.target.checked)
                        }
                        className="h-4 w-4 accent-[#a88965]"
                      />

                      In-stock pieces only
                    </label>
                  )}
                </div>

              </div>

              {/* APPLY FILTERS */}

              <button
                type="button"
                onClick={applyFilters}
                className={`mt-8 w-full px-5 py-3.5 text-xs font-medium uppercase tracking-[0.16em] transition-colors ${
                  isDark
                    ? "bg-[#c5a880] text-[#171613] hover:bg-[#d6bc96]"
                    : "bg-[#292622] text-white hover:bg-[#806b53]"
                }`}
              >
                Set filters
              </button>

            </aside>
          </>
        )}

        {/* COLLECTION AREA - ALWAYS FULL WIDTH */}

        <div
          className={`min-w-0 px-5 py-8 transition-colors duration-300 sm:px-8 lg:px-10 lg:py-10 ${
            isDark ? "bg-[#171613]" : "bg-[#fbf9f5]"
          }`}
        >

          {/* FILTER BUTTON */}

          <div className="mb-6 flex justify-start">
            <button
              type="button"
              onClick={() => setShowFilters((prev) => !prev)}
              aria-expanded={showFilters}
              className={`flex items-center gap-2 border px-5 py-3 text-xs font-medium uppercase tracking-wider transition-colors ${
                isDark
                  ? "border-[#494337] bg-[#24221d] text-[#e6dccb] hover:border-[#c5a880] hover:bg-[#302d26]"
                  : "border-[#dedede] bg-white text-[#292622] hover:bg-[#292622] hover:text-white"
              }`}
            >
              <SlidersHorizontal size={16} />
              {showFilters ? "Hide Filters" : "Filter"}
            </button>
          </div>

          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#a18c72]">
                The VASTRA Edit
              </p>

              <h2
                className={`font-serif text-2xl sm:text-3xl ${
                  isDark ? "text-[#f0e8da]" : "text-[#292622]"
                }`}
              >
                Curated Pieces
              </h2>
            </div>

            <p
              className={`pb-1 text-xs font-light sm:text-sm ${
                isDark ? "text-[#a99e8b]" : "text-[#827a71]"
              }`}
            >
              {filteredProducts.length} pieces
            </p>
          </div>

          {pageProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-5 lg:gap-x-5 lg:gap-y-10">
              {pageProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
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
                onClick={resetFilters}
                className={`mt-5 border-b border-[#b0926b] pb-1 text-sm transition-colors hover:text-[#c5a880] ${
                  isDark ? "text-[#c5a880]" : "text-[#806b53] hover:text-black"
                }`}
              >
                Clear filters
              </button>
            </div>
          )}

          {/* Numbered pagination; each page displays a different slice of products */}
          {totalPages > 1 && (
            <div
              className={`mt-14 border-t pt-8 ${
                isDark ? "border-[#39352d]" : "border-[#e7e1d8]"
              }`}
            >
              <nav
                aria-label="Collection pagination"
                className="flex flex-wrap items-center justify-center gap-2"
              >
                <Link
                  to={pageHref(Math.max(1, safePage - 1))}
                  aria-label="Previous page"
                  aria-disabled={safePage === 1}
                  onClick={(event) => {
                    if (safePage === 1) event.preventDefault();
                  }}
                  className={`flex h-10 w-10 items-center justify-center rounded-sm transition-colors ${
                    isDark
                      ? "bg-[#24221d] text-[#e6dccb] hover:bg-[#39352d]"
                      : "bg-white text-[#292622] hover:bg-[#e6e2da]"
                  } ${
                    safePage === 1 ? "pointer-events-none opacity-40" : ""
                  }`}
                >
                  <ChevronLeft size={18} strokeWidth={1.5} />
                </Link>

                {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                  (page) => (
                    <Link
                      key={page}
                      to={pageHref(page)}
                      aria-current={page === safePage ? "page" : undefined}
                      className={`flex h-10 min-w-10 items-center justify-center rounded-sm px-3 text-sm transition-colors ${
                        page === safePage
                          ? isDark
                            ? "bg-[#c5a880] text-[#171613]"
                            : "bg-[#292622] text-white"
                          : isDark
                            ? "bg-[#24221d] text-[#d0c2ab] hover:bg-[#39352d]"
                            : "bg-white text-[#292622] hover:bg-[#e6e2da]"
                      }`}
                    >
                      {page}
                    </Link>
                  ),
                )}

                <Link
                  to={pageHref(Math.min(totalPages, safePage + 1))}
                  aria-label="Next page"
                  aria-disabled={safePage === totalPages}
                  onClick={(event) => {
                    if (safePage === totalPages) event.preventDefault();
                  }}
                  className={`flex h-10 w-10 items-center justify-center rounded-sm transition-colors ${
                    isDark
                      ? "bg-[#24221d] text-[#e6dccb] hover:bg-[#39352d]"
                      : "bg-white text-[#292622] hover:bg-[#e6e2da]"
                  } ${
                    safePage === totalPages
                      ? "pointer-events-none opacity-40"
                      : ""
                  }`}
                >
                  <ChevronRight size={18} strokeWidth={1.5} />
                </Link>
              </nav>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
