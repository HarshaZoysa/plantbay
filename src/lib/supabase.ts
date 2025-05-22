
import { createClient } from '@supabase/supabase-js';

// Default values for development (these will be replaced by actual values in production)
const FALLBACK_URL = 'https://your-project.supabase.co';
const FALLBACK_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZha2VrZXkiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTYzMDM5OTQ2MCwiZXhwIjoxOTQ1OTc1NDYwfQ.FrF9xEmmUPBLFHno0C2r5XDXZt4KNMJvI_HuFCJAW9o';

// Get environment variables with fallbacks for development
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || FALLBACK_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || FALLBACK_KEY;

// Console logs for debugging
console.log('Supabase URL:', supabaseUrl);
console.log('Supabase Key:', supabaseAnonKey ? 'Key is set' : 'Key is missing');

// Create Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Export a helper function to check if Supabase is properly configured
export const isSupabaseConfigured = () => {
  return supabaseUrl !== FALLBACK_URL && supabaseAnonKey !== FALLBACK_KEY;
};
