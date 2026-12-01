/**
 * Application environment configuration.
 *
 * Fill in `supabaseUrl` and `supabaseAnonKey` from your Supabase project
 * (Project Settings -> API) to enable live Supabase database reads,
 * contact inquiry storage, and lightweight view analytics.
 *
 * Leave them empty to run 100% locally with built-in portfolio data and Web3Forms.
 * Never place a `service_role` key here.
 */
export const environment = {
  production: false,
  supabaseUrl: 'https://iuxoyazbncehrnqmwdno.supabase.co',
  supabaseAnonKey: 'sb_publishable_QG6u5LccSSyZDqH_fWExcQ_be7HXt97',
  portfolioTable: 'portfolio_documents',
  inquiriesTable: 'research_inquiries',
  analyticsTable: 'portfolio_views'
};
