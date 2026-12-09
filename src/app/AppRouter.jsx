import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MainLayout } from "../components/layout/MainLayout";
import { HeroSection } from "../features/spaces/components/HeroSection";
import { SpacesPage } from "../features/spaces/components/SpacesPage";
import { SpaceDetailsPage } from "../features/spaces/components/SpaceDetailsPage";
import { SpaceCard } from "../features/spaces/components/SpaceCard";
import { BookingsPage } from "../features/bookings/components/BookingsPage";
import { MembershipsPage } from "../features/membership/components/MembershipsPage";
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

function NotFoundPage() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-28 text-center">
      <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-dark">
        404 • Sanctuary Not Found
      </span>
      <h1 className="mt-3 font-display text-5xl font-bold text-emerald-deep">
        You’ve Wandered Off the Path
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm text-emerald-muted">
        The page you are looking for does not exist or has been relocated.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-emerald-deep px-6 py-3 text-xs font-semibold text-gold transition hover:bg-gold hover:text-emerald-deep"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Return to Oriven Home</span>
      </Link>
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
          <Route path="/bookings" element={<BookingsPage />} />
          <Route path="/memberships" element={<MembershipsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}