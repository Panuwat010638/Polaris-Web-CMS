import { getPayload } from 'payload'
import configPromise from '@payload-config'
import type { Metadata } from 'next/types'
import ContactPageHeader from '../../../components/ContactPage/ContactPageHeader'
import ContactPageForm from '../../../components/ContactPage/ContactPageForm'
import ContactPageContent from '../../../components/ContactPage/ContactPageContent'
export const dynamic = 'force-static'
export const revalidate = 600

import { generatePageMetadataGlobal } from '../../../lib/generateMetadataPage'

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadataGlobal({
    slug: 'contact',
    path: 'contact',
  })
}

export default async function page() {
  const payload = await getPayload({ config: configPromise })
  const posts = await payload.findGlobal({
    slug: 'contact',
    depth: 1,
  })
  const social = await payload.findGlobal({
    slug: 'social',
    depth: 1,
  })
  return (
    <main className=" overflow-hidden bg-white">
      <ContactPageHeader data={posts} />
      <ContactPageForm data={posts} />
      <ContactPageContent data={posts} social={social} />
    </main>
  )
}
