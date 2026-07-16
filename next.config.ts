import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '0edx89zhjrasqnjf.public.blob.vercel-storage.com',
      },
    ],
  },
};

export default nextConfig;
