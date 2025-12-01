"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { createSupabaseBrowserClient } from "../lib/supabase/client";

type Mode = "signin" | "signup";
type UserType = "customer" | "provider";

export default function AuthPanel() {
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const searchParams = useSearchParams();
  const [mode, setMode] = useState<Mode>("signin");
  const [userType, setUserType] = useState<UserType>("customer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const modeParam = searchParams.get("mode");
    const typeParam = searchParams.get("type");
    if (modeParam === "signin" || modeParam === "signup") setMode(modeParam);
    if (typeParam === "customer" || typeParam === "provider") setUserType(typeParam);
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);

    try {
      if (mode === "signin") {
        const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
        if (signInError) throw signInError;
        setMessage("Signed in. You can close this dialog or proceed.");
      } else {
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { user_type: userType } }
        });
        if (signUpError) throw signUpError;
        setMessage("Check your email to confirm your account.");
      }
    } catch (err: any) {
      setError(err?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card p-4">
      <div className="mb-4 flex flex-wrap items-center gap-2 text-sm font-semibold text-brand-900">
        <button
          className={`rounded-md px-3 py-2 transition ${
            mode === "signin" ? "bg-brand-700 text-white" : "bg-brand-50 text-brand-800 ring-1 ring-brand-700/10"
          }`}
          onClick={() => setMode("signin")}
          disabled={loading}
        >
          Sign In
        </button>
        <button
          className={`rounded-md px-3 py-2 transition ${
            mode === "signup" ? "bg-brand-700 text-white" : "bg-brand-50 text-brand-800 ring-1 ring-brand-700/10"
          }`}
          onClick={() => setMode("signup")}
          disabled={loading}
        >
          Sign Up
        </button>
        {mode === "signup" && (
          <div className="ml-auto flex items-center gap-2 text-xs font-semibold text-brand-700">
            <label htmlFor="userType">Account type</label>
            <select
              id="userType"
              value={userType}
              onChange={(e) => setUserType(e.target.value as UserType)}
              className="rounded-md border border-brand-700/15 bg-white px-2 py-1 text-xs text-brand-900 focus:border-brand-600 focus:ring-2 focus:ring-brand-200"
            >
              <option value="customer">Customer</option>
              <option value="provider">Provider</option>
            </select>
          </div>
        )}
      </div>
      <form className="space-y-3" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-brand-700" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-md border border-brand-700/15 bg-white px-3 py-2 text-sm text-brand-900 outline-none ring-0 transition focus:border-brand-600 focus:ring-2 focus:ring-brand-200"
            placeholder="you@example.com"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-semibold text-brand-700" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-md border border-brand-700/15 bg-white px-3 py-2 text-sm text-brand-900 outline-none ring-0 transition focus:border-brand-600 focus:ring-2 focus:ring-brand-200"
            placeholder="••••••••"
          />
          <p className="text-[11px] text-brand-700/70">Min 6 characters. Add OTP later.</p>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md bg-brand-700 px-4 py-2 text-sm font-semibold text-white shadow transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? "Working..." : mode === "signin" ? "Sign In" : "Create Account"}
        </button>
      </form>
      {(message || error) && (
        <div
          className={`mt-3 rounded-md px-3 py-2 text-sm ${
            error ? "bg-red-50 text-red-700 ring-1 ring-red-200" : "bg-brand-50 text-brand-800 ring-1 ring-brand-200"
          }`}
        >
          {error || message}
        </div>
      )}
    </div>
  );
}
