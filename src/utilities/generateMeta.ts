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
const defaultMeta = {
  th: {
    siteName: 'Polaris Ink - ชุดเต้นระบำคุณภาพสูง',
    description: 'ร้านขายชุดเต้นระบำ ชุดประจำชาติ และเครื่องประดับการแสดงคุณภาพสูง สำหรับนักเรียน นักศึกษา และผู้ที่รักการแสดงไทย',    keywords: 'ชุดเต้นระบำ, ชุดประจำชาติ, ชุดไทย, เครื่องประดับการแสดง, ชุดการแสดงไทย, Polaris Ink',
    eventTitle: 'กิจกรรม',
    // blogTitle: 'บทความ', // Blog functionality disabled
    productTitle: 'สินค้า',
    notFound: 'ไม่พบหน้าที่ต้องการ'
  },
  en: {
    siteName: 'Polaris Ink - Premium Thai Dance Costumes',
    description: 'Premium Thai dance costumes, traditional dresses, and performance accessories for students and Thai cultural performers',
    keywords: 'Thai dance costume, traditional dress, Thai clothing, performance accessories, cultural costume, Polaris Ink',
    eventTitle: 'Event',
    // blogTitle: 'Article', // Blog functionality disabled
    productTitle: 'Product',
    notFound: 'Page Not Found'
  }
}

export const generateMeta = async (args: GenerateMetaArgs): Promise<Metadata> => {
  const { doc, locale = 'th', collection = 'service' } = args
  
  const currentLocale = locale as keyof typeof defaultMeta
  const localeData = defaultMeta[currentLocale] || defaultMeta.th
  const serverUrl = getServerSideURL()
  
 

  // Get title with proper fallbacks
  const getTitle = () => {
    // Event doesn't have meta field, use name directly
    /*
    if (doc?.meta?.title) {
      return `${doc.meta.title} | ${localeData.siteName}`
    }
    */
    
    if (doc?.title) {
      let prefix = localeData.eventTitle // default
      // if (collection === 'blog') prefix = localeData.blogTitle // Blog disabled
      if (collection === 'service') prefix = localeData.productTitle
      
      return `${doc.title} | ${prefix} | ${localeData.siteName}`
    }
    
    return `${localeData.notFound} | ${localeData.siteName}`
  }
  // Get description with fallbacks
  const getDescription = () => {
    // Event doesn't have meta field
    /*
    if (doc?.meta?.description) {
      return doc.meta.description
    }
    */
    
    // Event doesn't have content field, use default description
    /*
    if (doc?.content && typeof doc.content === 'object' && 'root' in doc.content) {
      try {
        const contentRoot = doc.content.root as any
        if (contentRoot?.children) {
          const firstParagraph = contentRoot.children.find((child: any) => 
            child.type === 'paragraph' && child.children?.length > 0
          )
          if (firstParagraph?.children?.[0]?.text) {
            const text = firstParagraph.children[0].text
            return text.length > 160 ? text.substring(0, 157) + '...' : text
          }
        }
      } catch (e) {
        console.warn('Could not extract description from content:', e)
      }
    }
    */
    
    return localeData.description
  }

  // Get keywords
  const getKeywords = () => {
    // Event doesn't have meta field
    /*
    if (doc?.meta?.keywords) {
      return doc.meta.keywords
    }
    */
    return localeData.keywords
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
      siteName: localeData.siteName,
      locale: locale === 'th' ? 'th_TH' : 'en_US',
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
              alt: localeData.siteName,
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