import React from 'react';
import { Helmet } from 'react-helmet-async';
import { SITE_URL, DEFAULT_OG_IMAGE } from './schema';
import type { SupportedLang } from '../../translations';

interface SEOProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: 'website' | 'article';
  keywords?: string;
  noindex?: boolean;
  lang?: SupportedLang;
  jsonLd?: object | object[];
}

const LOCALE_MAP: Record<SupportedLang, string> = {
  ro: 'ro_MD',
  en: 'en_US',
  ru: 'ru_MD',
};

const SEO: React.FC<SEOProps> = ({
  title,
  description,
  path = '/',
  image = DEFAULT_OG_IMAGE,
  type = 'website',
  keywords,
  noindex = false,
  lang = 'ro',
  jsonLd,
}) => {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const baseUrl = `${SITE_URL}${cleanPath}`;
  const canonicalUrl = lang === 'ro' ? baseUrl : `${baseUrl}?lang=${lang}`;
  const fullTitle = title.includes('Arcgeodat') ? title : `${title} | Arcgeodat Moldova`;
  const primaryLocale = LOCALE_MAP[lang];

  return (
    <Helmet htmlAttributes={{ lang }}>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <link rel="canonical" href={canonicalUrl} />
      {noindex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow, max-image-preview:large" />
      )}

      {!noindex && (
        <>
          <link rel="alternate" hrefLang="ro-MD" href={baseUrl} />
          <link rel="alternate" hrefLang="ro" href={baseUrl} />
          <link rel="alternate" hrefLang="ru-MD" href={`${baseUrl}?lang=ru`} />
          <link rel="alternate" hrefLang="en" href={`${baseUrl}?lang=en`} />
          <link rel="alternate" hrefLang="x-default" href={baseUrl} />
        </>
      )}

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="Arcgeodat" />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="Arcgeodat - Servicii Geodezice și Cadastrale în Moldova" />
      <meta property="og:locale" content={primaryLocale} />
      {primaryLocale !== 'ro_MD' && <meta property="og:locale:alternate" content="ro_MD" />}
      {primaryLocale !== 'en_US' && <meta property="og:locale:alternate" content="en_US" />}
      {primaryLocale !== 'ru_MD' && <meta property="og:locale:alternate" content="ru_MD" />}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;
