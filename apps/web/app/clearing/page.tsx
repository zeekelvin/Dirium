import Link from "next/link";

const services = [
  { title: "Port clearing", detail: "Submit invoices, packing lists, HS codes; duty estimation; timelines." },
  { title: "Customs brokerage", detail: "Compliance review, tariff classification, duty/tax calculation." },
  { title: "Bonded storage", detail: "Short-term storage, inspections scheduling, damage documentation." },
  { title: "Last-mile delivery", detail: "Trucking to site with tracking and PoD; integrate with load board." }
];

const checklist = [
  "Commercial invoice, packing list, HS codes, country of origin",
  "Insurance certificates and inspection reports",
  "Import permits (where applicable) and letters of authority",
  "Tracking milestones: vessel arrival, customs release, out-gate, delivered",
  "Photo/PoD capture and anomaly reporting"
];

export default function ClearingPage() {
  return (
    <main className="min-h-screen bg-[var(--background)] px-6 pb-16 pt-10 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <header className="rounded-3xl bg-brand-700 px-6 py-10 text-white shadow-lg md:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-100">Clearing Agent</p>
              <h1 className="mt-2 text-3xl font-semibold md:text-4xl">Clearit-grade customs workflows</h1>
              <p className="mt-3 max-w-3xl text-sm md:text-base text-white/85">
                Request port clearing, customs brokerage, bonded storage, and coordinated last-mile delivery.
                Track every milestone with documents, photos, and PoD.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/#auth?mode=signup&type=customer"
                className="rounded-lg bg-accent-400 px-4 py-2 text-sm font-semibold text-brand-900 shadow hover:bg-accent-300"
              >
                Request clearing
              </Link>
              <Link
                href="/#auth?mode=signup&type=provider"
                className="rounded-lg bg-white/15 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/30 transition hover:bg-white/25"
              >
                Join as agent
              </Link>
            </div>
          </div>
        </header>

        <section className="card grid gap-4 p-5 md:grid-cols-[1.1fr,0.9fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">Services</p>
            <h2 className="text-xl font-semibold text-brand-900">Full-service clearing</h2>
            <div className="mt-3 grid gap-3 text-sm text-brand-800 md:grid-cols-2">
              {services.map((s) => (
                <div key={s.title} className="rounded-lg bg-brand-50 p-3 ring-1 ring-brand-700/10">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-600">{s.title}</p>
                  <p>{s.detail}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-brand-50 p-4 ring-1 ring-brand-700/10">
            <h3 className="text-sm font-semibold text-brand-900">Required documentation</h3>
            <ul className="mt-2 space-y-2 text-sm text-brand-800">
              {checklist.map((c) => (
                <li key={c} className="flex gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-accent-400" aria-hidden />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 rounded-lg bg-white p-3 text-xs text-brand-800 ring-1 ring-brand-700/10">
              Escrow optional for clearing fees; load board handoff for inland transport; PoD and photos stored in vault.
            </div>
          </div>
        </section>

        <section className="card p-5">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">Milestones</p>
            <h3 className="text-xl font-semibold text-brand-900">Trackable events</h3>
          </div>
          <div className="mt-4 grid gap-3 text-sm text-brand-800 md:grid-cols-3">
            {["Arrival notice", "Customs release", "Out-gate", "Inland transit", "Delivered & PoD"].map((m) => (
              <div key={m} className="rounded-lg bg-brand-50 p-3 ring-1 ring-brand-700/10">
                <p className="font-semibold text-brand-900">{m}</p>
                <p className="text-xs text-brand-700/80">Timestamped; documents/photos attached.</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
