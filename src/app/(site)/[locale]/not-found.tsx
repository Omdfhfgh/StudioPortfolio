import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
export default async function NotFound() { const t = await getTranslations('common'); return <section className="not-found shell"><span className="not-found__mark">404</span><h1>{t('notFound')}</h1><p>{t('notFoundText')}</p><Link href="/" className="button button--dark">{t('home')} <span aria-hidden="true">↗</span></Link></section>; }
