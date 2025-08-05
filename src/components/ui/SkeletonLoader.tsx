'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

interface SkeletonLoaderProps {
  type?: 'products' | 'product' | 'blog' | 'profile' | 'general'
  className?: string
}

export default function SkeletonLoader({ type = 'general', className = '' }: SkeletonLoaderProps) {
  const renderProductsGrid = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1, duration: 0.5 }}
          className="bg-white rounded-lg overflow-hidden shadow-sm"
        >
          <div className="aspect-square bg-gradient-to-br from-gray-200 to-gray-300 animate-pulse" />
          <div className="p-4 space-y-3">
            <div className="h-4 bg-gray-200 rounded animate-pulse" />
            <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse" />
            <div className="h-6 bg-gray-300 rounded w-1/2 animate-pulse" />
          </div>
        </motion.div>
      ))}
    </div>
  )

  const renderProductDetail = () => (
    <div className="max-w-7xl mx-auto p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="aspect-square bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg animate-pulse"
        />
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6"
        >
          <div className="h-8 bg-gray-200 rounded animate-pulse" />
          <div className="h-6 bg-gray-200 rounded w-3/4 animate-pulse" />
          <div className="h-12 bg-gray-300 rounded animate-pulse" />
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded animate-pulse" />
            <div className="h-4 bg-gray-200 rounded w-5/6 animate-pulse" />
            <div className="h-4 bg-gray-200 rounded w-4/5 animate-pulse" />
          </div>
        </motion.div>
      </div>
    </div>
  )

  const renderBlogList = () => (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      {Array.from({ length: 3 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.2, duration: 0.5 }}
          className="flex flex-col md:flex-row gap-6 bg-white rounded-lg overflow-hidden shadow-sm"
        >
          <div className="w-full md:w-1/3 aspect-video bg-gradient-to-br from-gray-200 to-gray-300 animate-pulse" />
          <div className="flex-1 p-6 space-y-4">
            <div className="h-6 bg-gray-200 rounded animate-pulse" />
            <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse" />
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded animate-pulse" />
              <div className="h-4 bg-gray-200 rounded w-5/6 animate-pulse" />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )

  const renderGeneral = () => (
    <div className="flex items-center justify-center min-h-[50vh]">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ 
          scale: [0.8, 1.1, 1],
          opacity: 1,
        }}
        transition={{ 
          duration: 1.5,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut"
        }}
        className="relative"
      >
        <Image
          src="/assets/Images/Home/tflogoslide01.png"
          alt="Loading..."
          width={80}
          height={80}
          className="object-contain"
          priority
        />
        
        <motion.div
          animate={{
            opacity: [0.5, 1, 0.5],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute inset-0 bg-gradient-to-r from-pink-200 via-purple-200 to-pink-200 rounded-full blur-xl opacity-30"
        />
      </motion.div>
    </div>
  )

  const renderContent = () => {
    switch (type) {
      case 'products':
        return renderProductsGrid()
      case 'product':
        return renderProductDetail()
      case 'blog':
        return renderBlogList()
      case 'profile':
        return renderGeneral()
      default:
        return renderGeneral()
    }
  }

  return (
    <div className={`w-full ${className}`}>
      {renderContent()}
    </div>
  )
}
