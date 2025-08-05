'use client'

import { cn } from '@/utilities/ui'
import React, { useEffect, useRef } from 'react'

export default function VideoComponent({ data, mute, videoClassname }) {
  const videoRef = useRef(null)
  // const [showFallback] = useState<boolean>()

  useEffect(() => {
    const { current: video } = videoRef
    if (video) {
      video.addEventListener('suspend', () => {
        // setShowFallback(true);
        // console.warn('Video was suspended, rendering fallback image.')
      })
    }
  }, [])

  return (
    <video
      autoPlay
      className={cn(videoClassname)}
      controls={false}
      loop
      muted={mute}
      playsInline
      ref={videoRef}
    >
      <source src={data?.url} />
    </video>
  )
}
