/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return {beforeFiles:[{source:'/images/:asset*',destination:'/api/site-image/images/:asset*'},{source:'/logo/:asset*',destination:'/api/site-image/logo/:asset*'},...['favicon.ico','favicon.svg','apple-touch-icon.png','apple-touch-icon-precomposed.png'].map(asset=>({source:'/'+asset,destination:'/api/site-image/'+asset}))],afterFiles:[],fallback:[]};
  },
  allowedDevOrigins: [
    'localhost:3000',
    '127.0.0.1:3000',
    '*.e2b.app',
    '*.e2b.dev',
  ],
};

export default nextConfig;
