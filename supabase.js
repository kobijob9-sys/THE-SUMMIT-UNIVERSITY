// Supabase browser client for Summit University.
// This is the public anon key; never place a service_role key in browser code.
const SUPABASE_URL = "https://ifbarirvnntkhuuooxbt.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlmYmFyaXJ2bnntkhuuooxbtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5MzY3MDUsImV4cCI6MjExMTUxMjcwNX0.-Hhjv-9CAWlXQ-1i_KrVLNE1K_nLLKMEM6ZRxbB2Nd8";
window.summitDB = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
