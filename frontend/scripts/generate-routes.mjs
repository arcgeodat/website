import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const dist = path.join(rootDir, 'dist');
const indexPath = path.join(dist, 'index.html');
const baseHtml = fs.readFileSync(indexPath, 'utf8');

const business = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'src', 'components', 'seo', 'business.json'), 'utf8')
);
const SITE_URL = business.siteUrl;

const homeJsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${SITE_URL}/#business`,
    name: business.name,
    legalName: business.legalName,
    description: business.description,
    url: SITE_URL,
    logo: business.logo,
    image: business.ogImage,
    telephone: business.telephone,
    email: business.email,
    priceRange: business.priceRange,
    address: {
      '@type': 'PostalAddress',
      streetAddress: business.street,
      addressLocality: business.city,
      addressRegion: business.region,
      postalCode: business.postalCode,
      addressCountry: business.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: business.latitude,
      longitude: business.longitude,
    },
    areaServed: {
      '@type': 'Country',
      name: 'Moldova',
    },
    openingHoursSpecification: business.openingHours.map((slot) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: slot.dayOfWeek,
      opens: slot.opens,
      closes: slot.closes,
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: business.name,
    publisher: { '@id': `${SITE_URL}/#business` },
    inLanguage: ['ro-MD', 'ru-MD', 'en'],
  },
];

// 1. Clean SPA fallback in 404.html (without home LCP preload)
const fallbackHtml = baseHtml.replace(/<link rel="preload"[^>]*\/engineer\.webp[^>]*>\s*/g, '');
fs.writeFileSync(path.join(dist, '404.html'), fallbackHtml);

// 2. Enrich root dist/index.html with hreflang & static JSON-LD for crawlers that skip JS
const homeHreflang = [
  `  <meta name="robots" content="index, follow, max-image-preview:large" />`,
  `  <link rel="alternate" hreflang="ro-MD" href="${SITE_URL}/" />`,
  `  <link rel="alternate" hreflang="ro" href="${SITE_URL}/" />`,
  `  <link rel="alternate" hreflang="ru-MD" href="${SITE_URL}/?lang=ru" />`,
  `  <link rel="alternate" hreflang="en" href="${SITE_URL}/?lang=en" />`,
  `  <link rel="alternate" hreflang="x-default" href="${SITE_URL}/" />`,
  `  <script type="application/ld+json">${JSON.stringify(homeJsonLd)}</script>`,
].join('\n');

const enrichedHome = baseHtml.replace('</head>', `${homeHreflang}\n</head>`);
fs.writeFileSync(indexPath, enrichedHome);

// 3. Generate static HTTP-200 route directories with dedicated SEO meta tags
const staticRoutes = [
  {
    dir: 'contact',
    title: 'Contact - Cere o Ofertă | Arcgeodat Moldova',
    description:
      'Contactează Arcgeodat pentru servicii geodezice și cadastrale în Moldova. Cere o ofertă gratuită prin telefon, email sau formularul online.',
    url: `${SITE_URL}/contact`,
    robots: 'index, follow, max-image-preview:large',
    hreflang: true,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        url: `${SITE_URL}/contact`,
        mainEntity: { '@id': `${SITE_URL}/#business` },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Acasă', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Contact', item: `${SITE_URL}/contact` },
        ],
      },
    ],
  },
  {
    dir: 'portfolio',
    title: 'Portofoliu - Proiecte Realizate | Arcgeodat Moldova',
    description:
      'Portofoliu de proiecte geodezice și cadastrale realizate de Arcgeodat în Moldova: studii de caz, ridicări topografice și documentație cadastrală.',
    url: `${SITE_URL}/portfolio`,
    robots: 'noindex, nofollow',
    hreflang: false,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Acasă', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Portofoliu', item: `${SITE_URL}/portfolio` },
      ],
    },
  },
];

for (const route of staticRoutes) {
  let html = fallbackHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${route.title}</title>`)
    .replace(
      /<meta name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${route.description}" />`
    )
    .replace(
      /<link rel="canonical"[^>]*\/>/,
      `<link rel="canonical" href="${route.url}" />`
    )
    .replace(
      /<meta property="og:url"[^>]*\/>/,
      `<meta property="og:url" content="${route.url}" />`
    )
    .replace(
      /<meta property="og:title"[^>]*\/>/,
      `<meta property="og:title" content="${route.title}" />`
    )
    .replace(
      /<meta property="og:description"[\s\S]*?\/>/,
      `<meta property="og:description" content="${route.description}" />`
    )
    .replace(
      /<meta name="twitter:title"[^>]*\/>/,
      `<meta name="twitter:title" content="${route.title}" />`
    )
    .replace(
      /<meta name="twitter:description"[\s\S]*?\/>/,
      `<meta name="twitter:description" content="${route.description}" />`
    );

  const extraTags = [
    `  <meta name="robots" content="${route.robots}" />`,
    ...(route.hreflang
      ? [
          `  <link rel="alternate" hreflang="ro-MD" href="${route.url}" />`,
          `  <link rel="alternate" hreflang="ro" href="${route.url}" />`,
          `  <link rel="alternate" hreflang="ru-MD" href="${route.url}?lang=ru" />`,
          `  <link rel="alternate" hreflang="en" href="${route.url}?lang=en" />`,
          `  <link rel="alternate" hreflang="x-default" href="${route.url}" />`,
        ]
      : []),
    `  <script type="application/ld+json">${JSON.stringify(route.jsonLd)}</script>`,
  ].join('\n');

  html = html.replace('</head>', `${extraTags}\n</head>`);

  const targetDir = path.join(dist, route.dir);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html);
}

console.log('Generated static route HTML files: /, /contact, /portfolio, and 404.html');
