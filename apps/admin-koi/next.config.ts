import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  trailingSlash: false,
  reactStrictMode: true,
  allowedDevOrigins: ['koi-backoffice-dev.sunar.dev'],
  // R10: env files hold the unified names. SITE_NAME is browser-facing, so it
  // is exposed under the NEXT_PUBLIC_* name the code reads. BACKEND_INTERNAL_URL
  // stays server-only (see CLAUDE.md).
  env: {
    NEXT_PUBLIC_SITE_NAME: process.env.SITE_NAME
  },
  transpilePackages: ['@koi/ui'],
  logging: {
    fetches: {
      fullUrl: true
    }
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }]
      }
    ];
  }
};

export default nextConfig;
