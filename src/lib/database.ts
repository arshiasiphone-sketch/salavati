// Neon Marketplace variables are namespaced by the integration as STDATA_*.
// DATABASE_URL remains the preferred override for local and standard deploys.
export const databaseURL = process.env.DATABASE_URL || process.env.STDATA_DATABASE_URL;
export const hasPostgresDatabase = Boolean(databaseURL?.startsWith("postgres"));
