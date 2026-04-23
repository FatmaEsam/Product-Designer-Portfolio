"use client"

import { useCallback, useEffect, useRef, useState } from "react"

export function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [hoverText, setHoverText] = useState("")
  const [isTouchDevice, setIsTouchDevice] = useState(false)
  const rafRef = useRef<number>()\n  const lastUpdateRef = useRef(0)()
  const positionRef = useRef({ x: 0, y: 0 })
  const lastUpdateRef = useRef(0)

  // Check if device supports touch
  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0)
  }, [])

  const updatePosition = useCallback\(\(e: MouseEvent\) => \{\n    const now = performance.now\(\)\n    if \(now - lastUpdateRef.current < 16\) return // Throttle to ~60fps\n    lastUpdateRef.current = now\n
    positionRef.current = { x: e.clientX, y: e.clientY }

    if (rafRef.current) return

    rafRef.current = requestAnimationFrame(() => {
      setPosition(positionRef.current)
      setIsVisible(true)
      rafRef.current = undefined
    })
  }, [])

  const handleMouseLeave = useCallback(() => setIsVisible(false), [])
  const handleMouseEnter = useCallback(() => setIsVisible(true), [])

  const handleMouseOver = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement
    const cursorText = target.closest("[data-cursor-text]")?.getAttribute("data-cursor-text")

    if (cursorText) {
      setIsHovering(true)
      setHoverText(cursorText)
    } else {
      setIsHovering(false)
      setHoverText("")
    }
  }, [])

  // Handle touch events for mobile
  const handleTouchStart = useCallback(() => {
    setIsVisible(false)
  }, [])

  useEffect(() => {
    if (isTouchDevice) return

    const options = { passive: true }

    window.addEventListener("mousemove", updatePosition, options)
    window.addEventListener("mouseover", handleMouseOver, options)
    document.addEventListener("mouseleave", handleMouseLeave, options)
    document.addEventListener("mouseenter", handleMouseEnter, options)
    document.addEventListener("touchstart", handleTouchStart, options)

    return () => {
      window.removeEventListener("mousemove", updatePosition)
      window.removeEventListener("mouseover", handleMouseOver)
      document.removeEventListener("mouseleave", handleMouseLeave)
      document.removeEventListener("mouseenter", handleMouseEnter)
      document.removeEventListener("touchstart", handleTouchStart)

      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
      }
    }
  }, [updatePosition, handleMouseOver, handleMouseLeave, handleMouseEnter, handleTouchStart, isTouchDevice])

  // Don't render on touch devices or server
  if (typeof window === "undefined" || isTouchDevice) return null

  return (
    <>
