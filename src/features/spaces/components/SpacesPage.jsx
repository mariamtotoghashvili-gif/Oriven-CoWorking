import { useMemo } from "react";
import { Leaf } from "lucide-react";
import { useOrivenStore } from "../../../app/useOrivenStore";
import { SpaceFilters } from "./SpaceFilters";
import { SpaceCard } from "./SpaceCard";

export function SpacesPage() {
  const spaces = useOrivenStore((state) => state.spaces);
  const filters = useOrivenStore((state) => state.filters);
  const isLoading = useOrivenStore((state) => state.isLoading);
  const resetFilters = useOrivenStore((state) => state.resetFilters);

  const filteredSpaces = useMemo(() => {
    return spaces.filter((space) => {
      const matchesCategory =
        filters.category === "All" || space.category === filters.category;
      const matchesPrice = space.pricePerDay <= filters.maxPrice;
      const matchesCapacity = space.capacity >= filters.minCapacity;

      const query = filters.search.trim().toLowerCase();
      const matchesSearch =
        !query ||
        space.name.toLowerCase().includes(query) ||
        space.description.toLowerCase().includes(query) ||
        space.floor.toLowerCase().includes(query) ||
        space.amenities.some((item) => item.toLowerCase().includes(query));

      return matchesCategory && matchesPrice && matchesCapacity && matchesSearch;
    });
  }, [spaces, filters]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      {/* Section Heading */}
      <div className="mb-10 max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
          Architectural Workspaces
        </span>
        <h1 className="mt-2 font-display text-4xl font-bold text-emerald-deep sm:text-5xl">
          Find Your Ideal Sanctuary
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-emerald-muted sm:text-base">
          Filter across sound-insulated executive suites, sun-drenched atrium hot desks, and
          executive boardrooms.
        </p>
      </div>

      {/* Filters */}
      <SpaceFilters totalResults={filteredSpaces.length} />

      {/* Grid */}
      {isLoading ? (
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-96 animate-pulse rounded-2xl bg-sage-surface" />
          ))}
        </div>
      ) : filteredSpaces.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-sage-border bg-white p-14 text-center">
          <Leaf className="mx-auto h-10 w-10 text-gold" />
          <h3 className="mt-4 font-display text-2xl font-bold text-emerald-deep">
            No matching workspaces found
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm text-emerald-muted">
            Try expanding your daily budget or clearing your current search filters.
          </p>
          <button
            onClick={resetFilters}
            className="mt-6 rounded-full bg-emerald-deep px-6 py-2.5 text-xs font-semibold text-gold transition hover:bg-gold hover:text-emerald-deep"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredSpaces.map((space) => (
            <SpaceCard key={space.id} space={space} />
          ))}
        </div>
      )}
    </section>
  );
}