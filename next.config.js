/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.dummyjson.com',
      },
      {
        protocol: 'https',
        hostname: 'dummyjson.com',
      },
      {
        // DummyJSON uses robohash for some user avatar images
        protocol: 'https',
        hostname: 'robohash.org',
      },
      {
        // Some product images are served from i.dummyjson.com
        protocol: 'https',
        hostname: 'i.dummyjson.com',
      },
    ],
  },
};

module.exports = nextConfig;
