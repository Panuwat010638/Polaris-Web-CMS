import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { docId } = body

    console.log('🔥 Manual processing request for:', docId)

    if (!docId) {
      return NextResponse.json({ error: 'Document ID required' }, { status: 400 })
    }

    const payload = await getPayload({ config: configPromise })
    
    // Get the document
    const doc = await payload.findByID({
      collection: 'media',
      id: docId,
    })

    console.log('🔥 Found document:', {
      id: doc.id,
      processingStatus: doc.processingStatus,
      tempPath: doc.tempPath,
      filename: doc.filename
    })

    if (!doc || doc.processingStatus !== 'pending') {
      return NextResponse.json({ 
        error: 'Document not ready for processing',
        status: doc?.processingStatus,
        hasTempPath: !!doc?.tempPath 
      }, { status: 400 })
    }

    // Update status to processing
    await payload.update({
      collection: 'media',
      id: docId,
      data: {
        processingStatus: 'processing',
      },
    })

    console.log('🔥 Manual processing started for:', docId)
    return NextResponse.json({ 
      message: 'Processing started', 
      docId,
      tempPath: doc.tempPath
    })

  } catch (error) {
    console.error('Manual processing error:', error)
    return NextResponse.json({ error: 'Processing failed' }, { status: 500 })
  }
}

// GET endpoint to check status
export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url)
    const docId = url.searchParams.get('docId')

    if (!docId) {
      return NextResponse.json({ error: 'Document ID required' }, { status: 400 })
    }

    const payload = await getPayload({ config: configPromise })
    
    const doc = await payload.findByID({
      collection: 'media',
      id: docId,
    })

    return NextResponse.json({ 
      id: doc.id,
      processingStatus: doc.processingStatus,
      tempPath: doc.tempPath,
      filename: doc.filename,
      url: doc.url
    })

  } catch (error) {
    console.error('Get status error:', error)
    return NextResponse.json({ error: 'Failed to get status' }, { status: 500 })
  }
}
