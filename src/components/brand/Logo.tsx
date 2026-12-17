import Image from 'next/image';
import { site, type Locale } from '@/config/site';

export function Logo({ locale = 'en', compact = false }: { locale?: Locale; compact?: boolean }) {
  return <span className={`brand${compact ? ' brand--compact' : ''}`}>
    <Image src={site.logo || '/brand/official-logo.svg'} width={50} height={42} alt="" priority className="brand__mark" />
    <span className="brand__word" lang={locale}>{site.name[locale]}<span className="brand__period">.</span></span>
  </span>;
}
