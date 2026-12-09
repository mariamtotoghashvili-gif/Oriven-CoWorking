import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";
import { Calendar, CheckCircle2, CreditCard, Users } from "lucide-react";
import { useOrivenStore } from "../../../app/useOrivenStore";

const todayStr = new Date().toISOString().split("T")[0];

const createBookingSchema = (maxCapacity) =>
  yup.object({
    fullName: yup
      .string()
      .trim()
      .min(2, "Full name must be at least 2 characters")
      .required("Full name is required"),
    email: yup
      .string()
      .trim()
      .email("Please enter a valid email address")
      .required("Email address is required"),
    date: yup
      .string()
      .required("Please choose a reservation date")
      .test("is-valid-date", "Reservation date cannot be in the past", (value) => {
        if (!value) return false;
        return value >= todayStr;
      }),
    days: yup
      .number()
      .transform((value, original) => (String(original).trim() === "" ? undefined : Number(value)))
      .typeError("Enter a valid number of days")
      .integer("Days must be a whole number")
      .min(1, "Minimum booking is 1 day")
      .max(30, "Maximum online booking is 30 days")
      .required("Number of days is required"),
    guests: yup
      .number()
      .transform((value, original) => (String(original).trim() === "" ? undefined : Number(value)))
      .typeError("Enter a valid guest count")
      .integer("Guests must be a whole number")
      .min(1, "At least 1 guest is required")
      .max(maxCapacity, `This space accommodates up to ${maxCapacity} guests`)
      .required("Guest count is required"),
    notes: yup.string().max(250, "Notes cannot exceed 250 characters").optional(),
  });

export function BookingForm({ space }) {
  const navigate = useNavigate();
  const createBooking = useOrivenStore((state) => state.createBooking);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(createBookingSchema(space.capacity)),
    defaultValues: {
      fullName: "",
      email: "",
      date: todayStr,
      days: 1,
      guests: 1,
      notes: "",
    },
  });

  const watchedDays = Number(watch("days")) || 1;
  const totalPrice = Math.max(1, watchedDays) * space.pricePerDay;

  const onSubmit = async (formData) => {
    await createBooking({
      spaceId: space.id,
      spaceName: space.name,
      fullName: formData.fullName,
      email: formData.email,
      date: formData.date,
      days: Number(formData.days),
      guests: Number(formData.guests),
      totalPrice,
      notes: formData.notes || "",
    });
    navigate("/bookings");
  };

  const inputBaseClass =
    "w-full rounded-xl border border-gold/25 bg-emerald-rich/80 px-3.5 py-2.5 text-sm text-white placeholder-white/40 outline-none transition focus:border-gold focus:bg-emerald-rich";

  return (
    <div className="sticky top-28 rounded-2xl border border-gold/40 bg-emerald-deep p-7 text-white shadow-luxury">
      <div className="flex items-baseline justify-between border-b border-white/10 pb-5">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Instant Reservation
          </span>
          <h2 className="mt-1 font-display text-3xl font-bold text-white">
            ${space.pricePerDay}{" "}
            <span className="font-sans text-sm font-normal text-white/70">/ day</span>
          </h2>
        </div>
        <span className="rounded-full border border-gold/40 bg-emerald-rich px-3 py-1 text-xs font-medium text-gold-light">
          Max {space.capacity} {space.capacity === 1 ? "Guest" : "Guests"}
        </span>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
        {/* Full Name */}
        <div>
          <label className="mb-1 block text-xs font-medium text-white/80">Full Name *</label>
          <input
            type="text"
            placeholder="e.g. Mariam T."
            {...register("fullName")}
            className={inputBaseClass}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-gold-light">{errors.fullName.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="mb-1 block text-xs font-medium text-white/80">Work Email *</label>
          <input
            type="email"
            placeholder="you@company.com"
            {...register("email")}
            className={inputBaseClass}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-gold-light">{errors.email.message}</p>
          )}
        </div>

        {/* Check-in Date */}
        <div>
          <label className="mb-1 flex items-center gap-1.5 text-xs font-medium text-white/80">
            <Calendar className="h-3.5 w-3.5 text-gold" />
            <span>Start Date *</span>
          </label>
          <input type="date" min={todayStr} {...register("date")} className={inputBaseClass} />
          {errors.date && <p className="mt-1 text-xs text-gold-light">{errors.date.message}</p>}
        </div>

        {/* Days & Guests Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-white/80">Duration (Days) *</label>
            <input type="number" min="1" max="30" {...register("days")} className={inputBaseClass} />
            {errors.days && <p className="mt-1 text-xs text-gold-light">{errors.days.message}</p>}
          </div>

          <div>
            <label className="mb-1 flex items-center gap-1 text-xs font-medium text-white/80">
              <Users className="h-3.5 w-3.5 text-gold" />
              <span>Guests *</span>
            </label>
            <input
              type="number"
              min="1"
              max={space.capacity}
              {...register("guests")}
              className={inputBaseClass}
            />
            {errors.guests && (
              <p className="mt-1 text-xs text-gold-light">{errors.guests.message}</p>
            )}
          </div>
        </div>

        {/* Special Notes */}
        <div>
          <label className="mb-1 block text-xs font-medium text-white/80">
            Concierge Notes (Optional)
          </label>
          <textarea
            rows="2"
            placeholder="Espresso setup, monitor adapter, guest pass..."
            {...register("notes")}
            className={inputBaseClass}
          />
          {errors.notes && (
            <p className="mt-1 text-xs text-gold-light">{errors.notes.message}</p>
          )}
        </div>

        {/* Dynamic Price Breakdown */}
        <div className="rounded-xl border border-gold/30 bg-emerald-rich/90 p-4">
          <div className="flex items-center justify-between text-xs text-white/75">
            <span>
              ${space.pricePerDay} × {Math.max(1, watchedDays)}{" "}
              {Math.max(1, watchedDays) === 1 ? "day" : "days"}
            </span>
            <span>Complimentary Fiber & Espresso</span>
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2">
            <span className="flex items-center gap-1.5 text-sm font-semibold text-white">
              <CreditCard className="h-4 w-4 text-gold" />
              Total Due
            </span>
            <span className="font-display text-2xl font-bold text-gold">${totalPrice}</span>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-gold py-3.5 text-sm font-bold text-emerald-deep shadow-gold transition hover:bg-gold-light disabled:opacity-60"
        >
          <CheckCircle2 className="h-4 w-4" />
          <span>{isSubmitting ? "Confirming..." : "Confirm Reservation"}</span>
        </button>
      </form>
    </div>
  );
}