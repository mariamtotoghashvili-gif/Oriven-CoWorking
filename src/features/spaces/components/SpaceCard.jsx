import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin, Star, Users } from "lucide-react";

export function SpaceCard({ space }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-sage-border bg-white shadow-luxury transition-all duration-300 hover:-translate-y-1 hover:border-gold/60">
      {/* Image & Category Badge */}
      <div className="relative h-56 overflow-hidden bg-emerald-deep">
        <img
          src={space.image}
          alt={space.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-deep/70 via-transparent to-transparent" />

        <span className="absolute left-4 top-4 rounded-full border border-gold/50 bg-emerald-deep/90 px-3 py-1 text-xs font-semibold tracking-wide text-gold-light backdrop-blur-sm">
          {space.category}
        </span>

        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
          <span className="flex items-center gap-1 text-xs text-white/90">
            <MapPin className="h-3.5 w-3.5 text-gold" />
            {space.floor}
          </span>
          <span className="flex items-center gap-1 rounded-full bg-emerald-deep/85 px-2.5 py-0.5 text-xs font-semibold text-gold">
            <Star className="h-3.5 w-3.5 fill-gold text-gold" />
            {space.rating}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-2xl font-bold text-emerald-deep transition-colors group-hover:text-emerald-rich">
            {space.name}
          </h3>
        </div>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-emerald-muted">
          {space.description}
        </p>

        {/* Amenities Pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {space.amenities.slice(0, 3).map((amenity) => (
            <span
              key={amenity}
              className="rounded-md bg-sage-surface px-2.5 py-1 text-xs font-medium text-emerald-rich"
            >
              {amenity}
            </span>
          ))}
          {space.amenities.length > 3 && (
            <span className="rounded-md bg-gold-soft px-2.5 py-1 text-xs font-medium text-gold-dark">
              +{space.amenities.length - 3} more
            </span>
          )}
        </div>

        {/* Footer: Capacity, Price & CTA */}
        <div className="mt-auto flex items-center justify-between border-t border-sage-border pt-5">
          <div>
            <div className="flex items-center gap-1.5 text-xs text-emerald-muted">
              <Users className="h-3.5 w-3.5 text-gold-dark" />
              <span>Up to {space.capacity} {space.capacity === 1 ? "person" : "people"}</span>
            </div>
            <p className="mt-0.5 text-lg font-bold text-emerald-deep">
              ${space.pricePerDay}
              <span className="text-xs font-normal text-emerald-muted"> / day</span>
            </p>
          </div>

          <Link
            to={`/spaces/${space.id}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-emerald-deep px-4 py-2.5 text-xs font-semibold text-gold-light transition hover:bg-gold hover:text-emerald-deep"
          >
            <span>Reserve</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}