import { Link } from "react-router-dom";
import { Calendar, CheckCircle2, Clock, Sparkles, Trash2, Users } from "lucide-react";
import { useOrivenStore } from "../../../app/useOrivenStore";

export function BookingsPage() {
  const bookings = useOrivenStore((state) => state.bookings);
  const cancelBooking = useOrivenStore((state) => state.cancelBooking);
  const isLoading = useOrivenStore((state) => state.isLoading);

  const totalInvested = bookings.reduce((sum, item) => sum + Number(item.totalPrice || 0), 0);

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      {/* Header & Summary */}
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-sage-border pb-8">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
            Member Dashboard
          </span>
          <h1 className="mt-2 font-display text-4xl font-bold text-emerald-deep sm:text-5xl">
            My Reservations
          </h1>
          <p className="mt-2 text-sm text-emerald-muted">
            Manage your upcoming workspace passes, suite dates, and concierge requests.
          </p>
        </div>

        <div className="flex items-center gap-4 rounded-2xl border border-gold/40 bg-emerald-deep px-6 py-4 text-white shadow-luxury">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-gold-light">Active Passes</p>
            <p className="font-display text-2xl font-bold text-white">{bookings.length}</p>
          </div>
          <div className="h-8 w-px bg-white/15" />
          <div>
            <p className="text-[11px] uppercase tracking-wider text-gold-light">Total Reserved</p>
            <p className="font-display text-2xl font-bold text-gold">${totalInvested}</p>
          </div>
        </div>
      </div>

      {/* Bookings List */}
      {isLoading ? (
        <div className="mt-10 space-y-4">
          {[1, 2].map((n) => (
            <div key={n} className="h-36 animate-pulse rounded-2xl bg-sage-surface" />
          ))}
        </div>
      ) : bookings.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-sage-border bg-white p-14 text-center shadow-luxury">
          <Sparkles className="mx-auto h-10 w-10 text-gold" />
          <h2 className="mt-4 font-display text-3xl font-bold text-emerald-deep">
            No active reservations yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-emerald-muted">
            Reserve a sun-drenched hot desk, private executive suite, or boardroom for your next
            deep-work session.
          </p>
          <Link
            to="/spaces"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 text-xs font-bold text-emerald-deep shadow-gold transition hover:bg-gold-light"
          >
            Browse Workspaces
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {bookings.map((booking) => (
            <article
              key={booking.id}
              className="flex flex-col justify-between rounded-2xl border border-sage-border bg-white p-6 shadow-luxury transition hover:border-gold/50"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-soft px-3 py-1 text-xs font-semibold text-gold-dark">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {booking.status || "Confirmed"}
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-bold text-emerald-deep">
                      {booking.spaceName}
                    </h3>
                  </div>

                  <p className="font-display text-2xl font-bold text-emerald-deep">
                    ${booking.totalPrice}
                  </p>
                </div>

                <p className="mt-1 text-xs text-emerald-muted">
                  Reserved by <strong className="text-emerald-deep">{booking.fullName}</strong> (
                  {booking.email})
                </p>

                {/* Metadata Grid */}
                <div className="mt-5 grid grid-cols-3 gap-3 rounded-xl bg-sage-mist p-3.5 text-xs">
                  <div>
                    <span className="flex items-center gap-1 text-emerald-muted">
                      <Calendar className="h-3.5 w-3.5 text-gold-dark" />
                      Date
                    </span>
                    <p className="mt-1 font-semibold text-emerald-deep">{booking.date}</p>
                  </div>
                  <div>
                    <span className="flex items-center gap-1 text-emerald-muted">
                      <Clock className="h-3.5 w-3.5 text-gold-dark" />
                      Duration
                    </span>
                    <p className="mt-1 font-semibold text-emerald-deep">
                      {booking.days} {Number(booking.days) === 1 ? "Day" : "Days"}
                    </p>
                  </div>
                  <div>
                    <span className="flex items-center gap-1 text-emerald-muted">
                      <Users className="h-3.5 w-3.5 text-gold-dark" />
                      Guests
                    </span>
                    <p className="mt-1 font-semibold text-emerald-deep">
                      {booking.guests} {Number(booking.guests) === 1 ? "Guest" : "Guests"}
                    </p>
                  </div>
                </div>

                {booking.notes && (
                  <p className="mt-3 rounded-lg border border-sage-border bg-sage-mist/60 px-3 py-2 text-xs italic text-emerald-muted">
                    “{booking.notes}”
                  </p>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-sage-border pt-4">
                <Link
                  to={`/spaces/${booking.spaceId}`}
                  className="text-xs font-semibold text-emerald-rich transition hover:text-gold-dark"
                >
                  View Space Details →
                </Link>

                <button
                  type="button"
                  onClick={() => cancelBooking(booking.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50/70 px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Cancel Reservation</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}