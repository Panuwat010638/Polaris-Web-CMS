import React from 'react'
import ImageComponent from './Image/ImageComponent'
import VideoComponent from './Video/VideoComponent'
export default function Media({ src,imageUrl,imageAlt, mute, mainClassname, imageClassname,heroUiClassname, videoClassname }) {
  const isVideo = typeof src === 'object' && src?.mimeType?.includes('video')
  return (
    <div className={`${mainClassname}`}>
      {isVideo ? (
        <VideoComponent videoClassname={videoClassname} data={src} mute={mute} />
      ) : (
        <ImageComponent imageUrl={imageUrl} imageAlt={imageAlt} heroUiClassname={heroUiClassname} data={src} imageClassname={imageClassname}/>
      )}
    </div>
  )
}
