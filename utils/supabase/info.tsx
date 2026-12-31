// Public browser configuration only. Never put a service role key here.
export const projectId = import.meta.env.VITE_SUPABASE_PROJECT_ID?.trim() ?? "";
export const publicAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() ?? "";
