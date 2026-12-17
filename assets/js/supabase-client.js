// Klien Supabase untuk website Bahasa Arab MTs Kelas VIII.
// Publishable key aman untuk frontend; JANGAN pernah menaruh secret/service_role key di sini.
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const config = window.BAHASA_ARAB_CONFIG || {};
const supabaseUrl = config.supabaseUrl;
const supabasePublishableKey = config.supabasePublishableKey;

if (!supabaseUrl || !supabasePublishableKey) {
  throw new Error("Konfigurasi Supabase belum lengkap. Periksa assets/js/config.js.");
}

export const supabase = createClient(supabaseUrl, supabasePublishableKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
    storage: window.localStorage
  }
});

export async function getSupabaseSession() {
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  return data.session;
}
