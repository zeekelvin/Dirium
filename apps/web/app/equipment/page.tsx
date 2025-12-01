import Link from "next/link";
import { createSupabaseServiceClient } from "../../lib/supabase/client";

export const revalidate = 60;

type Listing = {
  id: string;
  title: string;
  description: string | null;
  price: number | null;
  price_type: string | null;
  currency: string | null;
  location: { city?: string; state?: string } | null;
  make: string | null;
  model: string | null;
  year: number | null;
};

const workflow = [
  {
    title: "Search & filter",
    detail: "Filter by category, make/model, day/week rate, location radius, and availability dates.",
    badge: "Discovery"
  },
  {
    title: "Request to rent",
    detail: "Select dates, pickup/delivery, site address; upfront fee estimate (rent + deposit + delivery).",
    badge: "Quote"
  },
  {
    title: "Approve & escrow",
    detail: "Supplier approves → escrow via Stripe/Paystack → status = ESCROWED.",
    badge: "Escrow"
  },
  {
    title: "Handover checklist",
    detail: "Photos, hour-meter, fuel level, damage notes, signatures from both parties.",
    badge: "Handover"
  },
  {
    title: "Active rental",
    detail: "Timeline, extensions, late-return alerts, add-on charges (fuel/cleaning/damage).",
    badge: "Live"
  },
  {
    title: "Return & release",
    detail: "Return checklist → adjustments → escrow release; two-way ratings.",
    badge: "Closeout"
  }
];

const trust = [
  "Multi-tier KYC for suppliers; badges for insurance proof and site references.",
  "Escrowed payouts with ledger and audit trail; two-person admin override.",
  "Handover/return media vault for dispute evidence.",
  "Device/IP fingerprinting and rate limits to reduce spam and fraud.",
  "Admin queues: disputes, payout approvals, flagged anomalies."
];

async function fetchEquipmentListings() {
  const supabase = createSupabaseServiceClient();
  const { data, error } = await supabase
    .from("listings")
    .select("id,title,description,price,price_type,currency,location,make,model,year")
    .eq("type", "EQUIPMENT")
    .order("created_at", { ascending: false })
    .limit(12);

  if (error) {
    console.error("Failed to fetch listings", error);
    return { listings: [] as Listing[], total: 0 };
  }

  const { count, error: countError } = await supabase
    .from("listings")
    .select("id", { count: "exact", head: true })
    .eq("type", "EQUIPMENT");

  if (countError) {
    console.error("Failed to count listings", countError);
  }

  return { listings: data ?? [], total: count ?? 0 };
}

function formatPrice(listing: Listing) {
  if (listing.price === null || listing.price === undefined) return "Price on request";
  const currency = listing.currency || "NGN";
  const amount = new Intl.NumberFormat("en-NG").format(listing.price);
  const cadence = listing.price_type === "WEEK" ? "/week" : "/day";
  return `${currency} ${amount}${cadence}`;
}

export default async function EquipmentPage() {
  const { listings, total } = await fetchEquipmentListings();
  const citySet = new Set(
    listings
      .map((l) => l.location?.city)
      .filter((c): c is string => Boolean(c))
      .slice(0, 50)
  );
  const stats = [
    { label: "Live listings", value: total },
    { label: "Cities served", value: citySet.size || "—" },
    { label: "Ready for escrow", value: listings.length }
  ];

  return (
    <main className="min-h-screen bg-[var(--background)] px-6 pb-16 pt-10 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <header className="rounded-3xl bg-brand-700 px-6 py-10 text-white shadow-lg md:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-100">Equipment Rental</p>
              <h1 className="mt-2 text-3xl font-semibold md:text-4xl">Rubbl-grade rental marketplace</h1>
              <p className="mt-3 max-w-3xl text-sm md:text-base text-white/85">
                Supply-first network with verified suppliers, escrowed payouts, availability-aware search, and
                checklists for handover/return. Built for Nigeria, scalable across Africa.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/#auth?mode=signin&type=provider"
                className="rounded-lg bg-white/15 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/30 transition hover:bg-white/25"
              >
                Supplier portal
              </Link>
              <Link
                href="/#auth?mode=signup&type=customer"
                className="rounded-lg bg-accent-400 px-4 py-2 text-sm font-semibold text-brand-900 shadow hover:bg-accent-300"
              >
                Rent equipment
              </Link>
            </div>
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-xl bg-white/10 p-4 text-center ring-1 ring-white/20">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/80">{stat.label}</p>
                <p className="text-2xl font-semibold text-white">{stat.value}</p>
              </div>
            ))}
          </div>
        </header>

        <section className="card p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">Featured supply</p>
              <h2 className="text-xl font-semibold text-brand-900">Available equipment near you</h2>
            </div>
            <Link
              href="/#auth?mode=signup&type=provider"
              className="rounded-md bg-brand-700 px-3 py-2 text-xs font-semibold text-white transition hover:bg-brand-600"
            >
              List equipment
            </Link>
          </div>
          {listings.length === 0 ? (
            <div className="rounded-xl bg-brand-50 p-4 text-sm text-brand-800 ring-1 ring-brand-700/10">
              No live listings yet. Add your fleet to start earning. (Seed data available below.)
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-3">
              {listings.map((item) => (
                <div key={item.id} className="rounded-xl bg-white p-4 ring-1 ring-brand-700/10 shadow-sm">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-600">
                    {item.make || "Equipment"} {item.model ? `· ${item.model}` : ""}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-brand-900">{item.title}</h3>
                  <p className="text-sm font-semibold text-brand-800">{formatPrice(item)}</p>
                  <p className="text-xs text-brand-700/80">
                    {item.location?.city || "Location TBC"}
                    {item.location?.state ? `, ${item.location.state}` : ""}
                  </p>
                  {item.year && (
                    <p className="text-[11px] text-brand-700/70">Year: {item.year} · Condition: Used/Refurb</p>
                  )}
                  <p className="mt-2 line-clamp-3 text-xs text-brand-700/80">{item.description || "Ready for deployment with maintenance logs available."}</p>
                  <div className="mt-3 flex gap-2">
                    <span className="rounded-full bg-brand-50 px-3 py-1 text-[11px] font-semibold text-brand-700 ring-1 ring-brand-700/15">
                      Escrow ready
                    </span>
                    <span className="rounded-full bg-accent-50 px-3 py-1 text-[11px] font-semibold text-brand-800 ring-1 ring-accent-200/60">
                      Verified supplier
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="grid gap-6 md:grid-cols-[1.1fr,0.9fr]">
          <div className="card p-5">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-brand-900">Workflow</h2>
              <span className="rounded-full bg-brand-50 px-3 py-1 text-[11px] font-semibold text-brand-700 ring-1 ring-brand-700/15">
                End-to-end
              </span>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {workflow.map((step) => (
                <div key={step.title} className="rounded-xl bg-brand-50 p-3 ring-1 ring-brand-700/10">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-600">{step.badge}</p>
                  <h4 className="text-sm font-semibold text-brand-900">{step.title}</h4>
                  <p className="text-xs text-brand-700/80">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="card p-5">
            <h2 className="text-lg font-semibold text-brand-900">Trust & Safety</h2>
            <ul className="mt-3 space-y-2 text-sm text-brand-800">
              {trust.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-accent-400" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 rounded-lg bg-white p-3 text-xs text-brand-800 ring-1 ring-brand-700/10">
              Supabase tables: <strong>listings</strong>, <strong>rentals</strong>, <strong>payments</strong>,
              <strong> disputes</strong>, <strong>kyc_verifications</strong>. Hook UI to these for live data.
            </div>
          </div>
        </section>

        <section className="card grid gap-4 p-5 md:grid-cols-[1fr,1fr]">
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">Supplier playbook</p>
            <h3 className="text-xl font-semibold text-brand-900">Earn more with verified listings</h3>
            <ul className="space-y-2 text-sm text-brand-800">
              <li>• Upload photos, hours, maintenance logs; set availability calendar.</li>
              <li>• Offer delivery/operator; set deposit and insurance requirements.</li>
              <li>• Faster payouts after on-time returns; scorecards improve ranking.</li>
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">Renter playbook</p>
            <h3 className="text-xl font-semibold text-brand-900">Predictable rentals with escrow</h3>
            <ul className="space-y-2 text-sm text-brand-800">
              <li>• Book with escrow; see total cost before confirming.</li>
              <li>• Digital handover/return checklists with photos & signatures.</li>
              <li>• Ratings for suppliers/operators to build trust.</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
