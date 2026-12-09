import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, MapPin, Shield, Star, Users } from "lucide-react";
import { useOrivenStore } from "../../../app/useOrivenStore";

export function SpaceDetailsPage() {
  const { id } = useParams();
  const spaces = useOrivenStore((state) => state.spaces);
  const isLoading = useOrivenStore((state) => state.isLoading);

  const space = spaces.find((item) => String(item.id) === String(id));

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center text-emerald-muted">
        Loading workspace details...
      </div>
    );
  }

  if (!space) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h2 className="font-display text-3xl font-bold text-emerald-deep">
          Workspace not found
        </h2>
        <p className="mt-2 text-sm text-emerald-muted">
          The workspace you requested may have been moved or is unavailable.
        </p>
        <Link
          to="/spaces"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-deep px-6 py-3 text-xs font-semibold text-gold"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Catalog</span>
        </Link>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        to="/spaces"
        className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-rich transition hover:text-gold-dark"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to All Workspaces</span>
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-12">
        {/* Left: Image & Full Specs */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-gold/35 bg-emerald-deep shadow-luxury">
            <img
              src={space.image}
              alt={space.name}
              className="h-[380px] w-full object-cover sm:h-[440px]"
            />
          </div>

          <div className="mt-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-gold-soft px-3.5 py-1 text-xs font-semibold text-gold-dark">
                {space.category}
              </span>
              <span className="flex items-center gap-1 text-xs font-medium text-emerald-muted">
                <MapPin className="h-3.5 w-3.5 text-gold-dark" />
                {space.floor}
              </span>
              <span className="flex items-center gap-1 text-xs font-semibold text-emerald-deep">
                <Star className="h-3.5 w-3.5 fill-gold text-gold" />
                {space.rating} Rating
              </span>
            </div>

            <h1 className="mt-3 font-display text-4xl font-bold text-emerald-deep sm:text-5xl">
              {space.name}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-emerald-muted">
              {space.description}
            </p>

            {/* Key Metrics */}
            <div className="mt-7 grid grid-cols-2 gap-4 rounded-2xl border border-sage-border bg-white p-5 sm:grid-cols-3">
              <div>
                <p className="text-xs text-emerald-muted">Capacity</p>
                <p className="mt-1 flex items-center gap-1.5 text-base font-bold text-emerald-deep">
                  <Users className="h-4 w-4 text-gold-dark" />
                  Up to {space.capacity}
                </p>
              </div>
              <div>
                <p className="text-xs text-emerald-muted">Daily Rate</p>
                <p className="mt-1 text-base font-bold text-emerald-deep">
                  ${space.pricePerDay} <span className="text-xs font-normal">/ day</span>
                </p>
              </div>
              <div>
                <p className="text-xs text-emerald-muted">Access</p>
                <p className="mt-1 flex items-center gap-1.5 text-base font-bold text-emerald-deep">
                  <Shield className="h-4 w-4 text-gold-dark" />
                  Instant Pass
                </p>
              </div>
            </div>

            {/* Amenities */}
            <div className="mt-8">
              <h2 className="font-display text-2xl font-bold text-emerald-deep">
                Included Sanctuary Amenities
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {space.amenities.map((amenity) => (
                  <div
                    key={amenity}
                    className="flex items-center gap-2.5 rounded-xl border border-sage-border bg-white px-4 py-3 text-sm font-medium text-emerald-deep"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-dark" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Booking Form Panel (Hooked up in Step 6) */}
        <div className="lg:col-span-5">
          <div className="sticky top-28 rounded-2xl border border-gold/40 bg-emerald-deep p-7 text-white shadow-luxury">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Instant Reservation
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-white">
              ${space.pricePerDay}{" "}
              <span className="font-sans text-sm font-normal text-white/70">/ day</span>
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-white/75">
              Reservation form with Yup validation is being added in Step 6.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}