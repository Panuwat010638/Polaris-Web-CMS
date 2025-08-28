import { getPayload } from 'payload'
import React from 'react'
import type { Metadata } from 'next/types'
import HomePageSec01 from '../../components/HomePage/HomePageSec01'
import HomePageSec02 from '../../components/HomePage/HomePageSec02'
import HomePageSec03 from '../../components/HomePage/HomePageSec03'
import HomePageSec04 from '../../components/HomePage/HomePageSec04'
import HomePageSec05 from '../../components/HomePage/HomePageSec05'
import HomePageSec06 from '../../components/HomePage/HomePageSec06'
import HomePageSec07 from '../../components/HomePage/HomePageSec07'

import bgHome01 from '../../../public/assets/Images/BG/bgHome01.webp'
import bgHome02 from '../../../public/assets/Images/BG/bgHome02.webp'

export const dynamic = 'force-static'
export const revalidate = 600

import config from '@/payload.config'
import { generatePageMetadataGlobal } from '../../lib/generateMetadataPage'

export async function generateMetadata(): Promise<Metadata> {
  return generatePageMetadataGlobal({
    slug: 'homePage',
    path: '',
  })
}
export default async function HomePage() {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })
  const posts = await payload.findGlobal({
    slug: 'homePage',
    depth: 1,
  })

  return (
    <main className="bg-white overflow-hidden">
      <h1 className="sr-only">สตูดิโอสร้างสรรค์คอนเทนต์และโฆษณาด้วย Generative AI</h1>
      <HomePageSec01 data={posts} />
      <HomePageSec02 data={posts} />
      <div
        style={{
          backgroundImage: `url(${bgHome01?.src})`,
        }}
        className="w-full bg-contain lg:bg-none bg-top bg-no-repeat"
      >
        <HomePageSec03 data={posts} />
      </div>
      <div
        style={{
          backgroundImage: `url(${bgHome02?.src})`,
        }}
        className="w-full bg-cover bg-bottom bg-no-repeat"
      >
        <HomePageSec04 data={posts} />
        <HomePageSec05 data={posts} />
      </div>

      <HomePageSec06 data={posts} />
      <HomePageSec07 data={posts} />
    </main>
  )
}
