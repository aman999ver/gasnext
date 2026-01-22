import './globals.css'
import LayoutWrapper from '@/components/LayoutWrapper'

export const metadata = {
  title: 'Genius Apps Solutions - #1 Web & Mobile App Development Company',
  description: 'Leading web development, mobile app development, and software solutions company. We create innovative digital solutions for businesses worldwide. Get your project started today!',
  keywords: 'web development, mobile app development, software solutions, IT consulting, digital transformation, custom software, ecommerce development, mobile apps, web design, software development company, IT services, digital solutions, business technology, app development, website development, software consulting, technology solutions, digital innovation, business software, web applications, mobile applications, software engineering, IT consulting services, digital agency, technology consulting, software development services, web development services, mobile app development services, custom software development, business software solutions, enterprise software, cloud solutions, digital transformation services',
  authors: [{ name: 'Genius Apps Solutions' }],
  creator: 'Genius Apps Solutions',
  publisher: 'Genius Apps Solutions',
  category: 'Technology',
  classification: 'Business',
      openGraph: {
        title: 'Genius Apps Solutions - Web & Mobile App Development Company',
        description: 'Leading web development, mobile app development, and software solutions company. We create innovative digital solutions for businesses worldwide.',
        url: 'https://geniusappssolutions.com',
        siteName: 'Genius Apps Solutions',
        images: [
          {
            url: 'https://geniusappssolutions.com/og-image.jpg',
            width: 1200,
            height: 630,
            alt: 'Genius Apps Solutions - Professional Software Development Services',
          },
          {
            url: 'https://geniusappssolutions.com/logo1.png',
            width: 512,
            height: 512,
            alt: 'Genius Apps Solutions Logo',
          },
        ],
        locale: 'en_US',
        type: 'website',
      },
  twitter: {
    card: 'summary_large_image',
    title: 'Genius Apps Solutions - #1 Web & Mobile App Development Company',
    description: 'Leading web development, mobile app development, and software solutions company.',
    images: ['/logo1.png'],
    creator: '@geniusapps',
    site: '@geniusapps',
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
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://geniusappssolutions.com',
  },
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
    yahoo: 'your-yahoo-verification-code',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        
        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        
        {/* Favicon */}
        <link rel="icon" type="image/png" sizes="32x32" href="/logo1.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/logo1.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/logo1.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/logo1.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/logo1.png" />
        
        {/* PWA Manifest */}
        <link rel="manifest" href="/manifest.json" />
        
        {/* SEO Meta Tags */}
        <meta name="theme-color" content="#2563eb" />
        <meta name="msapplication-TileColor" content="#2563eb" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        
        {/* Additional SEO */}
        <meta name="language" content="English" />
        <meta name="revisit-after" content="7 days" />
        <meta name="distribution" content="global" />
        <meta name="rating" content="general" />
        <meta name="coverage" content="worldwide" />
        <meta name="target" content="all" />
        <meta name="HandheldFriendly" content="true" />
        <meta name="format-detection" content="telephone=no" />
        
        {/* Enhanced SEO for better ranking */}
        <meta name="author" content="Genius Apps Solutions" />
        <meta name="copyright" content="Genius Apps Solutions" />
        <meta name="application-name" content="Genius Apps Solutions" />
        <meta name="apple-mobile-web-app-title" content="Genius Apps" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="mobile-web-app-capable" content="yes" />
        
        {/* Social Media Optimization */}
        <meta property="og:site_name" content="Genius Apps Solutions" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:locale:alternate" content="en_GB" />
        
        {/* Twitter Card Optimization */}
        <meta name="twitter:site" content="@geniusapps" />
        <meta name="twitter:creator" content="@geniusapps" />
        
        {/* Business Information */}
        <meta name="geo.region" content="NP" />
        <meta name="geo.placename" content="Nepal" />
        <meta name="geo.position" content="27.7172;85.3240" />
        <meta name="ICBM" content="27.7172, 85.3240" />
        
        {/* Schema.org structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Genius Apps Solutions",
              "url": "https://geniusappssolutions.com",
              "logo": "https://geniusappssolutions.com/logo1.png",
              "description": "Leading web development, mobile app development, and software solutions company. We create innovative digital solutions for businesses worldwide.",
              "foundingDate": "2019",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Biratnagar",
                "addressLocality": "Biratnagar",
                "addressCountry": "NP",
                "addressRegion": "Province 1",
                "postalCode": "56613"
              },
              "@id": "https://geniusappssolutions.com/#organization",
              "contactPoint": {
                "@type": "ContactPoint",
                "contactType": "customer service",
                "telephone": "+977-9706111422",
                "email": "info@geniusappssolutions.com",
                "availableLanguage": ["English", "Nepali"],
                "areaServed": "Worldwide"
              },
              "sameAs": [
                "https://www.facebook.com/people/Genius-Apps-Solutions/61576325488631/",
                "https://www.linkedin.com/company/genius-apps-solutions/",
                "http://instagram.com/genius_apps_solutions.np/"
              ],
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "5",
                "reviewCount": "50"
              },
              "areaServed": {
                "@type": "Country",
                "name": "Worldwide"
              },
              "knowsAbout": [
                "Web Development",
                "Mobile App Development",
                "Software Solutions",
                "IT Consulting",
                "UI/UX Design",
                "Cloud Solutions"
              ],
              "priceRange": "$$",
              "numberOfEmployees": {
                "@type": "QuantitativeValue",
                "value": "10-50"
              }
            })
          }}
        />
        
        {/* LocalBusiness Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Genius Apps Solutions",
              "image": "https://geniusappssolutions.com/logo1.png",
              "@id": "https://geniusappssolutions.com",
              "url": "https://geniusappssolutions.com",
              "telephone": "+977-9706111422",
              "priceRange": "$$",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Biratnagar",
                "addressLocality": "Biratnagar",
                "addressRegion": "Province 1",
                "postalCode": "56613",
                "addressCountry": "NP"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 26.4525,
                "longitude": 87.2718
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday"
                ],
                "opens": "09:00",
                "closes": "18:00"
              },
              "sameAs": [
                "https://www.facebook.com/people/Genius-Apps-Solutions/61576325488631/",
                "https://www.linkedin.com/company/genius-apps-solutions/",
                "http://instagram.com/genius_apps_solutions.np/"
              ]
            })
          }}
        />
        
        {/* Website Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "Genius Apps Solutions",
              "url": "https://geniusappssolutions.com",
              "potentialAction": {
                "@type": "SearchAction",
                "target": "https://geniusappssolutions.com/search?q={search_term_string}",
                "query-input": "required name=search_term_string"
              }
            })
          }}
        />
      </head>
      <body 
        className="bg-white text-gray-900 font-sans antialiased"
        style={{
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
          margin: 0,
          padding: 0,
          minHeight: '100vh'
        }}
        itemScope
        itemType="https://schema.org/WebPage"
      >
        <LayoutWrapper>
          {children}
        </LayoutWrapper>
      </body>
    </html>
  )
}
