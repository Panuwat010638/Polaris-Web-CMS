import { getPayload } from 'payload'
import configPromise from '@payload-config'
import type { Metadata } from 'next/types'
import AboutPageSec01 from "../../../components/AboutPage/AboutPageSec01"
import AboutPageSec02 from "../../../components/AboutPage/AboutPageSec02"
import AboutPageSec03 from "../../../components/AboutPage/AboutPageSec03"
import AboutPageSec04 from "../../../components/AboutPage/AboutPageSec04"
import AboutPageSec05 from "../../../components/AboutPage/AboutPageSec05"
export const dynamic = 'force-static'
export const revalidate = 600

import { generatePageMetadataGlobal } from '../../../lib/generateMetadataPage'

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadataGlobal({
    slug: 'AboutPage',
    path: 'about',
  })
}

export default async function page() {
  const payload = await getPayload({ config: configPromise })

  const posts = await payload.findGlobal({
    slug: 'AboutPage',
    depth: 1,
  })
  return (
  <main className="bg-transparent overflow-hidden">
    <AboutPageSec01 data={posts}/>
    <AboutPageSec02 data={posts}/>
    <AboutPageSec03 data={posts}/>
    <AboutPageSec04 data={posts}/>
    <AboutPageSec05 data={posts}/>
  </main>
  )
}
