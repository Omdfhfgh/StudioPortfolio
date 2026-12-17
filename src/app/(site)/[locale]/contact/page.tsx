import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Briefcase, Code2, Mail, MessageCircle, Phone } from 'lucide-react';
import { PageIntro } from '@/components/sections/PageIntro';
import { ContactForm } from '@/components/contact/ContactForm';
import { isLocale, site, type Locale } from '@/config/site';
import { channels, type ChannelIcon } from '@/content/contact';
import { pageMetadata, breadcrumbJsonLd } from '@/lib/metadata';

const icons: Record<ChannelIcon, typeof Mail> = { mail: Mail, phone: Phone, whatsapp: MessageCircle, github: Code2, linkedin: Briefcase };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> { const { locale: raw } = await params; if (!isLocale(raw)) return {}; const t = await getTranslations({ locale: raw, namespace: 'contact' }); return pageMetadata({ locale: raw as Locale, pathname: '/contact', title: t('title').replace(/\\n/g, ' '), description: t('intro') }); }

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const t = await getTranslations('contact');
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(locale, [{ label: locale === 'ar' ? 'الرئيسية' : 'Home', href: '/' }, { label: locale === 'ar' ? 'تواصل' : 'Contact', href: '/contact' }])) }} />
    <PageIntro locale={locale} eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />
    <section className="contact-index section shell" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <div className="contact-index__aside">
        <h2>{t('asideTitle')}</h2>
        <p>{t('asideText')}</p>
        <div className="contact-direct">
          <p className="eyebrow">{t('direct')}</p>
          {channels.map((channel) => {
            const Icon = icons[channel.icon];
            return <a href={channel.href} key={channel.id} target={channel.external ? '_blank' : undefined} rel={channel.external ? 'noopener noreferrer' : undefined}>
              <Icon size={17} strokeWidth={1.4} aria-hidden="true" />
              <span dir="ltr">{channel.value}</span>
            </a>;
          })}
        </div>
        <p className="contact-availability">{t('availability')}</p>
      </div>
      <div className="contact-index__form">
        <ContactForm locale={locale} />
        <p className="contact-config-note">{locale === 'ar' ? `الرسائل تُرسل إلى ${site.email}. ويمكنك دائمًا مراسلتنا من تطبيق البريد مباشرة.` : `Messages go to ${site.email}. You can always write to us straight from your mail app.`}</p>
      </div>
    </section>
  </>;
}
