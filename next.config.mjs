/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactStrictMode: true,
  
  // Image optimization - disable for now since we use custom compositions
  images: {
    unoptimized: true,
  },
  
  // Turbopack configuration for path aliases
  turbopack: {
    resolveAlias: {
      '@/*': './src/*',
    },
  },
  
  // Security headers
  async headers() {
    const previewHeaders = process.env.NETLIFY === 'true' && process.env.CONTEXT !== 'production'
      ? [{ key: 'X-Robots-Tag', value: 'noindex' }]
      : [];

    return [
      {
        source: '/:path*',
        headers: [
          ...previewHeaders,
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
  },
  
  async redirects() {
    return [
      { source: '/agencia', destination: '/#agencia', permanent: true },
      { source: '/proceso', destination: '/#proceso', permanent: true },
      { source: '/contacto', destination: '/#contacto', permanent: true },
    ];
  },

  // Robots.txt and sitemap.xml generation
  async rewrites() {
    return [
      {
        source: '/robots.txt',
        destination: '/api/robots',
      },
      {
        source: '/sitemap.xml',
        destination: '/api/sitemap',
      },
    ];
  },
};

export default nextConfig;