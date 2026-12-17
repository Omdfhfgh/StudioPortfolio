import { phones, site } from '@/config/site';

export type ChannelIcon = 'mail' | 'phone' | 'whatsapp' | 'linkedin' | 'github';

export type Channel = {
  id: string;
  label: { en: string; ar: string };
  value: string;
  href: string;
  icon: ChannelIcon;
  external?: boolean;
};

export const channels: Channel[] = [
  { id: 'email', label: { en: 'Email', ar: 'البريد الإلكتروني' }, value: site.email, href: site.emailHref, icon: 'mail' },
  ...phones.map((phone, index) => ({
    id: `phone-${index}`,
    label: { en: index === 0 ? 'Phone' : 'Second phone', ar: index === 0 ? 'هاتف' : 'هاتف ثانٍ' },
    value: phone.display,
    href: `tel:${phone.intl}`,
    icon: 'phone' as const,
  })),
  ...(site.whatsapp
    ? [{ id: 'whatsapp', label: { en: 'WhatsApp', ar: 'واتساب' }, value: 'WhatsApp', href: site.whatsapp, icon: 'whatsapp' as const, external: true }]
    : []),
  ...(site.github
    ? [{ id: 'github', label: { en: 'GitHub', ar: 'جيت هاب' }, value: 'GitHub', href: site.github, icon: 'github' as const, external: true }]
    : []),
  ...(site.linkedin
    ? [{ id: 'linkedin', label: { en: 'LinkedIn', ar: 'لينكد إن' }, value: 'LinkedIn', href: site.linkedin, icon: 'linkedin' as const, external: true }]
    : []),
];
