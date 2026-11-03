import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  /* config options here */
  //cacheComponents: true,
  //partialPrefetching: true,
  reactCompiler: true,
  devIndicators: false,

  env: {
    APP_ENV: process.env.APP_ENV,
    APP_URL: process.env.APP_URL,
    APP_DOMAIN: process.env.APP_DOMAIN,
    SERVER_URL: process.env.SERVER_URL,
    GOOGLE_RECAPTCHA_SITE_KEY: process.env.GOOGLE_RECAPTCHA_SITE_KEY,
  },

  experimental: {
    inlineCss: true, // Заставляет Next.js 16 встраивать CSS-чанки прямо в HTML
  },

  images: {
    //Для доступу к изображениям на локальном сервере
    dangerouslyAllowLocalIP: true,

    formats: ['image/avif', 'image/webp'],

    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'avatars.yandex.net',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'pingou-shop-server.vercel.app',
      },
      { hostname: '*.public.blob.vercel-storage.com' },
      {
        protocol: 'https',
        hostname: 'pinguo-shop-server.vercel.app',
        port: '4000',
        pathname: '/api/uploads/**',
      },
    ],
  },

  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
}

export default nextConfig
