// Supabase Configuration
// Replace these with your actual Supabase project credentials
// Get them from: https://app.supabase.com -> Your Project -> Settings -> API

const SUPABASE_URL = "https://nfplgnhpnifnmcdnzzzg.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5mcGxnbmhwbmlmbm1jZG56enpnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ5NjExNzgsImV4cCI6MjA4MDUzNzE3OH0.603Aaqp2ZSA-HcNVKJtlIo00dQEsqLjytbXdoME3thg";

// Initialize Supabase client
// The supabase library from CDN is loaded before this script
const supabase = (() => {
  const supabaseLib = window.supabase;
  return supabaseLib.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
})();
