import type { Metadata } from 'next'
import type { Media,  Config,Service } from '../payload-types'
import type { TypedLocale } from 'payload'
import { mergeOpenGraph } from './mergeOpenGraph'
import { getServerSideURL } from './getURL'

const getImageURL = (image?: Media | Config['db']['defaultIDType'] | null) => {
  const serverUrl = getServerSideURL()
  let url = serverUrl + '/OpenGraph.png'

  if (image && typeof image === 'object' && 'url' in image) {
    // Check if sizes property exists (for backward compatibility)
    const ogUrl = (image as any).sizes?.og?.url
    url = ogUrl ? serverUrl + ogUrl : serverUrl + image.url
  }

  return url
}

interface GenerateMetaArgs {
  doc: Partial<Service> | null
  locale?: TypedLocale
  collection?: 'service' 

}

// Default site metadata for different locales


export const generateMeta = async (args: GenerateMetaArgs): Promise<Metadata> => {
  const { doc, locale = 'th', collection = 'service' } = args
  
 
  const serverUrl = getServerSideURL()
  
 

  // Get title with proper fallbacks
  const getTitle = () => {

   const text = "Polaris INK"
    if (doc?.meta?.title) {
      return `${doc.meta.title}`
    }
    return text
  }
  // Get description with fallbacks
  const getDescription = () => {
  
   const text = "Polaris INK"
    if (doc?.meta?.description) {
      return doc.meta.description
    }
    return text
  }

  // Get keywords
  const getKeywords = () => {
    // Event doesn't have meta field
    /*
    
   
    */
   const text = "Polaris INK"
   if (doc?.meta?.keywords) {
      return doc.meta.keywords
    }
    return text
  }

  // Get canonical URL
  const getCanonicalUrl = () => {
    if (!doc?.id) return serverUrl
    
    const id = doc.id
    return `${serverUrl}/${collection}/${id}`
  }
  // Get Open Graph image  
  const ogImage = getImageURL(doc?.mediaList?.[0]?.media) // Service has 'mediaList' field
  
  const title = getTitle()
  const description = getDescription()
  const keywords = getKeywords()
  const canonicalUrl = getCanonicalUrl()


  const metadata: Metadata = {
    title,
    description,
    keywords,
    authors: [{ name: 'Polaris Ink' }],
    creator: 'Polaris Ink',
    publisher: 'Polaris Ink',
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
    alternates: {
      canonical: canonicalUrl,
   
    },
    openGraph: mergeOpenGraph({
      title,
      description,
      url: canonicalUrl,
      type: 'website', // Always use website type since blog is disabled
      images: ogImage
        ? [
            {
              url: ogImage,
              width: 1200,
              height: 630,
              alt: title,
            },
          ]
        : [
            {
              url: `${serverUrl}/OpenGraph.png`,
              width: 1200,
              height: 630,
              alt: title,
            },
          ],
    }),    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage || `${serverUrl}/OpenGraph.png`],
      creator: '@TFDance',
      site: '@TFDance',
    },
    // Additional meta tags for better SEO
    other: {
      'apple-mobile-web-app-title': 'Polaris Ink',
      'application-name': 'Polaris Ink',
      'msapplication-TileColor': '#B80127',
      'theme-color': '#B80127',
    },
  }

  // Blog functionality disabled
  /*
  // Add article-specific metadata for blog posts
  if (collection === 'blog' && doc) {
    metadata.openGraph = {
      ...metadata.openGraph,
      type: 'article',
      publishedTime: doc.createdAt ? new Date(doc.createdAt).toISOString() : undefined,
      modifiedTime: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : undefined,
      authors: ['Polaris Ink'],
      section: locale === 'th' ? 'บทความ' : 'Articles',
      tags: keywords?.split(',').map(k => k.trim()) || [],
    }
  }
  */

  return metadata
}