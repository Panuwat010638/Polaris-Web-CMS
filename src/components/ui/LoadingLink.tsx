'use client'

import React from 'react'
import Link from 'next/link'
import { useLoading } from '@/contexts/LoadingContext'

interface LoadingLinkProps {
  href: string
  children: React.ReactNode
  className?: string
  onClick?: () => void
  replace?: boolean
  scroll?: boolean
  prefetch?: boolean
  [key: string]: any
}

export default function LoadingLink({
  href,
  children,
  className = '',
  onClick,
  ...props
}: LoadingLinkProps) {
  // Removed loading trigger to avoid double loading
  // Let Next.js handle loading via loading.tsx files

  const handleClick = (e: React.MouseEvent) => {
    onClick?.()
  }

  return (
    <Link
      href={href}
      className={className}
      onClick={handleClick}
      {...props}
    >
      {children}
    </Link>
  )
}
