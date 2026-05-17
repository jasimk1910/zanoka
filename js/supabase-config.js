// supabase-config.js
window.supabaseUrl = "https://egfunvwbrvpxugasexwp.supabase.co";
window.supabaseKey = "sb_publishable_rlmFLrKycSP41eiwSI1qvg_jZ5cz_v1";

if (typeof supabase !== 'undefined') {
    window.supabaseClient = supabase.createClient(window.supabaseUrl, window.supabaseKey);
} else {
    console.error("Supabase CDN script not loaded properly.");
}
