/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  // English is the default language: served at / (from app/[lang] with lang=en), never at /en
  async redirects() {
    return [{ source: '/en', destination: '/', permanent: true }]
  },
  async rewrites() {
    return [{ source: '/', destination: '/en' }]
  },
  async headers() {
    const securityHeaders = [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
    ]

    if (process.env.NODE_ENV === 'production') {
      securityHeaders.push({ key: 'Strict-Transport-Security', value: 'max-age=63072000' })
    }

    return [{ source: '/:path*', headers: securityHeaders }]
  },
}

export default nextConfig
