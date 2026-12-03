/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  optimizeFonts: false,
  poweredByHeader: false,
  compress: true,
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
