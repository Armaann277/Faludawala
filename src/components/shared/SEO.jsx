import React from 'react'
import { Helmet } from 'react-helmet-async'

const siteUrl = 'https://mr-faludawala.com'
const siteName = 'Mr. Faludawala'
const defaultDescription = 'Premium pure-veg falooda & ice cream. 15 signature flavors handcrafted with saffron, rose, and premium nuts.'
const defaultImage = '/og-image.png'

const pageMeta = {
  '/': {
    title: 'Royal Falooda, Freshly Reimagined',
    description: defaultDescription,
  },
  '/menu': {
    title: 'Our Menu — Premium Falooda & Ice Cream',
    description: 'Explore 15 signature faloodas across Royal & Traditional, Fruity & Fresh, and Choco & Cookie categories. 100% pure veg.',
  },
  '/about': {
    title: 'Our Story — Mr. Faludawala',
    description: 'Launched January 2026. Reimagining royal Indian falooda traditions with modern craft and premium ingredients.',
  },
  '/gallery': {
    title: 'Gallery — Visual Feast of Faloodas',
    description: 'A curated visual showcase of our premium pure-veg faloodas, ice cream scoops, and artisanal preparation.',
  },
  '/contact': {
    title: 'Contact Us — Mr. Faludawala',
    description: 'Order on WhatsApp, visit our store, or follow us on Instagram and YouTube.',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: siteName,
  description: defaultDescription,
  url: siteUrl,
  servesCuisine: 'Indian Dessert',
  priceRange: '$$',
  telephone: '+919987739992',
  foundingDate: '2026-01',
  logo: `${siteUrl}/favicon.png`,
  sameAs: [
    'https://www.instagram.com/mr.faludawala?utm_source=qr',
    'https://youtube.com/@mr.faludawala?si=DHkCiklwhjDlcvi6',
    'https://wa.me/919987739992',
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Shop No. 2, Skyline Building, Andheri - Kurla Road, Chakala',
    addressLocality: 'Andheri East',
    addressRegion: 'Mumbai',
    addressCountry: 'IN',
    postalCode: '400093',
  },
}

export default function SEO({ path = '/' }) {
  const meta = pageMeta[path] || pageMeta['/']
  const fullTitle = `${meta.title} | ${siteName}`

  return (
    <Helmet>
      <html lang="en" />
      <title>{fullTitle}</title>
      <meta name="description" content={meta.description} />
      <link rel="canonical" href={`${siteUrl}${path}`} />

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={`${siteUrl}${path}`} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={`${siteUrl}${defaultImage}`} />
      <meta property="og:locale" content="en_IN" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={meta.description} />
      <meta name="twitter:image" content={`${siteUrl}${defaultImage}`} />

      <meta name="application-name" content={siteName} />
      <meta name="theme-color" content="#7A1F3D" />

      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
  )
}
