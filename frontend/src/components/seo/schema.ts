import business from './business.json';

export const SITE_URL = business.siteUrl;
export const DEFAULT_OG_IMAGE = business.ogImage;
export const BUSINESS = business;

export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#business`,
  name: business.name,
  legalName: business.legalName,
  description: business.description,
  url: SITE_URL,
  logo: business.logo,
  image: DEFAULT_OG_IMAGE,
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
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Servicii geodezice și cadastrale',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Documentație cadastrală',
          description:
            'Întocmirea documentației cadastrale pentru terenuri și construcții, inclusiv delimitări și înregistrare la cadastru.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Ridicări topografice',
          description:
            'Ridicări topografice de precizie pentru proiectare, construcții și amenajare teritorială.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Măsurători cadastrale',
          description:
            'Măsurători cadastrale pentru delimitarea proprietății, inclusiv trasare în teren.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Modelare 3D a terenului',
          description:
            'Modele digitale 3D ale terenului (DTM/DSM) pentru proiectare și analiză geospațială.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Consultanță geodezică',
          description:
            'Consultanță profesională pentru clienți privați și companii în domeniul geodeziei și cadastrului.',
        },
      },
    ],
  },
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: business.name,
  publisher: { '@id': `${SITE_URL}/#business` },
  inLanguage: ['ro-MD', 'ru-MD', 'en'],
};

export const breadcrumb = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: `${SITE_URL}${item.path}`,
  })),
});

export const contactPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  url: `${SITE_URL}/contact`,
  mainEntity: { '@id': `${SITE_URL}/#business` },
};
