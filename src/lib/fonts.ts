import { NextFont } from 'next/dist/compiled/@next/font'
import localFont from 'next/font/local'

// Line Font Family - รองรับทุกน้ำหนัก
export const lineFont = localFont({
  src: [
    {
      path: '../fonts/line/lineTh.woff',
      weight: '100',
      style: 'normal',
    },
    {
      path: '../fonts/line/lineRg.woff',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../fonts/line/lineHe.woff',
      weight: '900',
      style: 'normal',
    },
    {
      path: '../fonts/line/lineBd.woff',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../fonts/line/lineXBd.woff',
      weight: '800',
      style: 'normal',
    },
  ],
  variable: '--font-line',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
})

// Geist Fonts (สำหรับ code และ monospace)
export const geistSans = localFont({
  src: '../fonts/GeistVF.woff',
  variable: '--font-geist-sans',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
})

export const geistMono = localFont({
  src: '../fonts/GeistMonoVF.woff',
  variable: '--font-geist-mono',
  display: 'swap',
  fallback: ['monospace'],
})

// Export font utilities
export const fontVariables = `${lineFont.variable} ${geistSans.variable} ${geistMono.variable}`

// Font class utilities
export const lineFontClass = lineFont.className
export const geistSansClass = geistSans.className
export const geistMonoClass = geistMono.className
