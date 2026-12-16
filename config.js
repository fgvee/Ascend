/*
 * Ascend AP site settings.
 *
 * The site works without any settings: students can study as guests and their
 * progress stays in this browser. To turn on accounts and cloud sync, follow
 * SETUP.md, create a Supabase project, and paste these two public values:
 *
 *   supabaseUrl:     Project Settings > API > Project URL
 *   supabaseAnonKey: Project Settings > API > anon / publishable key
 *
 * Only use the public anon or publishable key here. Never put a service_role
 * key or a secret key in a public website.
 */
window.APP_CONFIG = {
  supabaseUrl: "",
  supabaseAnonKey: ""
};
