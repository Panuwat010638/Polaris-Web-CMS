import { getPayload } from 'payload'
import configPromise from '@payload-config'
import type { Metadata } from 'next/types'
import ServicePageSec01 from "../../../components/ServicePage/ServicePageSec01"
import ServicePageSec02 from "../../../components/ServicePage/ServicePageSec02"

export const dynamic = 'force-static'
export const revalidate = 600

import { generatePageMetadataGlobal } from '../../../lib/generateMetadataPage'

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadataGlobal({
    slug: 'ServicePage',
    path: 'services',
  })
}

export default async function page() {
  const payload = await getPayload({ config: configPromise })

  const posts = await payload.findGlobal({
    slug: 'ServicePage',
    depth: 1,
  })
  const services = await payload.find({
      collection: 'service',
      depth: 1, // เพิ่ม depth เพื่อ populate media และ category
      sort: 'createdAt',
    })
  return (
  <main className='overflow-hidden bg-white'>
        <ServicePageSec01 data={posts}/>
        <ServicePageSec02 services={services?.docs}/>
  </main>
  )
}
