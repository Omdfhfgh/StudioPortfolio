import type { MetadataRoute } from 'next';
import { site } from '@/config/site';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name.en} — ${site.name.ar}`,
    short_name: site.name.en,
    description: 'Kodar is an independent design and development studio building clear, useful digital products.',
    start_url: '/en',
    display: 'standalone',
    background_color: '#fcfbf8',
    theme_color: '#2a4166',
    lang: 'en',
    dir: 'ltr',
    icons: [
      { src: '/icons/icon-192.png', type: 'image/png', sizes: '192x192' },
      { src: '/icons/icon-512.png', type: 'image/png', sizes: '512x512' },
      { src: '/favicon.svg', type: 'image/svg+xml', sizes: 'any' },
    ],
  };
}
