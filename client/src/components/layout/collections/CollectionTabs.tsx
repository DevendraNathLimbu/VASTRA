
import { useRef, useState } from "react";
import { useTheme } from "../../context/ThemeContext";

interface Collection {
  name: string;
  count: number;
}

interface CollectionTabsProps {
  activeCollection?: string;
  onCollectionChange?: (collection: string) => void;
}

const collections: Collection[] = [
  { name: "All", count: 50 },
  { name: "Jackets & Blazers", count: 30 },
  { name: "Evening Gowns", count: 10 },
  { name: "Trousers & Shirts", count: 10 },
  { name: "Dresses", count: 18 },
  { name: "Knitwear", count: 12 },
  { name: "Outerwear", count: 15 },
  { name: "Accessories", count: 20 },
  { name: "New Arrivals", count: 16 },
];

export default function CollectionTabs({
  activeCollection: controlledCollection,
  onCollectionChange,
}: CollectionTabsProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [internalCollection, setInternalCollection] = useState("All");
  const scrollRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);
  const hasDragged = useRef(false);

  const activeCollection = controlledCollection ?? internalCollection;

  const selectCollection = (name: string) => {
    if (hasDragged.current) {
      hasDragged.current = false;
      return;
    }

    setInternalCollection(name);
    onCollectionChange?.(name);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;

    isDragging.current = true;
    hasDragged.current = false;
    startX.current = event.clientX;
    scrollStart.current = scrollRef.current?.scrollLeft ?? 0;
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current || !scrollRef.current) return;

    const distance = event.clientX - startX.current;

    if (Math.abs(distance) > 4) {
      hasDragged.current = true;
      scrollRef.current.scrollLeft = scrollStart.current - distance;
    }
  };

  const stopDragging = () => {
    isDragging.current = false;
  };

  return (
    <section
      className={`w-full py-5 transition-colors duration-300 sm:py-7 ${
        isDark ? "bg-[#171613] border-t-1 border-gray-700" : "bg-[#fbf9f5]"
      }`}
    >
      <div
        ref={scrollRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={stopDragging}
        onPointerCancel={stopDragging}
        onPointerLeave={stopDragging}
        onClickCapture={(event) => {
          if (hasDragged.current) {
            event.preventDefault();
            event.stopPropagation();
            hasDragged.current = false;
          }
        }}
        className={`flex w-full items-center gap-3 overflow-x-auto px-5 sm:gap-4 sm:px-8 lg:px-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          isDragging.current ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{ touchAction: "pan-x", WebkitOverflowScrolling: "touch" }}
        aria-label="Product collections"
      >
        {collections.map((collection) => {
          const isActive = activeCollection === collection.name;

          return (
            <button
              key={collection.name}
              type="button"
              onClick={() => selectCollection(collection.name)}
              aria-pressed={isActive}
              className={`flex shrink-0 items-center gap-2 rounded-sm px-3 py-2 text-sm font-medium tracking-wide transition-all duration-200 sm:px-5 sm:text-sm ${
                isActive
                  ? isDark
                    ? "bg-[#c5a880] text-[#171613] shadow-sm"
                    : "bg-[#292622] text-white shadow-sm"
                  : isDark
                    ? "bg-[#24221d] text-[#d0c2ab] hover:bg-[#302d26] hover:text-[#f0e8da]"
                    : "bg-[#efede9] text-[#393631] hover:bg-[#e2ddd5] hover:text-black"
              }`}
            >
              <span>{collection.name}</span>
              <span
                className={`text-[11px] ${
                  isActive
                    ? isDark
                      ? "text-[#171613]/65"
                      : "text-white/65"
                    : isDark
                      ? "text-[#857c6e]"
                      : "text-[#969089]"
                }`}
              >
                ({collection.count})
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
