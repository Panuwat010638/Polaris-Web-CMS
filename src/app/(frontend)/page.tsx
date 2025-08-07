import { getPayload } from 'payload'
import React from 'react'
import HomePageSec01 from '../../components/HomePage/HomePageSec01'
import HomePageSec02 from '../../components/HomePage/HomePageSec02'

import HomePageSec04 from '../../components/HomePage/HomePageSec04'
import HomePageSec05 from '../../components/HomePage/HomePageSec05'
import HomePageSec06 from '../../components/HomePage/HomePageSec06'
import HomePageSec07 from '../../components/HomePage/HomePageSec07'

import config from '@/payload.config'

export default async function HomePage() {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })
  const posts = await payload.findGlobal({
    slug: 'homePage',
    depth: 1,
  })

  return (
    <main className="bg-white overflow-hidden">
      <HomePageSec01 data={posts} />
      <HomePageSec02 data={posts} />
      
      <HomePageSec04 data={posts} />
      <HomePageSec05 data={posts} />
      <HomePageSec06 data={posts} />
      <HomePageSec07 data={posts} />
    </main>
  )
}
