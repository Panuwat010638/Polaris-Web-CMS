import { getPayload } from 'payload'
import { notFound } from 'next/navigation'
import configPromise from '@payload-config'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'
import type { Metadata } from 'next/types'
import { generateMeta } from '@/utilities/generateMeta'
import ServiceSlugPageSec01 from '../../../../components/ServicePage/Slug/ServiceSlugPageSec01'
import ServiceSlugPageSec02 from '../../../../components/ServicePage/Slug/ServiceSlugPageSec02'
import ServiceSlugPageSec03 from '../../../../components/ServicePage/Slug/ServiceSlugPageSec03'
import ServiceSlugPageSec04 from '../../../../components/ServicePage/Slug/ServiceSlugPageSec04'
import ServiceSlugPageSec05 from '../../../../components/ServicePage/Slug/ServiceSlugPageSec05'
import RenderBlock from "../../../../components/ServicePage/Render/RenderBlock"

export const dynamic = 'force-static'
export const revalidate = 600

type Args = {
  params: Promise<{
    slug?: string
  }>
}
export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const posts = await payload.find({
    collection: 'service',
    draft: false,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      slug: true,
    },
  })

  const params = posts.docs.map(({ slug }) => {
    return { slug }
  })

  return params
}

const queryPostBySlug = cache(async ({ slug }: { slug: string }) => {
  const { isEnabled: draft } = await draftMode()

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'service',
    draft,
    limit: 1,
    overrideAccess: draft,
    pagination: false,

    where: {
      slug: {
        equals: slug,
      },
    },
  })

  return result.docs?.[0] || null
})
export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = '' } = await paramsPromise
  const post = await queryPostBySlug({ slug })

  return generateMeta({ doc: post })
}

export default async function page({ params: paramsPromise }: Args) {
  const payload = await getPayload({ config: configPromise })
  const { slug = '' } = await paramsPromise
  const post = await queryPostBySlug({ slug })
  const posts = await payload.findGlobal({
    slug: 'ServicePage',
    depth: 1,
  })
  return (
    <main className="overflow-hidden bg-white">
      <ServiceSlugPageSec01 data={posts} service={post}/>
      <ServiceSlugPageSec02 data={post}/>
      <ServiceSlugPageSec03 data={post}/>
      <ServiceSlugPageSec04 data={post}/>
      <RenderBlock blocks={post?.layout}/>
      <ServiceSlugPageSec05 data={post}/>
    </main>
  )
}
