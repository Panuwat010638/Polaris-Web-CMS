import { payloadCloudPlugin } from '@payloadcms/payload-cloud'

import { seoPlugin } from '@payloadcms/plugin-seo'
import { Plugin } from 'payload'
import { GenerateTitle, GenerateURL } from '@payloadcms/plugin-seo/types'

import { Event } from '@/payload-types'
import { getServerSideURL } from '@/utilities/getURL'

const generateTitle: GenerateTitle<Event> = ({ doc }) => {
  return doc?.name ? `${doc.name} | Polaris Ink` : 'Polaris Ink'
}

const generateURL: GenerateURL<Event> = ({ doc }) => {
  return `${getServerSideURL()}/event/${doc.id}`
}

export const plugins: Plugin[] = [
  seoPlugin({
    collections: ['event', 'blogs'],
    globals: ['homePage', 'EventPage', 'BlogPage'],
    uploadsCollection: 'media',
    generateTitle,
    generateURL,
    tabbedUI: true,
  }),
  payloadCloudPlugin(),
]
