'use client'
import { Image } from '@heroui/react'

export default function ImageComponent({
  heroUiClassname,
  imageClassname,
  data,
  imageAlt,
  imageUrl,
}) {
  
  return (
    <Image
      quality={100}
      className={imageClassname}
      classNames={{ wrapper:  `${heroUiClassname }` }}
      radius="none"
      src={imageUrl ? imageUrl : data?.url}
      alt={data?.alt ? data?.alt : imageAlt}
      title={data?.alt ? data?.alt : imageAlt}
      width="100%"
      height="100%"
    />
  )
}
