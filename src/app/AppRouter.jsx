import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { MainLayout } from "../components/layout/MainLayout";
import { HeroSection } from "../features/spaces/components/HeroSection";
import { SpacesPage } from "../features/spaces/components/SpacesPage";
import { SpaceDetailsPage } from "../features/spaces/components/SpaceDetailsPage";
import { SpaceCard } from "../features/spaces/components/SpaceCard";
import { useOrivenStore } from "./useOrivenStore";

function HomePage() {
  const spaces = useOrivenStore((state) => state.spaces);
  const featuredSpaces = spaces.filter((s) => s.featured).slice(0, 3);

  return (
    <>
      <HeroSection />
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
              Signature Collection
            </span>
            <h2 className="mt-2 font-display text-4xl font-bold text-emerald-deep">
              Featured Sanctuaries
            </h2>
          </div>
          <Link
            to="/spaces"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-deep transition hover:text-gold-dark"
          >
            <span>View All {spaces.length} Spaces</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredSpaces.map((space) => (
            <SpaceCard key={space.id} space={space} />
          ))}
        </div>
      </section>
    </>
  );
}

function PlaceholderSection({ title, subtitle }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
        Oriven Sanctuary
      </span>
      <h1 className="mt-3 font-display text-4xl font-bold text-emerald-deep">{title}</h1>
      <p className="mx-auto mt-3 max-w-xl text-sm text-emerald-muted">{subtitle}</p>
    </section>
  );
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/spaces" element={<SpacesPage />} />
          <Route path="/spaces/:id" element={<SpaceDetailsPage />} />
          <Route
            path="/bookings"
            element={
              <PlaceholderSection
                title="My Reservations"
                subtitle="Your active bookings list coming in Step 6."
              />
            }
          />
          <Route
            path="/memberships"
            element={
              <PlaceholderSection
                title="Membership Plans & Private Tours"
                subtitle="Membership tiers and tour booking form coming in Step 7."
              />
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}