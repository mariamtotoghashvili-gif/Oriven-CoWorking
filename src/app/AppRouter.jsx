import { BrowserRouter, Route, Routes } from "react-router-dom";
import { MainLayout } from "../components/layout/MainLayout";
import { HeroSection } from "../features/spaces/components/HeroSection";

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
          <Route path="/" element={<HeroSection />} />
          <Route
            path="/spaces"
            element={
              <PlaceholderSection
                title="Curated Workspaces"
                subtitle="Catalog and smart filters coming right up in Step 5."
              />
            }
          />
          <Route
            path="/spaces/:id"
            element={
              <PlaceholderSection
                title="Workspace Details & Reservation"
                subtitle="Space details and booking form coming in Steps 5 & 6."
              />
            }
          />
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
