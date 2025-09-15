/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.mirakitech.com',
      },
    ],
  },
};

module.exports = nextConfig;
