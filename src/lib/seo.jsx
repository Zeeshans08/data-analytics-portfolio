import { Helmet } from 'react-helmet-async'

function SEO({ title, description, url }) {
  const fullTitle = `${title} | Zeeshan Shah — Data Analyst`
  const siteUrl = 'https://your-domain.vercel.app'
  const fullUrl = url ? `${siteUrl}${url}` : siteUrl

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={fullUrl} />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:image" content={`${siteUrl}/og-image.png`} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${siteUrl}/og-image.png`} />
    </Helmet>
  )
}

export default SEO