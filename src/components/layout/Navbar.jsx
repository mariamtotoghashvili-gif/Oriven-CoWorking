import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { CalendarCheck, Leaf, Menu, X } from "lucide-react";
import { useOrivenStore } from "../../app/useOrivenStore";

const NAV_ITEMS = [
  { to: "/", label: "Home" },
  { to: "/spaces", label: "Workspaces" },
  { to: "/memberships", label: "Memberships" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const bookingsCount = useOrivenStore((state) => state.bookings.length);

  const linkClass = ({ isActive }) =>
    `text-sm font-medium tracking-wide transition-colors ${
      isActive ? "text-gold" : "text-white/85 hover:text-gold-light"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-gold/20 bg-emerald-deep/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link to="/" className="group flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold/50 bg-emerald-rich text-gold shadow-gold transition group-hover:bg-gold group-hover:text-emerald-deep">
            <Leaf className="h-5 w-5" />
          </div>
          <div>
            <span className="font-display text-2xl font-bold tracking-wider text-white">
              ORIVEN
            </span>
            <span className="block text-[10px] uppercase tracking-[0.25em] text-gold-light">
              Biophilic Sanctuary
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === "/"} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-4 md:flex">
          <NavLink
            to="/bookings"
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
                isActive
                  ? "border-gold bg-gold text-emerald-deep"
                  : "border-gold/40 bg-emerald-rich/70 text-white hover:border-gold hover:text-gold-light"
              }`
            }
          >
            <CalendarCheck className="h-4 w-4" />
            <span>My Bookings</span>
            <span className="ml-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-gold px-1.5 text-xs font-bold text-emerald-deep">
              {bookingsCount}
            </span>
          </NavLink>

          <Link
            to="/spaces"
            className="rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-emerald-deep shadow-gold transition hover:bg-gold-light"
          >
            Book a Space
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
          className="rounded-lg border border-gold/30 p-2 text-gold md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-gold/20 bg-emerald-deep px-4 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setMobileOpen(false)}
                className={linkClass}
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/bookings"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between rounded-xl border border-gold/30 bg-emerald-rich px-4 py-2.5 text-sm font-medium text-white"
            >
              <span>My Bookings</span>
              <span className="rounded-full bg-gold px-2 py-0.5 text-xs font-bold text-emerald-deep">
                {bookingsCount}
              </span>
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}