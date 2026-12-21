export const ENV = {
  appId: process.env.VITE_APP_ID || "jcp-website",
  cookieSecret: process.env.JWT_SECRET ?? "",
  databaseUrl: process.env.DATABASE_URL ?? "",
  // Single admin account for email + password sign-in.
  adminEmail: (process.env.ADMIN_EMAIL ?? "").trim().toLowerCase(),
  adminPasswordHash: process.env.ADMIN_PASSWORD_HASH ?? "",
  ownerOpenId: process.env.ADMIN_EMAIL
    ? `email:${process.env.ADMIN_EMAIL.trim().toLowerCase()}`
    : "",
  isProduction: process.env.NODE_ENV === "production",
  // Manus Forge (AI, notifications) is not available off Manus; these stay
  // empty so those features report "not configured" instead of calling out.
  forgeApiUrl: process.env.BUILT_IN_FORGE_API_URL ?? "",
  forgeApiKey: process.env.BUILT_IN_FORGE_API_KEY ?? "",
  // Supabase Storage for uploaded media.
  supabaseUrl: process.env.SUPABASE_URL ?? "",
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY ?? "",
  supabaseBucket: process.env.SUPABASE_STORAGE_BUCKET || "media",
  supabasePrivateBucket: process.env.SUPABASE_PRIVATE_BUCKET || "private",
  // Shared secret Vercel Cron sends as "Authorization: Bearer <CRON_SECRET>".
  cronSecret: process.env.CRON_SECRET ?? "",
};
