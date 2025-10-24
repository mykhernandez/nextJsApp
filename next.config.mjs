/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },

  experimental: {
    proxyTimeout: 120000,
  },

  async rewrites() {
    if (process.env.NODE_ENV === 'development') {
      const backend =
        process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4006';
      return [
        {
          source: '/backendapi/:path*',
          destination: `${backend}/:path*`,
        },
      ];
    }
    return [];
  },
};

export default nextConfig;