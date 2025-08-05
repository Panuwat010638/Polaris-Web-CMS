import type { MetadataRoute } from 'next'
import { getPayload } from 'payload'
import config from '@payload-config'
import { getServerSideURL } from '@/utilities/getURL'
import type { Product, Event } from '@/payload-types'

export const dynamic = 'force-dynamic'
export const revalidate = 3600 // เพิ่ม revalidate time เป็น 1 ชม.

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  try {
    const payload = await getPayload({ config })
    const baseUrl = getServerSideURL()
    
    // Static pages สำหรับทั้ง 2 ภาษา
    const staticPages = [
      '/',
      '/about', 
      '/blog',
      '/contact',
      '/event',
      '/products',
      '/auth/signin',
      '/auth/signup'
    ]
    
    const locales = ['th', 'en']
    const currentDate = new Date()
    
    // สร้าง static pages URLs
    const staticUrls: MetadataRoute.Sitemap = []
    
    locales.forEach(locale => {
      staticPages.forEach(page => {
        staticUrls.push({
          url: `${baseUrl}/${locale}${page}`,
          lastModified: currentDate,
          changeFrequency: 'monthly',
          priority: page === '/' ? 1.0 : 0.8
        })
      })
    })

    // Fetch dynamic content with error handling
    const [productsResult] = await Promise.allSettled([
      payload.find({
        collection: 'products', 
        where: {
          isActive: { equals: true }
        },
        limit: 1000,
        fallbackLocale: false,
        overrideAccess: false,
      })
    ])

    // Dynamic URLs
    const dynamicUrls: MetadataRoute.Sitemap = []

    // Process products  
    if (productsResult.status === 'fulfilled' && productsResult.value?.docs) {
      locales.forEach(locale => {
        productsResult.value.docs.forEach((doc: Product) => {
          if (doc.slug) {
            dynamicUrls.push({
              url: `${baseUrl}/${locale}/product/${doc.slug}`,
              lastModified: new Date(doc.updatedAt),
              changeFrequency: 'daily',
              priority: 0.9
            })
          }
        })
      })
    }

    // Log errors for failed requests
    if (productsResult.status === 'rejected') {
      console.error('Failed to fetch products for sitemap:', productsResult.reason)
    }

    // Combine and return
    return [...staticUrls, ...dynamicUrls]
    
  } catch (error) {
    console.error('Sitemap generation failed:', error)
    
    // Fallback: return basic static sitemap
    const baseUrl = getServerSideURL()
    const fallbackPages = ['/', '/about', '/products', '/contact']
    
    return ['th', 'en'].flatMap(locale => 
      fallbackPages.map(page => ({
        url: `${baseUrl}/${locale}${page}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: page === '/' ? 1.0 : 0.8
      }))
    )
  }
}