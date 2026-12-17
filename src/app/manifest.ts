import type { MetadataRoute } from 'next';
import { site } from '@/config/site';

export default function manifest(): MetadataRoute.Manifest {
  return { name: site.name.en, short_name: site.name.en, description: 'Independent digital studio for considered design and software engineering.', start_url: '/en', display: 'standalone', background_color: '#fcfbf8', theme_color: '#fcfbf8', lang: 'en', dir: 'ltr', icons: [{ src: '/favicon.svg', type: 'image/svg+xml', sizes: 'any' }] };
}
