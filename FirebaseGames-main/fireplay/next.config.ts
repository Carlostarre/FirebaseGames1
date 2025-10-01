// next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,

  // Exponer variables si quieres usar process.env en client-side JS (opcional, porque NEXT_PUBLIC ya lo hace)
  env: {
    NEXT_PUBLIC_RAWG_API_KEY: process.env.NEXT_PUBLIC_RAWG_API_KEY,
  },

  images: {
    // ✅ Nuevo método recomendado por Next.js para cargar imágenes externas
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'media.rawg.io',
        pathname: '/**',
      },
    ],
  },
};


export default nextConfig;
