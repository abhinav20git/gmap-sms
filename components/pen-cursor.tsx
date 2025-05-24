
"use client"

import { useEffect, useState, useRef } from "react"

interface TrailPoint {
  x: number
  y: number
  opacity: number
}

export default function PenCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [visible, setVisible] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const cursorRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const positionRef = useRef({ x: 0, y: 0 }) // For immediate access in animation frame
  const trailRef = useRef<TrailPoint[]>([]) // For immediate access in animation frame
  const requestRef = useRef<number | null>(null)
 
  // Detect mobile devices
  useEffect(() => {
    const checkMobile = () => {
      const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0
      const isSmallScreen = window.innerWidth <= 768 // Tablet and below
      const isMobileUserAgent = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent,
      )

      return isTouchDevice || isSmallScreen || isMobileUserAgent
    }

    setIsMobile(checkMobile())

    // Re-check on resize
    const handleResize = () => {
      setIsMobile(checkMobile())
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // Initialize canvas
  useEffect(() => {
    // Don't initialize canvas on mobile
    if (isMobile) return

    const canvas = canvasRef.current
    if (!canvas) return

    const handleResize = () => {
      if (canvas) {
        canvas.width = window.innerWidth
        canvas.height = window.innerHeight
      }
    }

    // Set initial size
    handleResize()

    // Handle window resize
    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [isMobile])

  // Animation loop for drawing the trail
  useEffect(() => {
    // Don't animate on mobile
    if (isMobile) return

    const animate = () => {
      const canvas = canvasRef.current
      if (!canvas) return

      const ctx = canvas.getContext("2d")
      if (!ctx) return

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Get current trail from ref for immediate access
      const currentTrail = trailRef.current

      // Draw trail
      currentTrail.forEach((point) => {
        const size = Math.max(1, 8 * point.opacity)

        // Create gradient for ink effect
        const gradient = ctx.createRadialGradient(point.x, point.y, 0, point.x, point.y, size)
        gradient.addColorStop(0, `rgba(0, 0, 50, ${point.opacity})`)
        gradient.addColorStop(1, `rgba(0, 0, 50, 0)`)

        ctx.beginPath()
        ctx.fillStyle = gradient
        ctx.arc(point.x, point.y, size, 0, Math.PI * 2)
        ctx.fill()
      })
      
      // Update trail - fade out points
      const updatedTrail = currentTrail
        .map((point) => ({
          ...point,
          opacity: point.opacity * 0.92,
        }))
        .filter((point) => point.opacity > 0.05)

      // Update ref and state
      trailRef.current = updatedTrail
     

      // Continue animation
      requestRef.current = requestAnimationFrame(animate)
    }

    // Start animation
    requestRef.current = requestAnimationFrame(animate)

    // Clean up
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current)
      }
    }
  }, [isMobile])

  // Handle mouse events
  useEffect(() => {
    // Don't add mouse events on mobile
    if (isMobile) return

    const handleMouseMove = (e: MouseEvent) => {
      const currentPosition = { x: e.clientX, y: e.clientY }

      // Update position ref for immediate access
      positionRef.current = currentPosition

      // Update state (for React rendering)
      setPosition(currentPosition)
      setVisible(true)

      // Add new point to trail
      const newPoint = {
        x: currentPosition.x,
        y: currentPosition.y,
        opacity: 0.8,
      }

      // Update trail ref directly for immediate access
      trailRef.current = [...trailRef.current, newPoint].slice(-20)

      // Check if hovering over clickable elements
      const element = document.elementFromPoint(e.clientX, e.clientY)
      if (element) {
        const clickable =
          element.tagName === "A" ||
          element.tagName === "BUTTON" ||
          element.closest("a") ||
          element.closest("button") ||
          getComputedStyle(element).cursor === "pointer"
        setIsHovering(Boolean(clickable))
      } else {
        setIsHovering(Boolean(false))
      }
    }

    const handleMouseDown = () => {
      // Pulse effect on click
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(-50%, -50%) scale(1.5)`
        setTimeout(() => {
          if (cursorRef.current) {
            cursorRef.current.style.transform = `translate(-50%, -50%) scale(1)`
          }
        }, 150)
      }
    }

    const handleMouseLeave = () => {
      setVisible(false)
    }

    const handleMouseEnter = () => {
      setVisible(true)
    }

    // Add event listeners
    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mousedown", handleMouseDown)
    document.addEventListener("mouseleave", handleMouseLeave)
    document.addEventListener("mouseenter", handleMouseEnter)

    // Hide the default cursor only on desktop
    document.body.style.cursor = "none"

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mousedown", handleMouseDown)
      document.removeEventListener("mouseleave", handleMouseLeave)
      document.removeEventListener("mouseenter", handleMouseEnter)

      // Restore the default cursor
      document.body.style.cursor = "auto"
    }
  }, [isMobile]);

  // Don't render anything on mobile
  if (isMobile) {
    return null
  }

  return (
    <>
      {/* Canvas for trail */}
      <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9998]" />

      {/* SVG Filters for glow effect */}
      <svg className="fixed top-0 left-0 w-0 h-0 z-0 pointer-events-none">
        <defs>
          <filter id="ink-glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* Main cursor dot */}
      <div
        ref={cursorRef}
        className="fixed pointer-events-none z-[9999]"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          opacity: visible ? 1 : 0,
          transform: "translate(-50%, -50%)",
          willChange: "left, top", // Optimize for position changes
        }}
      >
        <div
          className="rounded-full transition-[width,height] duration-150"
          style={{
            width: isHovering ? "12px" : "8px",
            height: isHovering ? "12px" : "8px",
            backgroundColor: "rgba(0, 0, 50, 0.8)",
            filter: "url(#ink-glow)",
            boxShadow: "0 0 5px 2px rgba(0, 0, 50, 0.6)",
          }}
        />
      </div>
    </>
  )
}

