// storage-adapter-import-placeholder
import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { payloadCloudPlugin } from '@payloadcms/payload-cloud'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Service } from './collections/Service'
//Global
import { Header } from './Header/config'
import { Footer } from './Footer/config'
import { Social } from './globals/ShareSchema/Social'
import { Ga4 } from './globals/Ga4/config'
import { Gtag } from './globals/Gtag/config'
import { Contact } from './globals/Contact/config'
import { FaqPage } from './globals/FAQ/config'
import { AboutPage } from './globals/About/config'
import { ServicePage } from './globals/Services/config'
import { HomePage } from './globals/Home/config'
import { Cta } from './globals/ShareSchema/CTA'
const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Service, Users, Media],
  globals: [
    HomePage,
    AboutPage,
    ServicePage,
    FaqPage,
    Contact,
    Header,
    Footer,
    Social,
    Cta,
    Ga4,
    Gtag,
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.DATABASE_URI || '',
  }),
  sharp,
  plugins: [
    payloadCloudPlugin(),
    // storage-adapter-placeholder
    //  s3Storage({
    //   collections: {
    //     [Media.slug]: true,
    //   },
    //   bucket: process.env.S3_BUCKET || '',
    //   config: {
    //     credentials: {
    //       accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
    //       secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
    //     },
    //     region: process.env.S3_REGION || '',
    //     endpoint: process.env.AWS_S3_ENDPOINT || '' , // R2 endpoint
    //     forcePathStyle: true,
    //     // ... Other S3 configuration
    //   },
    // }),
  ],
})
