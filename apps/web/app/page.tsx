import Link from "next/link";
import type { Route } from "next";
import AccountMenu from "../components/AccountMenu";
import AuthPanel from "../components/AuthPanel";

type Pillar = {
  title: string;
  body: string;
  icon: string;
  href: Route;
};

const pillars: Pillar[] = [
  {
    title: "Equipment Rental",
    body: "Browse and rent heavy machinery with escrowed payouts and checklists.",
    icon: "🦺",
    href: "/equipment"
  },
  {
    title: "Spare Parts",
    body: "Find new and used parts with fitment and verified suppliers.",
    icon: "⚙️",
    href: "/parts"
  },
  {
    title: "Freight & Load Board",
    body: "Post freight, collect bids, award carriers, and track PoD.",
    icon: "🚚",
    href: "/loads"
  },
  {
    title: "Clearing Agent",
    body: "Request port clearing, customs documents, and bonded storage.",
    icon: "📑",
    href: "/clearing"
  }
];

const listings = [
  { title: "CAT 320 Excavator", price: "₦2,000/day", condition: "Used" },
  { title: "Hydraulic Pump", price: "₦1,300", condition: "Used" },
  { title: "Scissor Lift", price: "₦150,000/week", condition: "Refurbished" }
];

const inquiries = [
  { name: "Logistics LoAb", route: "Lagos → Abuja", date: "Apr 23, 2024" },
  { name: "CAT 320 Excavator", route: "Idris D", date: "Apr 22, 2024" },
  { name: "Hyd Pump", route: "Graco T.", date: "Apr 20, 2024" }
];

const verticalDetails = [
  {
    id: "equipment",
    title: "Equipment Rental",
    tagline: "Fast, verified rentals like Rubbl",
    points: ["Escrowed payouts with checklists", "Verified suppliers & badges", "Geo filters by yard/site"],
    cta: "Browse rentals"
  },
  {
    id: "parts",
    title: "Spare Parts",
    tagline: "Catalog depth like AutoZone",
    points: ["Fitment filters & VIN capture", "New/used with return windows", "Shipping ETAs with tracking"],
    cta: "Shop parts"
  },
  {
    id: "loads",
    title: "Freight & Load Board",
    tagline: "Carrier liquidity like DAT",
    points: ["Post loads with BIN + bids", "Checkpoints + PoD uploads", "Carrier scorecards & badges"],
    cta: "Post a load"
  },
  {
    id: "clearing",
    title: "Clearing Agent",
    tagline: "Customs-ready like Clearit",
    points: ["Port clearing requests", "Docs: invoices, packing lists, HS codes", "Bonded storage partners"],
    cta: "Request clearing"
  }
];

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <div className="bg-brand-700 text-white shadow-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-8">
          <div className="text-xl font-black tracking-tight">DIRIUM.com</div>
          <nav className="hidden items-center gap-6 text-sm font-semibold md:flex">
            <Link href="/#equipment" className="hover:text-accent-200">
              Equipment Rental
            </Link>
            <Link href="/#parts" className="hover:text-accent-200">
              Spare Parts
            </Link>
            <Link href="/#loads" className="hover:text-accent-200">
              Freight & Load Board
            </Link>
            <Link href="/#clearing" className="hover:text-accent-200">
              Clearing Agent
            </Link>
          </nav>
          <AccountMenu />
        </div>
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 pb-14 pt-10 text-center md:px-8">
          <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
            The Heavy Equipment & Logistics Marketplace
          </h1>
          <p className="text-lg text-white/90 md:text-xl">
            Rent machines, buy and sell parts, post loads, request clearing agents — all in one place with
            escrow, KYC, and milestone tracking.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button className="rounded-lg bg-accent-400 px-5 py-3 text-sm font-semibold text-brand-900 shadow-lg shadow-accent-900/25 transition hover:-translate-y-0.5 hover:bg-accent-300">
              Get Started
            </button>
            <Link
              href="/equipment"
              className="rounded-lg border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-white/60"
            >
              Explore Rentals
            </Link>
          </div>
        </div>
      </div>

      <section id="pillars" className="-mt-10 px-6 pb-12 md:px-8">
        <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-4">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="card flex flex-col gap-3 p-5">
              <div className="text-3xl" aria-hidden>
                {pillar.icon}
              </div>
              <h2 className="text-lg font-semibold text-brand-800">{pillar.title}</h2>
              <p className="text-sm text-brand-700/80">{pillar.body}</p>
              <Link href={pillar.href} className="text-sm font-semibold text-brand-700 hover:text-brand-900">
                Explore →
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section id="dashboard" className="px-6 pb-16 md:px-8">
        <div className="mx-auto grid max-w-6xl gap-6 rounded-2xl bg-white p-6 shadow-lg shadow-brand-900/5 md:grid-cols-[1fr,1.2fr] md:p-8">
          <div className="flex flex-col gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">Dashboard</p>
            <h3 className="text-2xl font-semibold text-brand-900">Welcome back!</h3>
            <div className="grid grid-cols-3 gap-3">
              <div className="card p-3 text-center">
                <p className="text-xs text-brand-600">Listings</p>
                <p className="text-xl font-semibold text-brand-900">4</p>
              </div>
              <div className="card p-3 text-center">
                <p className="text-xs text-brand-600">Bookings</p>
                <p className="text-xl font-semibold text-brand-900">2</p>
              </div>
              <div className="card p-3 text-center">
                <p className="text-xs text-brand-600">Inquiries</p>
                <p className="text-xl font-semibold text-brand-900">5</p>
              </div>
            </div>
            <div className="card flex flex-col gap-3 p-4">
              <h4 className="text-sm font-semibold text-brand-900">Quick actions</h4>
              <div className="flex flex-wrap gap-2">
                <button className="rounded-md bg-brand-700 px-3 py-2 text-xs font-semibold text-white transition hover:bg-brand-600">
                  Create listing
                </button>
                <button className="rounded-md bg-white px-3 py-2 text-xs font-semibold text-brand-800 ring-1 ring-brand-700/20 transition hover:ring-brand-700/50">
                  Post a load
                </button>
                <button className="rounded-md bg-white px-3 py-2 text-xs font-semibold text-brand-800 ring-1 ring-brand-700/20 transition hover:ring-brand-700/50">
                  Request clearing
                </button>
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="card p-4">
              <h4 className="text-sm font-semibold text-brand-900">My Listings</h4>
              <div className="mt-2 space-y-3">
                {listings.map((item) => (
                  <div key={item.title} className="flex items-center justify-between rounded-md bg-brand-50 px-3 py-2">
                    <div>
                      <p className="text-sm font-semibold text-brand-900">{item.title}</p>
                      <p className="text-xs text-brand-700/80">{item.price}</p>
                    </div>
                    <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-brand-700 ring-1 ring-brand-700/15">
                      {item.condition}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card p-4">
              <h4 className="text-sm font-semibold text-brand-900">Recent Inquiries</h4>
              <div className="mt-2 space-y-3">
                {inquiries.map((inq) => (
                  <div key={inq.name} className="flex items-center justify-between rounded-md bg-brand-50 px-3 py-2">
                    <div>
                      <p className="text-sm font-semibold text-brand-900">{inq.name}</p>
                      <p className="text-xs text-brand-700/80">{inq.route}</p>
                    </div>
                    <span className="text-[11px] font-semibold text-brand-700/70">{inq.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-16 md:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex flex-col gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">Verticals</p>
            <h3 className="text-2xl font-semibold text-brand-900">Purpose-built journeys</h3>
            <p className="text-sm text-brand-700/80">
              Inspired by Rubbl, AutoZone, DAT, and Clearit — tuned for Nigeria’s construction and logistics workflows.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {verticalDetails.map((v) => (
              <div key={v.id} id={v.id} className="card flex flex-col gap-3 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-lg font-semibold text-brand-900">{v.title}</h4>
                    <p className="text-sm text-brand-700/80">{v.tagline}</p>
                  </div>
                  <span className="rounded-full bg-brand-50 px-3 py-1 text-[11px] font-semibold text-brand-700 ring-1 ring-brand-700/15">
                    Ready to build
                  </span>
                </div>
                <ul className="space-y-2 text-sm text-brand-800">
                  {v.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-accent-400" aria-hidden />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={
                    (v.id === "equipment"
                      ? "/equipment"
                      : v.id === "parts"
                      ? "/parts"
                      : v.id === "loads"
                      ? "/loads"
                      : "/clearing") as Route
                  }
                  className="mt-1 inline-flex items-center text-sm font-semibold text-brand-800 hover:text-brand-900"
                >
                  {v.cta} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="auth" className="px-6 pb-20 md:px-8">
        <div className="mx-auto max-w-4xl rounded-2xl bg-white p-6 shadow-lg shadow-brand-900/5 md:p-8">
          <div className="flex flex-col gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">Access</p>
            <h3 className="text-2xl font-semibold text-brand-900">Sign in or create your account</h3>
            <p className="text-sm text-brand-700/80">
              Secure auth via Supabase. Use email + password today; add OTP/phone later.
            </p>
          </div>
          <div className="mt-6">
            <AuthPanel />
          </div>
        </div>
      </section>
    </main>
  );
}
