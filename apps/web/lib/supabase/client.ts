import { createClient, type SupabaseClient } from "@supabase/supabase-js";

type CreateClientParams = {
  supabaseUrl?: string;
  supabaseKey?: string;
};

export function createSupabaseBrowserClient(
  params: CreateClientParams = {}
): SupabaseClient {
  const supabaseUrl = params.supabaseUrl ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = params.supabaseKey ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error("Missing Supabase URL or anon key. Did you set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY?");
  }

  return createClient(supabaseUrl, supabaseKey);
}

export function createSupabaseServiceClient(
  params: CreateClientParams = {}
): SupabaseClient {
  const supabaseUrl = params.supabaseUrl ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = params.supabaseKey ?? process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceKey) {
    throw new Error("Missing Supabase URL or service role key. Check NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.");
  }

  return createClient(supabaseUrl, serviceKey, { auth: { autoRefreshToken: false, persistSession: false } });
}
