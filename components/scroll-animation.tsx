"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"

interface ScrollAnimationProps {
  children: React.ReactNode
  className?: string
  delay?: number
  threshold?: number
  animation?: "fade-in" | "fade-in-up" | "fade-in-left" | "fade-in-right" | "scale-in"
}

export function ScrollAnimation({
  children,
  className = "",
  delay = 0,
  threshold = 0.1,
  animation = "fade-in-up",
}: ScrollAnimationProps) {
  const [isVisible, setIsVisible] = useState(false)
  const elementRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true)
          }, delay)
        }
      },
      { threshold },
    )

    const currentElement = elementRef.current
    if (currentElement) {
      observer.observe(currentElement)
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement)
      }
    }
  }, [delay, threshold])

  return (
    <div
      ref={elementRef}
      className={`transition-all duration-800 ease-out ${
        isVisible ? `animate-${animation}` : "opacity-0 translate-y-8"
      } ${className}`}
    >
      {children}
    </div>
  )
}
