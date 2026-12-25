
import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import type { Product } from "../types/product";
import { useTheme } from "../components/context/ThemeContext";
import SimilarItems from "../components/layout/Related items/SimilarItems";
import ScrollToTop from "../components/layout/ScrollToTop";
import { StarX } from "lucide-react";

// -----------------------------------------
// Types
// -----------------------------------------

interface ProductSelection {
  productId: number;
  color: Product["colors"][number];
  size: string;
  quantity: number;
}

interface ZoomState {
  x: number;
  y: number;
  left: number;
  top: number;
  width: number;
  height: number;
}

interface ProductDetailsPageProps {
  onAddToCart?: (selection: ProductSelection) => void;
  onBuyNow?: (selection: ProductSelection) => void;
}

// -----------------------------------------
// Main component
// -----------------------------------------

const ProductDetailsPage: React.FC<ProductDetailsPageProps> = ({
  onAddToCart,
  onBuyNow,
}) => {
  const location = useLocation();
  const navigate = useNavigate();

  const { theme } = useTheme();
  const isDark = theme === "dark";

  // Get currently selected product from ProductCard navigation
  const product = location.state?.product as Product | undefined;

  // Handle direct navigation without selected product
  if (!product) {
    return (
      <>
        <Header />
        <main
          className={`flex min-h-screen flex-col items-center justify-center px-4 ${
            isDark ? "bg-[#171613] border-t-1 border-gray-700" : "bg-white"
          }`}
        >
          <h1
            className={`text-2xl font-semibold ${
              isDark ? "text-[#f0e8da]" : "text-gray-800"
            }`}
          >
            Product Not Found
          </h1>
          <p className={isDark ? "mt-2 text-[#a99e8b]" : "mt-2 text-gray-500"}>
            Please select a product to view its details.
          </p>
          <button
            type="button"
            onClick={() => navigate("/collections")}
            className={`mt-6 px-6 py-3 text-sm font-medium transition-colors ${
              isDark
                ? "bg-[#c5a880] text-[#171613] hover:bg-[#d4b990]"
                : "bg-gray-900 text-white hover:bg-gray-700"
            }`}
          >
            Browse Collections
          </button>
        </main>
        <Footer />
      </>
    );
  }

  const [activeImage, setActiveImage] = useState(0);

  const [selectedColor, setSelectedColor] = useState<
    Product["colors"][number] | null
  >(product.colors[0] ?? null);

  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  const [zoom, setZoom] = useState<ZoomState | null>(null);
  const [message, setMessage] = useState("");

  const previewRef = useRef<HTMLDivElement>(null);

  const LENS_SIZE = 144;
  const ZOOM_LEVEL = 2.5;

  // Reset selections when a different product is loaded.
  useEffect(() => {
    setActiveImage(0);
    setSelectedColor(product.colors[0] ?? null);
    setSelectedSize(null);
    setZoom(null);
    setMessage("");
  }, [product.id]);

  // -----------------------------------------
  // Image zoom
  // -----------------------------------------

  const handleMouseMove = (
    event: React.MouseEvent<HTMLDivElement>
  ) => {
    const element = previewRef.current;
    if (!element || !product.images[activeImage]) return;

    const rect = element.getBoundingClientRect();

    const x = Math.max(
      0,
      Math.min(event.clientX - rect.left, rect.width)
    );

    const y = Math.max(
      0,
      Math.min(event.clientY - rect.top, rect.height)
    );

    const left = Math.max(
      0,
      Math.min(x - LENS_SIZE / 2, rect.width - LENS_SIZE)
    );

    const top = Math.max(
      0,
      Math.min(y - LENS_SIZE / 2, rect.height - LENS_SIZE)
    );

    setZoom({
      x,
      y,
      left,
      top,
      width: rect.width,
      height: rect.height,
    });
  };

  const handleMouseLeave = () => {
    setZoom(null);
  };

  const activeProductImage = product.images[activeImage];

  const zoomStyle: React.CSSProperties | undefined =
    zoom && activeProductImage
      ? {
          backgroundImage: `url("${activeProductImage.url}")`,
          backgroundSize: `${zoom.width * ZOOM_LEVEL}px ${
            zoom.height * ZOOM_LEVEL
          }px`,
          backgroundPosition: `${
            LENS_SIZE / 2 - zoom.x * ZOOM_LEVEL
          }px ${LENS_SIZE / 2 - zoom.y * ZOOM_LEVEL}px`,
          left: zoom.left,
          top: zoom.top,
        }
      : undefined;

  // -----------------------------------------
  // Order actions
  // -----------------------------------------

  const getSelection = (): ProductSelection | null => {
    if (!selectedColor) {
      setMessage("Please select a color.");
      return null;
    }

    if (!selectedSize) {
      setMessage("Please select a size.");
      return null;
    }

    return {
      productId: product.id,
      color: selectedColor,
      size: selectedSize,
      quantity: 1,
    };
  };

  const handleAddToCart = () => {
    const selection = getSelection();
    if (!selection) return;

    onAddToCart?.(selection);
    setMessage("Product added to cart successfully.");
  };

  const handleBuyNow = () => {
    const selection = getSelection();
    if (!selection) return;

    onBuyNow?.(selection);
  };

  // -----------------------------------------
  // Render
  // -----------------------------------------

  return (
    <>
      <Header />

      <main
        className={`min-h-screen px-4 py-8 sm:px-8 lg:px-16 lg:py-12 ${
          isDark ? "bg-[#171613] border-t-1 border-gray-700" : "bg-white"
        }`}
      >
        {/* PRODUCT FIRST ROW */}

        <section className="mx-auto grid h-auto max-w-7xl grid-cols-1 items-start gap-10 lg:grid-cols-[3fr_2fr] lg:gap-14">

          {/* PRODUCT IMAGE SECTION */}

          <div className="flex min-w-0 items-center gap-3 sm:gap-5">

            {/* Vertical thumbnails */}

            <div className="flex shrink-0 flex-col items-center justify-center gap-3 sm:gap-4">
              {product.images.map((image, index) => (
                <button
                  key={image.id}
                  type="button"
                  onClick={() => {
                    setActiveImage(index);
                    setZoom(null);
                  }}
                  aria-label={`View image ${index + 1}`}
                  aria-pressed={activeImage === index}
                  className={`h-14 w-14 overflow-hidden rounded-md border-2 transition-all duration-200 sm:h-16 sm:w-16 ${
                    isDark ? "bg-[#24221d]" : "bg-gray-50"
                  } ${
                    activeImage === index
                      ? "border-[#c5a880]"
                      : isDark
                        ? "border-transparent hover:border-[#71634e]"
                        : "border-transparent hover:border-gray-300"
                  }`}
                >
                  <div
                    className="h-full w-full bg-contain bg-center bg-no-repeat"
                    style={{
                      backgroundImage: `url("${image.url}")`,
                    }}
                  />
                </button>
              ))}
            </div>

            {/* Main image preview */}

            <div
              ref={previewRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className={`relative aspect-[3.5/4] min-w-0 flex-1 cursor-crosshair overflow-hidden rounded-lg ${
                isDark ? "bg-[#24221d]" : "bg-gray-50"
              }`}
            >
              {activeProductImage && (
                <div
                  className="absolute inset-0 bg-contain bg-center bg-no-repeat"
                  style={{
                    backgroundImage: `url("${activeProductImage.url}")`,
                  }}
                  role="img"
                  aria-label={activeProductImage.alt || product.title}
                />
              )}

              {/* Cursor-following zoom lens */}

              {zoom && activeProductImage && (
                <div
                  className={`pointer-events-none absolute z-20 hidden overflow-hidden rounded-md shadow-xl md:block ${
                    isDark ? "border border-[#71634e]" : "border border-gray-300"
                  }`}
                  style={{
                    ...zoomStyle,
                    width: LENS_SIZE,
                    height: LENS_SIZE,
                    backgroundRepeat: "no-repeat",
                  }}
                />
              )}
            </div>
          </div>

          {/* PRODUCT INFORMATION */}

          <div className="flex flex-col pt-2">

            {/* Product title */}

            <h1
              className={`text-2xl font-bold leading-snug sm:text-3xl ${
                isDark ? "text-[#f0e8da]" : "text-black"
              }`}
            >
              {product.title}
            </h1>

            {/* Sold count */}

            <p className={`mt-2 text-lg ${isDark ? "text-[#a99e8b]" : "text-gray-400"}`}>
              {product.soldCount} sold
            </p>

            <div className={`my-6 border-t ${isDark ? "border-[#38342c]" : "border-gray-200"}`} />

            {/* Colors */}

            <div>
              <h2
                className={`text-xl font-semibold tracking-wide ${
                  isDark ? "text-[#e6dccb]" : "text-gray-800"
                }`}
              >
                COLOR
              </h2>

              <div className="mt-4 flex flex-wrap items-center gap-4">
                {product.colors.map((color) => (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() => {
                      setSelectedColor(color);
                      setMessage("");
                    }}
                    title={color.name}
                    aria-label={`Select ${color.name}`}
                    aria-pressed={selectedColor?.id === color.id}
                    className={`flex h-8 w-8 items-center justify-center rounded-full border-2 p-0.5 transition-all ${
                      selectedColor?.id === color.id
                        ? "border-[#c5a880]"
                        : isDark
                          ? "border-transparent hover:border-[#71634e]"
                          : "border-transparent hover:border-gray-300"
                    }`}
                  >
                    <span
                      className="h-full w-full rounded-full border border-black/10"
                      style={{ backgroundColor: color.hex }}
                    />
                  </button>
                ))}
              </div>

              {selectedColor && (
                <p className={`mt-2 text-md ${isDark ? "text-[#a99e8b]" : "text-gray-400"}`}>
                  Selected: {selectedColor.name}
                </p>
              )}
            </div>

            {/* Sizes */}

            <div className="mt-7">
              <h2
                className={`text-xl font-semibold tracking-wide ${
                  isDark ? "text-[#e6dccb]" : "text-gray-800"
                }`}
              >
                SIZES
              </h2>

              <div className="mt-4 flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => {
                      setSelectedSize(size);
                      setMessage("");
                    }}
                    aria-pressed={selectedSize === size}
                    className={`flex h-10 min-w-10 items-center justify-center rounded-sm px-3 text-sm font-medium transition-all ${
                      selectedSize === size
                        ? isDark
                          ? "bg-[#c5a880] text-[#171613]"
                          : "bg-gray-800 text-white"
                        : isDark
                          ? "bg-[#302d26] text-[#e6dccb] hover:bg-[#403a30]"
                          : "bg-gray-100 text-gray-800 hover:bg-gray-200"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}

            <div className="mt-8">
              <p
                className={`text-3xl font-medium ${
                  isDark ? "text-[#e5c99b]" : "text-gray-900"
                }`}
              >
                RS. {product.price.toLocaleString("en-IN")}
              </p>
            </div>

            {/* Action buttons */}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleAddToCart}
                className={`flex-1 rounded-sm border px-5 py-3 text-sm font-medium transition-colors active:scale-[0.98] ${
                  isDark
                    ? "border-[#c5a880] bg-transparent text-[#e6dccb] hover:bg-[#302d26]"
                    : "border-gray-800 bg-white text-gray-900 hover:bg-gray-100"
                }`}
              >
                Add to Cart
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                className={`flex-1 rounded-sm px-5 py-3 text-sm font-medium transition-colors active:scale-[0.98] ${
                  isDark
                    ? "bg-[#c5a880] text-[#171613] hover:bg-[#d4b990]"
                    : "bg-gray-900 text-white hover:bg-gray-700"
                }`}
              >
                Buy Now
              </button>
            </div>

            {/* Stock status */}

            {product.inStock ? (
              <h2 className="mt-5 inline-flex items-center gap-2 rounded-lg border border-green-500/20 bg-green-500/10 px-4 py-2.5 text-lg font-semibold text-green-400 shadow-sm">
                <span className="h-2.5 w-2.5 rounded-full bg-green-400"></span>
                In Stock
              </h2>
            ) : (
              <h2 className="mt-5 inline-flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-2.5 text-lg font-semibold text-red-400 shadow-sm">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400"></span>
                Out of Stock
              </h2>
            )}

            {/* Validation / action message */}

            {message && (
              <p
                role="status"
                className={`mt-4 text-sm ${
                  isDark ? "text-[#c5a880]" : "text-gray-500"
                }`}
              >
                {message}
              </p>
            )}
          </div>
        </section>

        {/* PRODUCT DETAILS SECTION */}

        <section
          className={`mx-auto mt-16 max-w-7xl border-t pt-8 ${
            isDark ? "border-[#38342c]" : "border-gray-200"
          }`}
        >
          <div className="max-w-3xl">
            <h2 className={`text-base font-semibold ${isDark ? "text-[#a99e8b]" : "text-gray-400"}`}>
              Product Details
            </h2>

            <p
              className={`mt-4 text-sm leading-7 ${
                isDark ? "text-[#c8bdab]" : "text-gray-600"
              }`}
            >
              {product.description}
            </p>
          </div>
        </section>

      </main>

      {/* Similar Items */}
        <SimilarItems/>  

      <Footer />
      <ScrollToTop/>
    </>
  );
};

export default ProductDetailsPage;
