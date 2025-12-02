import Link from "next/link";

const lanes = [
  { title: "Lagos → Abuja", detail: "FMCG, steel, construction materials", price: "₦350k–₦520k" },
  { title: "Port Harcourt → Lagos", detail: "Oil & gas equipment, crates", price: "₦420k–₦680k" },
  { title: "Kano → Abuja", detail: "Agro, packaged goods", price: "₦280k–₦420k" }
];

const steps = [
  { name: "Post a load", detail: "Origin/destination, commodity, weight/volume, ready date, docs." },
  { name: "Bids + BIN", detail: "Carriers bid or accept Buy-It-Now. Carrier scorecards visible." },
  { name: "Award + escrow", detail: "Shipper awards → escrow funded; status = AWARDED." },
  { name: "Tracking", detail: "Checkpoint timeline + optional GPS share link; PoD upload required." },
  { name: "Release", detail: "Escrow released after PoD; dispute path for damage/shortages." }
];

export default function LoadsPage() {
  return (
    <main className="min-h-screen bg-[var(--background)] px-6 pb-16 pt-10 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <header className="rounded-3xl bg-brand-700 px-6 py-10 text-white shadow-lg md:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-100">Freight & Load Board</p>
              <h1 className="mt-2 text-3xl font-semibold md:text-4xl">DAT-style liquidity for Nigeria lanes</h1>
              <p className="mt-3 max-w-3xl text-sm md:text-base text-white/85">
                Post freight, collect bids, award carriers, and track checkpoints with PoD uploads. Escrow protects
                shippers and carriers; badges show verified documents and performance.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/#auth?mode=signup&type=customer"
                className="rounded-lg bg-accent-400 px-4 py-2 text-sm font-semibold text-brand-900 shadow hover:bg-accent-300"
              >
                Post a load
              </Link>
              <Link
                href="/#auth?mode=signup&type=provider"
                className="rounded-lg bg-white/15 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/30 transition hover:bg-white/25"
              >
                Join as carrier
              </Link>
            </div>
          </div>
        </header>

        <section className="card grid gap-4 p-5 md:grid-cols-[1.1fr,0.9fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">Workflow</p>
            <h2 className="text-xl font-semibold text-brand-900">Award, escrow, track, release</h2>
            <div className="mt-3 space-y-2 text-sm text-brand-800">
              {steps.map((s) => (
                <div key={s.name} className="rounded-lg bg-brand-50 p-3 ring-1 ring-brand-700/10">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-600">{s.name}</p>
                  <p>{s.detail}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-brand-50 p-4 ring-1 ring-brand-700/10">
            <h3 className="text-sm font-semibold text-brand-900">Carrier scorecard</h3>
            <ul className="mt-2 space-y-2 text-sm text-brand-800">
              <li>• On-time pickup/delivery % and cancellations</li>
              <li>• Insurance and permits verified; documents uploaded</li>
              <li>• Ratings from shippers; dispute history</li>
            </ul>
            <div className="mt-4 grid gap-3 text-xs text-brand-800 md:grid-cols-2">
              <div className="rounded-lg bg-white p-3 ring-1 ring-brand-700/10">
                <p className="font-semibold text-brand-900">Tracking</p>
                <p>Checkpoints: PICKED_UP → IN_TRANSIT → DELIVERED; PoD required.</p>
              </div>
              <div className="rounded-lg bg-white p-3 ring-1 ring-brand-700/10">
                <p className="font-semibold text-brand-900">Payments</p>
                <p>Escrow release after PoD; partial refunds via disputes queue.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {lanes.map((lane) => (
            <div key={lane.title} className="card p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">Lane</p>
              <h3 className="text-lg font-semibold text-brand-900">{lane.title}</h3>
              <p className="text-sm text-brand-800">{lane.detail}</p>
              <p className="mt-2 text-xs font-semibold text-brand-700/90">Typical: {lane.price}</p>
              <div className="mt-3 flex gap-2">
                <span className="rounded-full bg-brand-50 px-3 py-1 text-[11px] font-semibold text-brand-700 ring-1 ring-brand-700/15">
                  Bids + BIN
                </span>
                <span className="rounded-full bg-accent-50 px-3 py-1 text-[11px] font-semibold text-brand-800 ring-1 ring-accent-200/60">
                  PoD required
                </span>
              </div>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
