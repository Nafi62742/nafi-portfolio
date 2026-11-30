/**
 * Optional Supabase connection.
 *
 * Leave supabaseUrl and supabaseAnonKey empty to run offline using data/portfolio-data.js.
 * To load portfolio content from Supabase AND store contact inquiries in Postgres,
 * fill in your project URL and public anon key (see README.md).
 *
 * Security: The anon key is safe in client code ONLY because Row Level Security (RLS)
 * in supabase/schema.sql restricts `portfolio_documents` to read-only and
 * `research_inquiries` to insert-only. Never put a service_role key here.
 */
window.PORTFOLIO_CONFIG = {
  supabaseUrl: '',                       // e.g. 'https://xxxxxxxx.supabase.co'
  supabaseAnonKey: '',                   // your project's public "anon" key
  table: 'portfolio_documents',
  rowId: 'main',
  inquiriesTable: 'research_inquiries'
};
