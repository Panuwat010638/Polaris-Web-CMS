"use client"

import * as React from "react"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"
import styles from './FilterSidebar.module.css'

interface SideDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  children: React.ReactNode
}

const SideDrawer = ({ open, onOpenChange, children }: SideDrawerProps) => {
  const [isVisible, setIsVisible] = React.useState(open)
  const [shouldRender, setShouldRender] = React.useState(open)

  React.useEffect(() => {
    if (open) {
      setShouldRender(true)
      // Small delay to ensure element is rendered before animation
      setTimeout(() => setIsVisible(true), 10)
    } else {
      setIsVisible(false)
      // Wait for animation to complete before removing from DOM
      setTimeout(() => setShouldRender(false), 300)
    }
  }, [open])

  React.useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onOpenChange(false)
      }
    }

    if (open) {
      document.addEventListener("keydown", handleEscape)
      // Prevent body scroll when drawer is open
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }

    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.body.style.overflow = "unset"
    }
  }, [open, onOpenChange])

  if (!shouldRender) return null

  return (
    <div className="fixed inset-0 z-50 flex">
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${styles.filterOverlay}`}
        onClick={() => onOpenChange(false)}
        data-state={isVisible ? "open" : "closed"}
      />
      
      {/* Drawer */}
      <div
        className={cn(
          "relative flex h-full w-full max-w-sm flex-col bg-white shadow-xl transition-transform duration-300 ease-in-out",
          "border-r border-gray-200",
          styles.filterSidebar,
          styles.filterContent,
          isVisible ? "translate-x-0" : "-translate-x-full"
        )}
        data-state={isVisible ? "open" : "closed"}
      >
        {children}
      </div>
    </div>
  )
}

const SideDrawerHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn("flex flex-col space-y-2 p-6 border-b border-gray-200", styles.filterHeader, className)}
    {...props}
  />
)

const SideDrawerTitle = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) => (
  <h2
    className={cn("text-lg font-semibold leading-none tracking-tight", className)}
    {...props}
  />
)

const SideDrawerDescription = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) => (
  <p
    className={cn("text-sm text-gray-600", className)}
    {...props}
  />
)

const SideDrawerContent = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn("flex-1 overflow-y-auto", styles.filterBody, styles.filterScroll, className)}
    {...props}
  />
)

const SideDrawerFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn("border-t border-gray-200 p-6 bg-gray-50", styles.filterFooter, className)}
    {...props}
  />
)

const SideDrawerClose = ({
  className,
  onClose,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { onClose: () => void }) => (
  <button
    onClick={onClose}
    className={cn(
      "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
      styles.filterButton,
      className
    )}
    {...props}
  >
    <X className="h-4 w-4" />
    <span className="sr-only">Close</span>
  </button>
)

export {
  SideDrawer,
  SideDrawerHeader,
  SideDrawerTitle,
  SideDrawerDescription,
  SideDrawerContent,
  SideDrawerFooter,
  SideDrawerClose,
}
