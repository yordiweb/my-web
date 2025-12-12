// Supabase Configuration
// Replace these with your actual Supabase project credentials
// Get them from: https://app.supabase.com -> Your Project -> Settings -> API

const SUPABASE_URL = "https://nfplgnhpnifnmcdnzzzg.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5mcGxnbmhwbmlmbm1jZG56enpnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ5NjExNzgsImV4cCI6MjA4MDUzNzE3OH0.603Aaqp2ZSA-HcNVKJtlIo00dQEsqLjytbXdoME3thg";

// Initialize Supabase client
// The supabase library from CDN is loaded before this script
// Note: The Supabase CDN script must be loaded before this file
const supabase = (() => {
  // The Supabase CDN (@supabase/supabase-js@2) exposes 'supabase' as a global function
  // Access it from the global scope (window in browser, globalThis in modern JS)
  const globalObj =
    typeof window !== "undefined"
      ? window
      : typeof globalThis !== "undefined"
      ? globalThis
      : this;

  // Get the supabase library from global scope
  // Use a different variable name to avoid shadowing
  const supabaseFactory = globalObj?.supabase;

  if (!supabaseFactory || typeof supabaseFactory.createClient !== "function") {
    const availableKeys = globalObj
      ? Object.keys(globalObj).filter((k) =>
          k.toLowerCase().includes("supabase")
        )
      : [];
    console.error("Supabase library not found.", {
      hasWindow: typeof window !== "undefined",
      hasGlobalThis: typeof globalThis !== "undefined",
      availableSupabaseKeys: availableKeys,
      supabaseFactoryType: typeof supabaseFactory,
      globalObjKeys: globalObj ? Object.keys(globalObj).slice(0, 20) : [],
    });
    throw new Error(
      'Supabase library not loaded. Please ensure the Supabase CDN script is loaded before this config.js file:\n<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>'
    );
  }

  return supabaseFactory.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
})();
