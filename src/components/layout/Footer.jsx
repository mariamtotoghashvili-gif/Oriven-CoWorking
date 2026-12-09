import { Link } from "react-router-dom";
import { Clock, Leaf, Mail, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-gold/25 bg-emerald-deep text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <Leaf className="h-5 w-5 text-gold" />
            <span className="font-display text-2xl font-bold tracking-wider text-white">
              ORIVEN
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
            Architectural biophilic workspaces crafted for founders, studios, and deep thinkers.
            Where botanical calm meets golden-standard hospitality.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Explore
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/spaces" className="transition hover:text-gold-light">
                Private Suites & Desks
              </Link>
            </li>
            <li>
              <Link to="/memberships" className="transition hover:text-gold-light">
                Membership Tiers
              </Link>
            </li>
            <li>
              <Link to="/bookings" className="transition hover:text-gold-light">
                Manage Reservations
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Sanctuary Details
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            <li className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-gold" />
              <span>24 Botanical Avenue, Vake District</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 text-gold" />
              <span>Mon – Sun: 07:00 – 23:00 (24/7 Members)</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-gold" />
              <span>concierge@oriven.co</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} Oriven Boutique Co-Working. All rights reserved.
      </div>
    </footer>
  );
}