import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import { useOrivenStore } from "../../../app/useOrivenStore";

const CATEGORIES = ["All", "Private Office", "Dedicated Desk", "Hot Desk", "Meeting Room"];
const CAPACITIES = [
  { label: "Any Size", value: 1 },
  { label: "2+ People", value: 2 },
  { label: "4+ People", value: 4 },
  { label: "6+ People", value: 6 },
];

export function SpaceFilters({ totalResults }) {
  const filters = useOrivenStore((state) => state.filters);
  const setFilter = useOrivenStore((state) => state.setFilter);
  const resetFilters = useOrivenStore((state) => state.resetFilters);

  return (
    <div className="rounded-2xl border border-sage-border bg-white p-6 shadow-luxury">
      {/* Top Row: Category Tabs & Reset */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-sage-border pb-5">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = filters.category === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter("category", category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? "bg-emerald-deep text-gold shadow-sm"
                    : "bg-sage-surface text-emerald-rich hover:bg-gold-soft hover:text-emerald-deep"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          <span className="text-xs font-medium text-emerald-muted">
            Showing <strong className="text-emerald-deep">{totalResults}</strong> spaces
          </span>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sage-border px-3 py-1.5 text-xs font-medium text-emerald-rich transition hover:border-gold hover:text-gold-dark"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Bottom Row: Search, Max Price, Min Capacity */}
      <div className="mt-5 grid gap-5 md:grid-cols-3">
        {/* Search Input */}
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-emerald-muted">
            Search Sanctuary
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-muted" />
            <input
              type="text"
              value={filters.search}
              onChange={(e) => setFilter("search", e.target.value)}
              placeholder="Suite name, amenity, floor..."
              className="w-full rounded-xl border border-sage-border bg-sage-mist py-2.5 pl-10 pr-4 text-sm text-emerald-deep outline-none transition focus:border-gold focus:bg-white"
            />
          </div>
        </div>

        {/* Max Price Slider */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-muted">
              <SlidersHorizontal className="h-3.5 w-3.5 text-gold-dark" />
              <span>Max Daily Rate</span>
            </label>
            <span className="rounded-md bg-gold-soft px-2 py-0.5 text-xs font-bold text-gold-dark">
              ${filters.maxPrice} / day
            </span>
          </div>
          <input
            type="range"
            min="35"
            max="250"
            step="5"
            value={filters.maxPrice}
            onChange={(e) => setFilter("maxPrice", Number(e.target.value))}
            className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-sage-surface accent-gold"
          />
          <div className="mt-1 flex justify-between text-[11px] text-emerald-muted">
            <span>$35</span>
            <span>$250</span>
          </div>
        </div>

        {/* Capacity Filter */}
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-emerald-muted">
            Team Size
          </label>
          <select
            value={filters.minCapacity}
            onChange={(e) => setFilter("minCapacity", Number(e.target.value))}
            className="w-full rounded-xl border border-sage-border bg-sage-mist px-3.5 py-2.5 text-sm font-medium text-emerald-deep outline-none transition focus:border-gold focus:bg-white"
          >
            {CAPACITIES.map((cap) => (
              <option key={cap.value} value={cap.value}>
                {cap.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}