'use client';
import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) { const t = useTranslations('common'); useEffect(() => { console.error('Studio route error', error); }, [error]); return <section className="not-found shell"><span className="not-found__mark">!</span><h1>{t('errorTitle')}</h1><p>{t('errorText')}</p><button className="button button--dark" onClick={() => reset()}>{t('retry')} <span aria-hidden="true">↗</span></button></section>; }
