import type { MetadataRoute } from 'next';
import { site } from '@/config/site';
import { listPublishedProjects } from '@/lib/admin/store';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await listPublishedProjects();
  if (!site.indexable) return [];
  const routes = ['', '/work', '/services', '/about', '/contact', '/privacy'];
  const localized = routes.flatMap((route) => ['en', 'ar'].map((locale) => ({
    url: `${site.url}/${locale}${route}`,
    alternates: { languages: { en: `${site.url}/en${route}`, ar: `${site.url}/ar${route}`, 'x-default': `${site.url}/en${route}` } },
  })));
  const caseStudies = projects.flatMap((project) => ['en', 'ar'].map((locale) => ({
    url: `${site.url}/${locale}/work/${project.slug}`,
    alternates: { languages: { en: `${site.url}/en/work/${project.slug}`, ar: `${site.url}/ar/work/${project.slug}`, 'x-default': `${site.url}/en/work/${project.slug}` } },
  })));
  return [...localized, ...caseStudies];
}
