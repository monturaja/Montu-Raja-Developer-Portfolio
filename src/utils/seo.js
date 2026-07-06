import { DEVELOPER_INFO } from './constants';

/**
 * Generates Next.js App Router metadata object
 * @param {object} options - SEO parameters
 * @returns {object} Next.js Metadata object
 */
export function generateMetadata({ title, description, path = '', openGraph = {} } = {}) {
  const pageTitle = title 
    ? `${title} | ${DEVELOPER_INFO.name}` 
    : `${DEVELOPER_INFO.name} | ${DEVELOPER_INFO.title}`;
    
  const pageDesc = description || DEVELOPER_INFO.subtitle;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://monturaja.dev';
  const fullUrl = `${siteUrl}${path}`;

  return {
    title: pageTitle,
    description: pageDesc,
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: fullUrl,
    },
    openGraph: {
      title: pageTitle,
      description: pageDesc,
      url: fullUrl,
      siteName: `${DEVELOPER_INFO.name} Portfolio`,
      locale: 'en_US',
      type: 'website',
      ...openGraph,
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDesc,
      creator: '@monturaja_dev',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}
