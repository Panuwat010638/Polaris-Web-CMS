import type { MetadataRoute } from 'next'
import { getPayload } from 'payload'
import config from '@payload-config'
import { getServerSideURL } from '@/utilities/getURL'
import type {Service } from '@/payload-types'

export const dynamic = 'force-dynamic'
export const revalidate = 10

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const payload = await getPayload({ config })
  
  // Fetch all posts

  const service = await payload.find({
    collection: 'service',
    fallbackLocale: false,
    overrideAccess: false,
  })|| null;
  const pages = [ '/',
      '/about', 
      '/faq', 
      '/contact',
      '/services',]
  // Define the base URL dynamically
  const url: string = getServerSideURL()

  // Return structured sitemap data
  return [

    ...service.docs.map((doc: Service) => ({
        url: `${url}/services/${doc.slug}`,
        lastModified: new Date(doc.updatedAt),
      })),
      ...pages.map((item:string) => ({
        url: `${url}${item}`,
        lastModified: new Date().toISOString(),
      })),
 
  ]
}