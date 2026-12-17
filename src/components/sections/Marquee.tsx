import type { Locale } from '@/config/site';
import { services, serviceText } from '@/content/services';
import { technologyGroups } from '@/config/site';

export function Marquee({ locale }: { locale: Locale }) {
  const items = [...services.map((service) => serviceText(service, locale).title), ...technologyGroups.flatMap((group) => group.items)];
  const row = items.map((item, index) => <span className="marquee__item" key={`${item}-${index}`}>{item}<i aria-hidden="true">✳</i></span>);
  return <div className="marquee" aria-hidden="true" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
    <div className="marquee__track">{row}{row}</div>
  </div>;
}
