import { S3Client, DeleteObjectCommand } from '@aws-sdk/client-s3'

// Initialize S3 client for Cloudflare R2
const s3Client = new S3Client({
  region: 'auto',
  endpoint: process.env.S3_ENDPOINT || process.env.CLOUDFLARE_R2_ENDPOINT,
  credentials: {
    accessKeyId: process.env.S3_ACCESS_KEY_ID || process.env.CLOUDFLARE_R2_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || process.env.CLOUDFLARE_R2_SECRET_ACCESS_KEY || '',
  },
  forcePathStyle: true,
})

/**
 * Delete file from Cloudflare R2
 */
export async function deleteFromR2(key: string): Promise<boolean> {
  const bucketName = process.env.S3_BUCKET || process.env.CLOUDFLARE_R2_BUCKET || ''
  
  if (!bucketName) {
    console.error('R2 bucket name not configured')
    return false
  }

  try {
    const command = new DeleteObjectCommand({
      Bucket: bucketName,
      Key: key,
    })

    await s3Client.send(command)
    console.log(`Successfully deleted ${key} from R2`)
    return true
  } catch (error) {
    console.error('Error deleting from R2:', error)
    return false
  }
}

/**
 * Get public URL for R2 object
 */
export function getR2PublicUrl(key: string): string {
  const publicUrl = process.env.CLOUDFLARE_R2_PUBLIC_URL || process.env.S3_PUBLIC_URL
  if (publicUrl) {
    return `${publicUrl}/${key}`
  }
  
  // Fallback to endpoint URL
  const bucketName = process.env.S3_BUCKET || process.env.CLOUDFLARE_R2_BUCKET || ''
  return `${process.env.S3_ENDPOINT}/${bucketName}/${key}`
}

/**
 * Extract R2 key from URL
 */
export function extractR2KeyFromUrl(url: string): string | null {
  try {
    const publicUrl = process.env.CLOUDFLARE_R2_PUBLIC_URL || process.env.S3_PUBLIC_URL
    
    if (publicUrl && url.startsWith(publicUrl)) {
      return url.replace(`${publicUrl}/`, '')
    }
    
    // Try endpoint URL
    const bucketName = process.env.S3_BUCKET || process.env.CLOUDFLARE_R2_BUCKET || ''
    const endpointUrl = `${process.env.S3_ENDPOINT}/${bucketName}/`
    
    if (url.startsWith(endpointUrl)) {
      return url.replace(endpointUrl, '')
    }
    
    return null
  } catch (error) {
    console.error('Error extracting R2 key from URL:', error)
    return null
  }
}

/**
 * Generate R2 key with organized folder structure
 */
export function generateR2Key(filename: string, folder: string = 'media', extension?: string): string {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const timestamp = Date.now()
  
  // Remove file extension and add timestamp
  const nameWithoutExt = filename.replace(/\.[^/.]+$/, '')
  const cleanName = nameWithoutExt.replace(/[^a-zA-Z0-9-_]/g, '_')
  
  // Use provided extension or default to webp
  const finalExtension = extension || 'webp'
  
  return `${folder}/${year}/${month}/${cleanName}-${timestamp}.${finalExtension}`
}
