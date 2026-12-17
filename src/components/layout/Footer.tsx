import { ArrowUpRight, Briefcase, Code2, Mail, MessageCircle, Phone } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { site, type Locale } from '@/config/site';
import { channels, type ChannelIcon } from '@/content/contact';
import { Logo } from '@/components/brand/Logo';

const icons: Record<ChannelIcon, typeof Mail> = { mail: Mail, phone: Phone, whatsapp: MessageCircle, github: Code2, linkedin: Briefcase };

export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations('footer');
  const year = new Date().getFullYear();
  const navLinks = [
    ['/work', locale === 'ar' ? 'أعمالنا' : 'Work'],
    ['/services', locale === 'ar' ? 'خدماتنا' : 'Services'],
    ['/about', locale === 'ar' ? 'الاستوديو' : 'About'],
    ['/contact', locale === 'ar' ? 'تواصل' : 'Contact'],
  ] as const;
  return <footer className="footer" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
    <div className="footer__main shell">
      <div className="footer__brand">
        <Link href="/" aria-label={`${site.name[locale]} — ${locale === 'ar' ? 'الرئيسية' : 'home'}`}><Logo locale={locale} /></Link>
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
        <div className="footer__channels">
          {channels.map((channel) => {
            const Icon = icons[channel.icon];
            return <a key={channel.id} href={channel.href} target={channel.external ? '_blank' : undefined} rel={channel.external ? 'noopener noreferrer' : undefined} dir="ltr">
              <Icon size={14} aria-hidden="true" />
              <span>{channel.value}</span>
            </a>;
          })}
        </div>
      </div>
    </div>
    <div className="footer__bottom shell">
      <p>© {year} {site.name[locale]}. {t('rights')}</p>
      <div><span className="footer__preview">{t('sample')}</span><Link href="/privacy">{locale === 'ar' ? 'الخصوصية' : 'Privacy'}</Link><a href="#top" aria-label={locale === 'ar' ? 'العودة للأعلى' : 'Back to top'}>{locale === 'ar' ? 'للأعلى ↑' : 'Back to top ↑'}</a></div>
    </div>
  </footer>;
}
