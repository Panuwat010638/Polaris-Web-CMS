'use client'

import React from 'react'

interface MediaDebugProps {
  media?: any
  size?: string
}

export function MediaDebug({ media, size = 'medium' }: MediaDebugProps) {
  if (!media) return null

  return (
    <div className="fixed bottom-4 right-4 max-w-sm bg-black bg-opacity-80 text-white p-4 rounded-lg text-xs z-50">
      <div className="font-bold mb-2">Media Debug:</div>
      <div>Main URL: {media.url || 'None'}</div>
      
      {media.r2Urls && (
        <div>
          <div className="font-semibold mt-2">R2 URLs:</div>
          {Object.entries(media.r2Urls).map(([key, value]) => (
            <div key={key}>- {key}: {value as string}</div>
          ))}
        </div>
      )}
      
      {media.sizes && (
        <div>
          <div className="font-semibold mt-2">Sizes:</div>
          {Object.entries(media.sizes).map(([key, value]) => (
            <div key={key}>
              - {key}: 
              {(value as any).url && <div className="ml-4">url: {(value as any).url}</div>}
              {(value as any).r2Url && <div className="ml-4">r2Url: {(value as any).r2Url}</div>}
            </div>
          ))}
        </div>
      )}
      
      {media.r2Key && (
        <div>R2 Key: {media.r2Key}</div>
      )}
    </div>
  )
}
