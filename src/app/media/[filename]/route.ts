import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@/payload.config'

export async function GET(request: NextRequest) {
  try {
    const url = new URL(request.url)
    const filename = url.pathname.split('/').pop()
    
    if (!filename) {
      return NextResponse.json({ error: 'Filename not provided' }, { status: 400 })
    }

    const payload = await getPayload({ config })
    
    // หา media record ที่ตรงกับ filename
    const mediaResult = await payload.find({
      collection: 'media',
      where: {
        filename: {
          equals: filename
        }
      },
      limit: 1
    })
    
    if (mediaResult.docs.length > 0) {
      const media = mediaResult.docs[0]
      
      // หาก media มี r2Key ให้ redirect ไปยัง R2 URL
      if (media.r2Key) {
        const publicUrl = process.env.CLOUDFLARE_R2_PUBLIC_URL || process.env.S3_PUBLIC_URL
        if (publicUrl) {
          const r2Url = `${publicUrl}/${media.r2Key}`
          return NextResponse.redirect(r2Url, 302)
        }
      }
    }
    
    // หากไม่พบ ให้ส่ง 404
    return NextResponse.json({ error: 'File not found' }, { status: 404 })
  } catch (error) {
    console.error('Error in media redirect:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
