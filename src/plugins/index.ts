import { payloadCloudPlugin } from '@payloadcms/payload-cloud'

import { seoPlugin } from '@payloadcms/plugin-seo'
import { Plugin } from 'payload'
import { GenerateTitle, GenerateURL } from '@payloadcms/plugin-seo/types'

import { Service } from '@/payload-types'
import { getServerSideURL } from '@/utilities/getURL'

const generateTitle: GenerateTitle<Service> = ({ doc }) => {
  return doc?.title ? `${doc.title} | Polaris Ink` : 'Polaris Ink'
}

const generateURL: GenerateURL<Service> = ({ doc }) => {
  return `${getServerSideURL()}/services/${doc.slug}`
}

export const plugins: Plugin[] = [
  seoPlugin({
    collections: ['services'],
    globals: ['homePage', 'servicePage', 'aboutPage'],
    uploadsCollection: 'media',
    generateTitle,
    generateURL,
    tabbedUI: true,
  }),
  payloadCloudPlugin(),
]
