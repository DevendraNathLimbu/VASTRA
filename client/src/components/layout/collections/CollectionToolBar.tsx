import { useEffect, useRef, useState } from "react";
import {
  ArrowDownAZ,
  ArrowDownWideNarrow,
  Check,
  ChevronDown,
  Clock3,
  Flame,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

export type SortOption =
  | "featured"
  | "latest"
  | "alphabetical-asc"
  | "alphabetical-desc"
  | "price-low-high"
  | "price-high-low"
  | "best-selling";

interface CollectionToolbarProps {
  sortBy?: SortOption;
  onSortChange?: (option: SortOption) => void;
  onFilterClick?: () => void;
}

const sortOptions: {
  label: string;
  description: string;
  value: SortOption;
  icon: typeof Sparkles;
}[] = [
  {
    label: "Featured",
    description: "Our curated selection",
    value: "featured",
    icon: Sparkles,
  },
  {
    label: "Latest arrivals",
    description: "Newest pieces first",
    value: "latest",
    icon: Clock3,
  },
  {
    label: "Best selling",
    description: "Most loved pieces",
    value: "best-selling",
    icon: Flame,
  },
  {
    label: "Alphabetically, A–Z",
    description: "Product name ascending",
    value: "alphabetical-asc",
    icon: ArrowDownAZ,
  },
  {
    label: "Alphabetically, Z–A",
    description: "Product name descending",
    value: "alphabetical-desc",
    icon: ArrowDownAZ,
  },
  {
    label: "Price: low to high",
    description: "Lowest price first",
    value: "price-low-high",
    icon: TrendingUp,
  },
  {
    label: "Price: high to low",
    description: "Highest price first",
    value: "price-high-low",
    icon: ArrowDownWideNarrow,
  },
];

export default function CollectionToolbar({
  sortBy = "featured",
  onSortChange,
  onFilterClick,
}: CollectionToolbarProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedOption =
    sortOptions.find((option) => option.value === sortBy) ?? sortOptions[0];

  useEffect(() => {
    const handleOutsideClick = (event: PointerEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const selectOption = (value: SortOption) => {
    onSortChange?.(value);
    setOpen(false);
  };

  return (
    <section
      className={`w-full px-5 pb-5 pt-2 sm:px-8 sm:pb-7 lg:px-12 ${
        isDark ? "bg-[#171613]" : "bg-[#fbf9f5]"
      }`}
    >
      <div
        className={`flex items-center justify-between gap-4 border-b pb-5 ${
          isDark ? "border-[#38342c]" : "border-[#e8e3dc]"
        }`}
      >
        {/* Filter: plain text with icon, not a button */}
        <button
          type="button"
          onClick={onFilterClick}
          className={`group inline-flex items-center gap-2 text-sm font-medium tracking-wide transition-colors hover:text-[#c5a880] ${
            isDark ? "text-[#e6dccb]" : "text-[#393631]"
          }`}
          aria-label="Open product filters"
        >
          <SlidersHorizontal
            size={17}
            strokeWidth={1.5}
            className="transition-transform duration-200 group-hover:-rotate-12"
          />
          <span>Filter</span>
        </button>

        {/* Sort dropdown */}
        <div ref={dropdownRef} className="relative">
          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            aria-haspopup="listbox"
            aria-expanded={open}
            className={`inline-flex items-center gap-2 border-b py-2 text-sm transition-colors duration-200 ${
              open
                ? "border-[#c5a880] text-[#c5a880]"
                : isDark
                  ? "border-transparent text-[#e6dccb] hover:border-[#c5a880] hover:text-[#c5a880]"
                  : "border-transparent text-[#393631] hover:border-[#c5a880] hover:text-[#8e704d]"
            }`}
          >
            <ArrowDownWideNarrow size={17} strokeWidth={1.5} />

            <span className={isDark ? "text-[#a99e8b]" : "text-[#89837d]"}>
              Sort by:
            </span>

            <span className="font-medium">{selectedOption.label}</span>

            <ChevronDown
              size={15}
              strokeWidth={1.5}
              className={`ml-1 transition-transform duration-200 ${
                open ? "rotate-180" : ""
              }`}
            />
          </button>

          {open && (
            <div
              role="listbox"
              aria-label="Sort products by"
              className={`absolute right-0 top-full z-40 mt-3 w-[min(300px,calc(100vw-40px))] overflow-hidden rounded-md border p-2 shadow-[0_12px_40px_rgba(0,0,0,0.25)] ${
                isDark
                  ? "border-[#403a30] bg-[#24221d]"
                  : "border-[#e9e3da] bg-[#fffefa] shadow-[0_12px_40px_rgba(41,38,34,0.12)]"
              }`}
            >
              <div className="px-3 pb-2 pt-2">
                <p
                  className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${
                    isDark ? "text-[#a99e8b]" : "text-[#a0988e]"
                  }`}
                >
                  Arrange your collection
                </p>
              </div>

              <div
                className={`h-px ${
                  isDark ? "bg-[#403a30]" : "bg-[#eee9e2]"
                }`}
              />

              <div className="mt-2 space-y-1">
                {sortOptions.map((option) => {
                  const Icon = option.icon;
                  const selected = option.value === sortBy;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => selectOption(option.value)}
                      className={`flex w-full items-center gap-3 rounded-sm px-3 py-2.5 text-left transition-colors ${
                        selected
                          ? isDark
                            ? "bg-[#383329] text-[#f0e8da]"
                            : "bg-[#f0ebe3] text-[#292622]"
                          : isDark
                            ? "text-[#c8bdab] hover:bg-[#302d26]"
                            : "text-[#5f5952] hover:bg-[#f7f4ef]"
                      }`}
                    >
                      <Icon
                        size={17}
                        strokeWidth={1.5}
                        className={
                          selected
                            ? "text-[#c5a880]"
                            : isDark
                              ? "text-[#928675]"
                              : "text-[#989087]"
                        }
                      />

                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium">
                          {option.label}
                        </span>

                        <span
                          className={`mt-0.5 block text-xs font-light ${
                            isDark ? "text-[#a99e8b]" : "text-[#969089]"
                          }`}
                        >
                          {option.description}
                        </span>
                      </span>

                      {selected && (
                        <Check
                          size={16}
                          strokeWidth={1.8}
                          className="shrink-0 text-[#c5a880]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}