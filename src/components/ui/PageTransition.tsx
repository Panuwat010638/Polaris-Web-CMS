'use client'

import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface PageTransitionProps {
  children: React.ReactNode
  className?: string
}

const pageVariants = {
  initial: {
    opacity: 0,
    y: 20,
    scale: 0.98
  },
  enter: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number]
    }
  },
  exit: {
    opacity: 0,
    y: -20,
    scale: 0.98,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number]
    }
  }
}

const slideVariants = {
  initial: {
    x: '100%'
  },
  enter: {
    x: '0%',
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number]
    }
  },
  exit: {
    x: '-100%',
    transition: {
      duration: 0.6,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number]
    }
  }
}

export default function PageTransition({ children, className = '' }: PageTransitionProps) {
  return (
    <>
      {/* Page slide overlay */}
      <motion.div
        initial="initial"
        animate="enter"
        exit="exit"
        variants={slideVariants}
        className="fixed inset-0 z-[9998] bg-gradient-to-r from-pink-400 via-purple-500 to-pink-400"
      />
      
      {/* Main content */}
      <motion.div
        initial="initial"
        animate="enter"
        exit="exit"
        variants={pageVariants}
        className={`relative z-10 ${className}`}
      >
        {children}
      </motion.div>
    </>
  )
}

export function PageTransitionWrapper({ children }: { children: React.ReactNode }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <PageTransition>
        {children}
      </PageTransition>
    </AnimatePresence>
  )
}
