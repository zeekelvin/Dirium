"use client";

import { useState } from "react";
import Link from "next/link";

export default function AccountMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-md bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/20 transition hover:bg-white/20"
      >
        My Account
        <span aria-hidden>▾</span>
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-56 rounded-lg bg-white p-3 text-sm text-brand-900 shadow-lg ring-1 ring-brand-700/10">
          <p className="px-2 pb-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-brand-600">
            Access
          </p>
          <Link
            href="/#auth?mode=signin&type=customer"
            className="block rounded-md px-3 py-2 transition hover:bg-brand-50"
            onClick={() => setOpen(false)}
          >
            Sign in
          </Link>
          <Link
            href="/#auth?mode=signup&type=customer"
            className="block rounded-md px-3 py-2 transition hover:bg-brand-50"
            onClick={() => setOpen(false)}
          >
            Create account (Customer)
          </Link>
          <Link
            href="/#auth?mode=signup&type=provider"
            className="block rounded-md px-3 py-2 transition hover:bg-brand-50"
            onClick={() => setOpen(false)}
          >
            Create account (Provider)
          </Link>
        </div>
      )}
    </div>
  );
}
