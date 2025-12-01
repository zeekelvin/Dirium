import Link from "next/link";

const categories = [
  { name: "Engine & Drivetrain", detail: "Filters, injectors, pumps, belts, gaskets, gearboxes" },
  { name: "Hydraulics", detail: "Hoses, pumps, seals, cylinders, valves" },
  { name: "Undercarriage", detail: "Tracks, rollers, sprockets, idlers, track shoes" },
  { name: "Electrical", detail: "Alternators, starters, sensors, harnesses" },
  { name: "Cab & Body", detail: "Seats, glass, doors, joysticks, control panels" },
  { name: "Fluids & Consumables", detail: "Oils, DEF, grease, coolant, filters" }
];

const features = [
  "Fitment search by make/model/year/VIN or part number",
  "New vs used condition, with return windows",
  "Stock status and lead times; ETAs with tracking",
  "Escrow checkout; dispute and returns flow",
  "Seller badges (KYC, insurance, on-time fulfillment)",
  "In-app messaging and WhatsApp alerts"
];

export default function PartsPage() {
  return (
    <main className="min-h-screen bg-[var(--background)] px-6 pb-16 pt-10 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <header className="rounded-3xl bg-brand-700 px-6 py-10 text-white shadow-lg md:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-100">Spare Parts</p>
              <h1 className="mt-2 text-3xl font-semibold md:text-4xl">AutoZone-style catalog for heavy equipment</h1>
              <p className="mt-3 max-w-3xl text-sm md:text-base text-white/85">
                Search by part number or fitment, compare new vs used, see stock and ETAs, and check out with escrow
                and return windows. Built for Nigerian fleets and contractors.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/#auth?mode=signup&type=customer"
                className="rounded-lg bg-accent-400 px-4 py-2 text-sm font-semibold text-brand-900 shadow hover:bg-accent-300"
              >
                Find parts
              </Link>
              <Link
                href="/#auth?mode=signup&type=provider"
                className="rounded-lg bg-white/15 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/30 transition hover:bg-white/25"
              >
                Become a seller
              </Link>
            </div>
          </div>
        </header>

        <section className="card grid gap-4 p-5 md:grid-cols-[1.1fr,0.9fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">Catalog</p>
            <h2 className="text-xl font-semibold text-brand-900">Deep inventory with fitment confidence</h2>
            <p className="mt-2 text-sm text-brand-800">
              Fitment search, verified specs, and structured attributes so buyers can trust compatibility before checkout.
            </p>
            <ul className="mt-3 grid gap-2 text-sm text-brand-800 md:grid-cols-2">
              {features.map((f) => (
                <li key={f} className="flex gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-accent-400" aria-hidden />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-brand-50 p-4 ring-1 ring-brand-700/10">
            <h3 className="text-sm font-semibold text-brand-900">Escrow checkout</h3>
            <p className="text-xs text-brand-700/80">
              Funds are held until delivered; sellers must provide tracking. Returns follow the configured window per part.
            </p>
            <div className="mt-3 grid gap-3 text-xs text-brand-800 md:grid-cols-2">
              <div className="rounded-lg bg-white p-3 ring-1 ring-brand-700/10">
                <p className="font-semibold text-brand-900">Payments</p>
                <p>Stripe/Paystack intents, partial refunds, split fees.</p>
              </div>
              <div className="rounded-lg bg-white p-3 ring-1 ring-brand-700/10">
                <p className="font-semibold text-brand-900">Returns</p>
                <p>Trackable RMAs; condition photos; disputes queue.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {categories.map((cat) => (
            <div key={cat.name} className="card p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">{cat.name}</p>
              <h3 className="mt-1 text-lg font-semibold text-brand-900">{cat.detail}</h3>
              <p className="mt-2 text-xs text-brand-700/70">Stock + ETA shown before checkout; verify fitment by VIN/serial.</p>
              <div className="mt-3 flex gap-2">
                <span className="rounded-full bg-brand-50 px-3 py-1 text-[11px] font-semibold text-brand-700 ring-1 ring-brand-700/15">
                  New/Used
                </span>
                <span className="rounded-full bg-accent-50 px-3 py-1 text-[11px] font-semibold text-brand-800 ring-1 ring-accent-200/60">
                  Returns window
                </span>
              </div>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
