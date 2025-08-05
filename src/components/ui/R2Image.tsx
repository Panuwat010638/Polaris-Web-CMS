import React from 'react'
import Image from 'next/image'

interface R2ImageProps {
  media?: {
    url?: string
    r2Urls?: Record<string, string>
    sizes?: Record<string, { url?: string; r2Url?: string }>
    alt?: string
    width?: number
    height?: number
  }
  size?: 'thumbnail' | 'small' | 'medium' | 'large' | 'xlarge' | 'original' | 'square' | 'og'
  fallbackSrc?: string
  useNextImage?: boolean
  alt?: string
  className?: string
  style?: React.CSSProperties
  width?: number
  height?: number
}

export function R2Image({ 
  media, 
  size = 'medium', 
  fallbackSrc = '/placeholder.png',
  useNextImage = false,
  alt,
  className,
  style,
  width,
  height
}: R2ImageProps) {
  // ถ้าไม่มี media ให้ใช้ fallback
  if (!media) {
    return useNextImage ? (
      <Image
        src={fallbackSrc}
        alt={alt || 'No image'}
        className={className}
        style={style}
        width={width || 300}
        height={height || 200}
      />
    ) : (
      <img
        src={fallbackSrc}
        alt={alt || 'No image'}
        className={className}
        style={style}
        width={width}
        height={height}
      />
    )
  }

  // หา URL ที่จะใช้แสดง โดยลำดับความสำคัญ:
  // 1. r2Urls[size] - URL ขนาดที่ต้องการจาก R2
  // 2. sizes[size].r2Url - URL จาก sizes structure
  // 3. sizes[size].url - URL fallback จาก sizes
  // 4. r2Urls.original - URL original จาก R2
  // 5. media.url - URL หลักของ media
  // 6. fallbackSrc - fallback image

  let imageUrl = fallbackSrc
  const imageAlt = alt || media.alt || 'Image'

  // 1. ลองหาจาก r2Urls ขนาดที่ต้องการ
  if (media.r2Urls && media.r2Urls[size]) {
    imageUrl = media.r2Urls[size]
  }
  // 2. ลองหาจาก sizes structure
  else if (media.sizes && media.sizes[size]) {
    if (media.sizes[size].r2Url) {
      imageUrl = media.sizes[size].r2Url
    } else if (media.sizes[size].url) {
      imageUrl = media.sizes[size].url
    }
  }
  // 3. ถ้าไม่มีขนาดที่ต้องการ ลองหา original
  else if (media.r2Urls && media.r2Urls.original) {
    imageUrl = media.r2Urls.original
  }
  // 4. สุดท้ายใช้ URL หลัก
  else if (media.url) {
    imageUrl = media.url
  }

  // ตรวจสอบว่า URL ใช้งานได้หรือไม่
  const isValidUrl = imageUrl && imageUrl !== fallbackSrc && !imageUrl.includes('localhost')

  if (!isValidUrl) {
    imageUrl = fallbackSrc
  }

  const imageProps = {
    src: imageUrl,
    alt: imageAlt,
    className,
    style,
    width,
    height
  }

  if (useNextImage) {
    return (
      <Image
        src={imageUrl}
        alt={imageAlt}
        className={className}
        style={style}
        width={media.width || width || 500}
        height={media.height || height || 500}
      />
    )
  }

  return <img {...imageProps} />
}

// Hook สำหรับ get URL อย่างเดียว
export function useR2ImageUrl(
  media?: R2ImageProps['media'], 
  size: R2ImageProps['size'] = 'medium',
  fallbackSrc = '/placeholder.png'
): string {
  if (!media) return fallbackSrc

  // ใช้ logic เดียวกับ component
  if (media.r2Urls && media.r2Urls[size]) {
    return media.r2Urls[size]
  }
  
  if (media.sizes && media.sizes[size]) {
    if (media.sizes[size].r2Url) {
      return media.sizes[size].r2Url
    } else if (media.sizes[size].url) {
      return media.sizes[size].url
    }
  }
  
  if (media.r2Urls && media.r2Urls.original) {
    return media.r2Urls.original
  }
  
  if (media.url) {
    return media.url
  }

  return fallbackSrc
}

export default R2Image
