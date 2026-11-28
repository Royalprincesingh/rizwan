/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: ['localhost:3000', '192.168.1.10:3000', '192.168.1.10', '127.0.0.1:3000'],
};

export default nextConfig;
