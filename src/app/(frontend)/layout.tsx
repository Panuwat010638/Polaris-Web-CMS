import React from 'react'
import './globals.css'
import { Manrope, Montserrat, Sora, Instrument_Sans } from 'next/font/google'

import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import FooterTextSlide from '../../components/Footer/FooterTextSlide'
import { GoogleTagManager, GoogleAnalytics } from '@next/third-parties/google'
import { draftMode } from 'next/headers'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { LivePreviewListener } from '../../components/LivePreviewListener'
import Cta from '../../components/ShareComponent/Cta'

import bgFooter from "../../../public/assets/Images/BG/bgFooter.webp"

const manrope = Manrope({
  weight: ['200', '300', '400', '500', '600', '700', '800'],
  style: ['normal'],
  subsets: ['latin'],
  variable: '--font-manrope',
})
const montserrat = Montserrat({
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-montserrat',
})
const instrument = Instrument_Sans({
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-instrument',
})
const sora = Sora({
  weight: ['200', '300', '400', '500', '600', '700', '800'],
  style: ['normal'],
  subsets: ['latin'],
})
export const metadata = {
  description: 'Polaris Ink',
  title: 'Polaris Ink',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props
  const { isEnabled: draft } = await draftMode()
  const payload = await getPayload({ config: configPromise })
  const headerData = await payload.findGlobal({
    slug: 'header',
    depth: 1,
  })
  const footerData = await payload.findGlobal({
    slug: 'footer',
    depth: 1,
  })
  const social = await payload.findGlobal({
    slug: 'social',
    depth: 1,
  })
  const cta = await payload.findGlobal({
    slug: 'cta',
    depth: 1,
  })
  const ga4 = await payload.findGlobal({
    slug: 'Ga4',
    depth: 1,
  })
  const gtag = await payload.findGlobal({
    slug: 'Gtag',
    depth: 1,
  })
  return (
    <html
      lang="th"
      className={`overflow-x-hidden scroll-smooth ${sora?.className} ${manrope?.variable} ${montserrat?.variable} ${instrument?.variable}`}
    >
      {gtag?.tag ? <GoogleTagManager gtmId={gtag?.tag} /> : null}
      <head>
        <link href="/favicon.ico" rel="icon" sizes="32x32" />
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
      </head>
      <body>
        <Navbar data={headerData} social={social} />
        {children}
        {draft && <LivePreviewListener />}
        <div style={{
              backgroundImage: `url(${bgFooter?.src})`,
            }} className="w-full bg-cover bg-bottom bg-no-repeat">
          <Cta data={cta} />
          <FooterTextSlide data={footerData} />
          <Footer data={footerData} social={social} />
        </div>
      </body>
      {ga4?.tag ? <GoogleAnalytics gaId={ga4?.tag} /> : null}
    </html>
  )
}
