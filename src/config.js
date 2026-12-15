/** Do not publish a guessed business domain. Use a local origin for an offline build. */
export function siteConfig(env = process.env) {
  const host = env.VERCEL_PROJECT_PRODUCTION_URL || env.VERCEL_URL
  const url = new URL(env.SITE_URL || (host ? 'https://' + host : 'http://localhost:3000'))
  if (url.username || url.password || url.pathname !== '/' || url.search || url.hash ||
      (url.protocol !== 'https:' && url.hostname !== 'localhost')) {
    throw new Error('SITE_URL must be a secure origin without a path or credentials.')
  }
  return {
    origin: url.origin,
    indexable: env.VERCEL_ENV === 'production' && Boolean(host || env.SITE_URL),
    delivery: Boolean(env.RESEND_API_KEY && env.INQUIRY_FROM && env.INQUIRY_TO)
  }
}
