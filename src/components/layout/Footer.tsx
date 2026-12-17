import { ArrowUpRight, Mail } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { site, type Locale } from '@/config/site';
import { Logo } from '@/components/brand/Logo';

export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations('footer');
  const year = new Date().getFullYear();
  const links = [
    site.email ? { href: `mailto:${site.email}`, label: 'Email', icon: Mail } : undefined,
    site.github ? { href: site.github, label: 'GitHub', icon: ArrowUpRight } : undefined,
    site.linkedin ? { href: site.linkedin, label: 'LinkedIn', icon: ArrowUpRight } : undefined,
    site.whatsapp ? { href: site.whatsapp, label: 'WhatsApp', icon: ArrowUpRight } : undefined,
  ].filter((link): link is NonNullable<typeof link> => Boolean(link));
  const navLinks = [
    ['/work', locale === 'ar' ? 'أعمالنا' : 'Work'],
    ['/services', locale === 'ar' ? 'خدماتنا' : 'Services'],
    ['/about', locale === 'ar' ? 'الاستوديو' : 'About'],
    ['/contact', locale === 'ar' ? 'تواصل' : 'Contact'],
  ] as const;
  return <footer className="footer" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
    <div className="footer__main shell">
      <div className="footer__brand">
        <Link href="/" aria-label="Studio — home"><Logo locale={locale} /></Link>
        <p lang={locale}>{t('description')}</p>
        <span className="footer__location">{t('location')}</span>
      </div>
      <div className="footer__nav-group">
        <p className="footer__label">{t('navigation')}</p>
        <nav className="footer__nav" aria-label={t('navigation')}>
          {navLinks.map(([href, label]) => <Link href={href} key={href}>{label} <ArrowUpRight size={13} aria-hidden="true" /></Link>)}
        </nav>
      </div>
      <div className="footer__connect">
        <p className="footer__label">{t('connect')}</p>
        {links.length ? links.map((link) => {
          const Icon = link.icon;
          return <a href={link.href} key={link.label} target={link.href.startsWith('https:') ? '_blank' : undefined} rel={link.href.startsWith('https:') ? 'noopener noreferrer' : undefined}>{link.label}<Icon size={14} aria-hidden="true" /></a>;
        }) : <p className="footer__pending">{locale === 'ar' ? 'قنوات التواصل المباشرة قيد التجهيز.' : 'Direct contact channels are being prepared.'}</p>}
      </div>
    </div>
    <div className="footer__bottom shell">
      <p>© {year} {site.name[locale]}. {t('rights')}</p>
      <div><span className="footer__preview">{t('sample')}</span><Link href="/privacy">{locale === 'ar' ? 'الخصوصية' : 'Privacy'}</Link><a href="#top" aria-label={locale === 'ar' ? 'العودة للأعلى' : 'Back to top'}>{locale === 'ar' ? 'للأعلى ↑' : 'Back to top ↑'}</a></div>
    </div>
  </footer>;
}
