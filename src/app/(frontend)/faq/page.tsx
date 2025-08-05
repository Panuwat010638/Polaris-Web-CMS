import { getPayload } from 'payload'
import configPromise from '@payload-config'
import type { Metadata } from 'next/types'
import FaqPageContent from '../../../components/FaqPage/FaqPageContent'
import FaqPageHeader from '../../../components/FaqPage/FaqPageHeader'
export const dynamic = 'force-static'
export const revalidate = 600



import { generatePageMetadataGlobal } from '../../../lib/generateMetadataPage'

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadataGlobal({
    slug: 'faq',
    path: 'faq',
  })
}

export default async function page() {
  const payload = await getPayload({ config: configPromise })
    
      const posts = await payload.findGlobal({
        slug: 'faq',
        depth: 1,
      })
  return (
    <main className='bg-white overflow-hidden'>
        <FaqPageHeader data={posts}/>
        <FaqPageContent data={posts}/>
    </main>
  )
}
