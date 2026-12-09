import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Calendar, Check, CheckCircle2, Crown, Send, Sparkles } from "lucide-react";
import { useOrivenStore } from "../../../app/useOrivenStore";

const todayStr = new Date().toISOString().split("T")[0];

const tourSchema = yup.object({
  fullName: yup
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .required("Full name is required"),
  email: yup
    .string()
    .trim()
    .email("Please enter a valid work email")
    .required("Email address is required"),
  phone: yup
    .string()
    .trim()
    .min(6, "Please enter a valid phone number")
    .required("Phone number is required"),
  interestedPlan: yup.string().required("Please select a membership plan"),
  preferredDate: yup
    .string()
    .required("Please select a preferred tour date")
    .test("future-date", "Tour date cannot be in the past", (val) => !val || val >= todayStr),
  teamSize: yup
    .number()
    .transform((v, orig) => (String(orig).trim() === "" ? undefined : Number(v)))
    .typeError("Enter a valid number")
    .min(1, "At least 1 person")
    .max(50, "Maximum 50 people")
    .required("Team size is required"),
});

export function MembershipsPage() {
  const memberships = useOrivenStore((state) => state.memberships);
  const isLoading = useOrivenStore((state) => state.isLoading);
  const submitTourRequest = useOrivenStore((state) => state.submitTourRequest);
  const [submittedRequest, setSubmittedRequest] = useState(null);
  const formRef = useRef(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(tourSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      interestedPlan: "Resident Emerald",
      preferredDate: todayStr,
      teamSize: 1,
    },
  });

  const handleSelectTier = (planName) => {
    setValue("interestedPlan", planName, { shouldValidate: true });
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const onSubmit = async (data) => {
    const saved = await submitTourRequest(data);
    setSubmittedRequest(saved);
    reset({
      fullName: "",
      email: "",
      phone: "",
      interestedPlan: data.interestedPlan,
      preferredDate: todayStr,
      teamSize: 1,
    });
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Sanctuary Memberships</span>
        </span>
        <h1 className="mt-3 font-display text-4xl font-bold text-emerald-deep sm:text-5xl">
          Tailored for Every Rhythm of Work
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-emerald-muted sm:text-base">
          Choose flexible monthly passes, a permanent botanical desk, or a turnkey private suite
          for your entire team.
        </p>
      </div>

      {/* Pricing Cards */}
      {isLoading ? (
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-96 animate-pulse rounded-2xl bg-sage-surface" />
          ))}
        </div>
      ) : (
        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-3">
          {memberships.map((plan) => {
            const isFeatured = plan.highlighted;
            return (
              <article
                key={plan.id}
                className={`relative flex flex-col rounded-2xl p-8 transition-all ${
                  isFeatured
                    ? "border-2 border-gold bg-emerald-deep text-white shadow-luxury lg:-translate-y-2"
                    : "border border-sage-border bg-white text-emerald-deep shadow-luxury"
                }`}
              >
                {isFeatured && (
                  <span className="absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-gold px-4 py-1 text-xs font-bold uppercase tracking-wider text-emerald-deep shadow-gold">
                    <Crown className="h-3.5 w-3.5" />
                    Most Popular
                  </span>
                )}

                <div>
                  <h2
                    className={`font-display text-3xl font-bold ${
                      isFeatured ? "text-white" : "text-emerald-deep"
                    }`}
                  >
                    {plan.name}
                  </h2>
                  <p
                    className={`mt-1.5 text-xs ${
                      isFeatured ? "text-white/75" : "text-emerald-muted"
                    }`}
                  >
                    {plan.tagline}
                  </p>
                </div>

                <div className="my-6 border-y border-current/10 py-5">
                  <span
                    className={`font-display text-5xl font-bold ${
                      isFeatured ? "text-gold" : "text-emerald-deep"
                    }`}
                  >
                    ${plan.price}
                  </span>
                  <span
                    className={`text-xs ${
                      isFeatured ? "text-white/70" : "text-emerald-muted"
                    }`}
                  >
                    {" "}
                    / {plan.period}
                  </span>
                </div>

                <ul className="flex-1 space-y-3.5 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          isFeatured
                            ? "bg-gold/20 text-gold"
                            : "bg-gold-soft text-gold-dark"
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className={isFeatured ? "text-white/90" : "text-emerald-rich"}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => handleSelectTier(plan.name)}
                  className={`mt-8 w-full rounded-full py-3.5 text-xs font-bold uppercase tracking-wider transition ${
                    isFeatured
                      ? "bg-gold text-emerald-deep shadow-gold hover:bg-gold-light"
                      : "bg-emerald-deep text-gold-light hover:bg-gold hover:text-emerald-deep"
                  }`}
                >
                  Book Private Tour for {plan.name}
                </button>
              </article>
            );
          })}
        </div>
      )}

      {/* Private Tour Request Section */}
      <div
        ref={formRef}
        className="mt-20 grid overflow-hidden rounded-3xl border border-gold/35 bg-white shadow-luxury lg:grid-cols-12"
      >
        {/* Left Info Panel */}
        <div className="flex flex-col justify-between bg-emerald-deep p-8 text-white sm:p-12 lg:col-span-5">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Concierge Experience
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold leading-tight text-white">
              Experience Oriven in Person
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/75">
              Schedule a guided walkthrough of our botanical conservatories, sample specialty
              espresso at the lounge bar, and test a complimentary day pass.
            </p>
          </div>

          <div className="mt-10 space-y-4 border-t border-white/10 pt-6 text-xs text-white/80">
            <p className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-gold" />
              <span>Complimentary 1-day trial pass included with every tour</span>
            </p>
            <p className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-gold" />
              <span>Custom enterprise floorplans available for teams of 10+</span>
            </p>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="p-8 sm:p-12 lg:col-span-7">
          {submittedRequest && (
            <div className="mb-6 flex items-center justify-between rounded-xl border border-gold/50 bg-gold-soft/70 px-4 py-3 text-xs text-emerald-deep">
              <span>
                Tour booked for <strong>{submittedRequest.fullName}</strong> (
                {submittedRequest.interestedPlan}) on <strong>{submittedRequest.preferredDate}</strong>.
              </span>
              <button
                type="button"
                onClick={() => setSubmittedRequest(null)}
                className="font-bold text-gold-dark underline"
              >
                Dismiss
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-emerald-deep">
                Full Name *
              </label>
              <input
                type="text"
                placeholder="Mariam T."
                {...register("fullName")}
                className="w-full rounded-xl border border-sage-border bg-sage-mist px-4 py-2.5 text-sm text-emerald-deep outline-none transition focus:border-gold focus:bg-white"
              />
              {errors.fullName && (
                <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-emerald-deep">
                Work Email *
              </label>
              <input
                type="email"
                placeholder="mariam@company.com"
                {...register("email")}
                className="w-full rounded-xl border border-sage-border bg-sage-mist px-4 py-2.5 text-sm text-emerald-deep outline-none transition focus:border-gold focus:bg-white"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-emerald-deep">
                Phone Number *
              </label>
              <input
                type="tel"
                placeholder="+995 555 00 00 00"
                {...register("phone")}
                className="w-full rounded-xl border border-sage-border bg-sage-mist px-4 py-2.5 text-sm text-emerald-deep outline-none transition focus:border-gold focus:bg-white"
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-emerald-deep">
                Membership Tier *
              </label>
              <select
                {...register("interestedPlan")}
                className="w-full rounded-xl border border-sage-border bg-sage-mist px-4 py-2.5 text-sm font-medium text-emerald-deep outline-none transition focus:border-gold focus:bg-white"
              >
                <option value="Day Nomad">Day Nomad ($190/mo)</option>
                <option value="Resident Emerald">Resident Emerald ($420/mo)</option>
                <option value="Oriven Sovereign">Oriven Sovereign ($1,250/mo)</option>
              </select>
              {errors.interestedPlan && (
                <p className="mt-1 text-xs text-red-600">{errors.interestedPlan.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-emerald-deep">
                <Calendar className="h-3.5 w-3.5 text-gold-dark" />
                <span>Preferred Tour Date *</span>
              </label>
              <input
                type="date"
                min={todayStr}
                {...register("preferredDate")}
                className="w-full rounded-xl border border-sage-border bg-sage-mist px-4 py-2.5 text-sm text-emerald-deep outline-none transition focus:border-gold focus:bg-white"
              />
              {errors.preferredDate && (
                <p className="mt-1 text-xs text-red-600">{errors.preferredDate.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-emerald-deep">
                Team Size *
              </label>
              <input
                type="number"
                min="1"
                max="50"
                {...register("teamSize")}
                className="w-full rounded-xl border border-sage-border bg-sage-mist px-4 py-2.5 text-sm text-emerald-deep outline-none transition focus:border-gold focus:bg-white"
              />
              {errors.teamSize && (
                <p className="mt-1 text-xs text-red-600">{errors.teamSize.message}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-deep py-3.5 text-sm font-bold text-gold shadow-luxury transition hover:bg-gold hover:text-emerald-deep disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                <span>{isSubmitting ? "Scheduling Tour..." : "Schedule Private Tour"}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}