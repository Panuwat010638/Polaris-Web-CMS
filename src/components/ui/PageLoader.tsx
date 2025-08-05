'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

interface PageLoaderProps {
  isLoading?: boolean
  progress?: number
  currentStep?: string
  className?: string
}

export default function PageLoader({ 
  isLoading = true, 
  progress = 0,
  currentStep = 'Loading',
  className = '' 
}: PageLoaderProps) {
  const [displayProgress, setDisplayProgress] = useState(0)

  useEffect(() => {
    if (!isLoading) return

    // If progress is provided from context, use it directly
    if (progress > 0) {
      setDisplayProgress(progress)
    } else {
      // Fallback to original animation if no progress provided (for Next.js loading.tsx)
      const intervals = [
        { time: 100, progress: 15 },
        { time: 300, progress: 35 },
        { time: 600, progress: 55 },
        { time: 900, progress: 75 },
        { time: 1200, progress: 90 },
        { time: 1500, progress: 100 },
      ]

      const timeouts = intervals.map(({ time, progress: targetProgress }) => 
        setTimeout(() => {
          setDisplayProgress(targetProgress)
        }, time)
      )

      // Cleanup timeouts if component unmounts
      return () => {
        timeouts.forEach(timeout => clearTimeout(timeout))
      }
    }
  }, [isLoading, progress])

  if (!isLoading) return null

  return (
    <motion.div
      // initial={{ opacity: 0 }}
      // animate={{ opacity: 1 }}
      // exit={{ opacity: 0 }}
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-white ${className}`}
    >
      {/* Main loading content */}
      <div className="flex flex-col items-center space-y-12">
        
        {/* Logo */}
        <div className="relative">
          <Image
            src="/assets/Images/Home/tflogoslide01.png"
            alt="TF Dance"
            width={200}
            height={200}
            className="object-contain"
            priority
          />
        </div>

        {/* Progress section */}
        <div className="flex flex-col items-center space-y-4">
          {/* Loading text with current step */}
          <h3 className="text-lg font-normal text-gray-700 tracking-wide">
            {currentStep}
          </h3>

          {/* Progress bar container */}
          <div
            className="w-72 bg-gray-600 rounded-full overflow-hidden relative"
            style={{ height: '6px' }}
          >
            {/* Progress bar fill */}
            <div
              className="h-full bg-[#857f56] transition-all duration-500 ease-out"
              style={{ width: `${displayProgress}%` }}
            />
          </div>

          {/* Progress percentage */}
          <div className="text-sm font-medium text-gray-600">
            {Math.round(displayProgress)}%
          </div>
        </div>

      </div>
    </motion.div>
  )
}
