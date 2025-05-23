// "use client"

// import { useEffect, useState, useRef } from "react"

// interface InkDrop {
//   id: number
//   x: number
//   y: number
//   size: number
//   opacity: number
//   color: string
// }

// interface InkSegment {
//   id: number
//   points: { x: number; y: number }[]
//   width: number
//   color: string
//   opacity: number
// }

// interface SplashDrop {
//   id: number
//   startX: number
//   startY: number
//   x: number
//   y: number
//   targetX: number
//   targetY: number
//   size: number
//   opacity: number
//   color: string
//   progress: number
//   speed: number
// }

// export default function PenCursor() {
//   const [position, setPosition] = useState({ x: 0, y: 0 })
//   const [visible, setVisible] = useState(false)
//   const [invertedColor, setInvertedColor] = useState("rgb(0, 0, 0)")
//   const [isHovering, setIsHovering] = useState(false)
//   const [inkTrail, setInkTrail] = useState<InkSegment[]>([])
//   const [splashDrops, setSplashDrops] = useState<SplashDrop[]>([])
//   const [currentSegment, setCurrentSegment] = useState<InkSegment | null>(null)
//   const cursorRef = useRef<HTMLDivElement>(null)
//   const canvasRef = useRef<HTMLCanvasElement>(null)
//   const inkCanvasRef = useRef<HTMLCanvasElement>(null)
//   const splashCanvasRef = useRef<HTMLCanvasElement>(null)
//   const lastTimeRef = useRef<number>(0)
//   const isDrawingRef = useRef<boolean>(false)
//   const animationFrameRef = useRef<number | null>(null)

//   // Initialize canvas context
//   useEffect(() => {
//     const inkCanvas = inkCanvasRef.current
//     if (!inkCanvas) return

//     const ctx = inkCanvas.getContext("2d")
//     if (!ctx) return

//     // Set canvas size
//     inkCanvas.width = window.innerWidth
//     inkCanvas.height = window.innerHeight

//     // Set up for high quality rendering
//     ctx.lineCap = "round"
//     ctx.lineJoin = "round"
//     ctx.shadowBlur = 1
//     ctx.shadowColor = "rgba(0, 0, 0, 0.3)"

//     // Initialize splash canvas
//     const splashCanvas = splashCanvasRef.current
//     if (splashCanvas) {
//       splashCanvas.width = window.innerWidth
//       splashCanvas.height = window.innerHeight
//       const splashCtx = splashCanvas.getContext("2d")
//       if (splashCtx) {
//         splashCtx.lineCap = "round"
//         splashCtx.lineJoin = "round"
//       }
//     }

//     // Handle window resize
//     const handleResize = () => {
//       if (inkCanvas) {
//         // Save the current drawing
//         const tempCanvas = document.createElement("canvas")
//         tempCanvas.width = inkCanvas.width
//         tempCanvas.height = inkCanvas.height
//         const tempCtx = tempCanvas.getContext("2d")
//         if (tempCtx) {
//           tempCtx.drawImage(inkCanvas, 0, 0)
//         }

//         // Resize canvas
//         inkCanvas.width = window.innerWidth
//         inkCanvas.height = window.innerHeight

//         // Restore drawing
//         ctx.drawImage(tempCanvas, 0, 0)

//         // Reset context settings after resize
//         ctx.lineCap = "round"
//         ctx.lineJoin = "round"
//         ctx.shadowBlur = 1
//         ctx.shadowColor = "rgba(0, 0, 0, 0.3)"
//       }

//       // Resize splash canvas
//       if (splashCanvas) {
//         splashCanvas.width = window.innerWidth
//         splashCanvas.height = window.innerHeight
//         const splashCtx = splashCanvas.getContext("2d")
//         if (splashCtx) {
//           splashCtx.lineCap = "round"
//           splashCtx.lineJoin = "round"
//         }
//       }
//     }

//     window.addEventListener("resize", handleResize)

//     return () => {
//       window.removeEventListener("resize", handleResize)
//     }
//   }, [])

//   // Draw ink on canvas
//   useEffect(() => {
//     const inkCanvas = inkCanvasRef.current
//     if (!inkCanvas) return

//     const ctx = inkCanvas.getContext("2d")
//     if (!ctx) return

//     // Clear canvas
//     ctx.clearRect(0, 0, inkCanvas.width, inkCanvas.height)

//     // Draw all ink segments
//     inkTrail.forEach((segment) => {
//       if (segment.points.length < 2) return

//       ctx.beginPath()
//       ctx.moveTo(segment.points[0].x, segment.points[0].y)

//       for (let i = 1; i < segment.points.length; i++) {
//         const p0 = segment.points[i - 1]
//         const p1 = segment.points[i]

//         // Use quadratic curves for smoother lines
//         if (i < segment.points.length - 1) {
//           const xc = (p0.x + p1.x) / 2
//           const yc = (p0.y + p1.y) / 2
//           ctx.quadraticCurveTo(p0.x, p0.y, xc, yc)
//         } else {
//           ctx.lineTo(p1.x, p1.y)
//         }
//       }

//       ctx.strokeStyle = segment.color
//       ctx.globalAlpha = segment.opacity
//       ctx.lineWidth = segment.width
//       ctx.stroke()
//     })

//     // Reset alpha
//     ctx.globalAlpha = 1
//   }, [inkTrail])

//   // Animate splash drops
//   useEffect(() => {
//     const animateSplashDrops = () => {
//       const splashCanvas = splashCanvasRef.current
//       if (!splashCanvas) return

//       const ctx = splashCanvas.getContext("2d")
//       if (!ctx) return

//       // Clear canvas
//       ctx.clearRect(0, 0, splashCanvas.width, splashCanvas.height)

//       // Update and draw splash drops
//       setSplashDrops((prevDrops) => {
//         const updatedDrops = prevDrops.map((drop) => {
//           // Update progress
//           const newProgress = drop.progress + drop.speed

//           // Calculate new position based on progress (easing out)
//           const easeOutProgress = 1 - Math.pow(1 - newProgress, 2)
//           const newX = drop.startX + (drop.targetX - drop.startX) * easeOutProgress
//           const newY = drop.startY + (drop.targetY - drop.startY) * easeOutProgress

//           // Calculate new opacity (fade out as it reaches target)
//           const newOpacity = drop.opacity * (1 - newProgress)

//           return {
//             ...drop,
//             x: newX,
//             y: newY,
//             progress: newProgress,
//             opacity: newOpacity,
//             size: drop.size * (1 + newProgress * 0.5), // Grow slightly as it moves
//           }
//         })

//         // Draw the updated drops
//         updatedDrops.forEach((drop) => {
//           if (drop.opacity <= 0) return

//           ctx.beginPath()
//           ctx.arc(drop.x, drop.y, drop.size, 0, Math.PI * 2)
//           ctx.fillStyle = drop.color
//           ctx.globalAlpha = drop.opacity
//           ctx.fill()

//           // Add a slight shadow
//           ctx.shadowColor = "rgba(0, 0, 0, 0.2)"
//           ctx.shadowBlur = 2
//           ctx.shadowOffsetX = 1
//           ctx.shadowOffsetY = 1
//         })

//         // Reset shadow and alpha
//         ctx.shadowColor = "transparent"
//         ctx.shadowBlur = 0
//         ctx.shadowOffsetX = 0
//         ctx.shadowOffsetY = 0
//         ctx.globalAlpha = 1

//         // Keep only drops that haven't completed
//         return updatedDrops.filter((drop) => drop.progress < 1 && drop.opacity > 0.05)
//       })

//       // Continue animation if there are drops
//       if (splashDrops.length > 0) {
//         animationFrameRef.current = requestAnimationFrame(animateSplashDrops)
//       } else {
//         animationFrameRef.current = null
//       }
//     }

//     // Start animation if there are splash drops and no animation is running
//     if (splashDrops.length > 0 && !animationFrameRef.current) {
//       animationFrameRef.current = requestAnimationFrame(animateSplashDrops)
//     }

//     // Clean up animation frame on unmount
//     return () => {
//       if (animationFrameRef.current) {
//         cancelAnimationFrame(animationFrameRef.current)
//       }
//     }
//   }, [splashDrops])

//   // Create ink splash effect
//   const createInkSplash = (x: number, y: number) => {
//     // Create between 8-12 splash drops
//     const numDrops = Math.floor(Math.random() * 5) + 8
//     const newDrops: SplashDrop[] = []

//     const baseColor = invertedColor === "rgb(20, 20, 60)" ? "rgba(0, 0, 50, 0.7)" : "rgba(0, 0, 0, 0.7)"

//     for (let i = 0; i < numDrops; i++) {
//       // Random angle
//       const angle = (Math.PI * 2 * i) / numDrops + Math.random() * 0.5

//       // Random distance (20-60 pixels)
//       const distance = Math.random() * 40 + 20

//       // Calculate target position
//       const targetX = x + Math.cos(angle) * distance
//       const targetY = y + Math.sin(angle) * distance

//       // Random size (2-6 pixels)
//       const size = Math.random() * 4 + 2

//       // Random speed (0.01-0.03 progress per frame)
//       const speed = Math.random() * 0.02 + 0.01

//       newDrops.push({
//         id: Date.now() + i,
//         startX: x,
//         startY: y,
//         x: x,
//         y: y,
//         targetX,
//         targetY,
//         size,
//         opacity: 0.7,
//         color: baseColor,
//         progress: 0,
//         speed,
//       })
//     }

//     // Add the new drops to the state
//     setSplashDrops((prev) => [...prev, ...newDrops])
//   }

//   // Main effect for cursor behavior
//   useEffect(() => {
//     const canvas = canvasRef.current
//     if (!canvas) return

//     const ctx = canvas.getContext("2d", { willReadFrequently: true })
//     if (!ctx) return

//     // Set canvas size to match window
//     canvas.width = window.innerWidth
//     canvas.height = window.innerHeight

//     // Draw something on the canvas to test color sampling
//     ctx.fillStyle = "rgba(255, 255, 255, 0.01)" // Nearly transparent white
//     ctx.fillRect(0, 0, canvas.width, canvas.height)

//     const handleMouseMove = (e: MouseEvent) => {
//       const currentPosition = { x: e.clientX, y: e.clientY }
//       const now = Date.now()

//       // Update cursor position
//       setPosition(currentPosition)
//       setVisible(true)

//       // Handle ink trail - create new segments more frequently for shorter lines
//       if (!isDrawingRef.current || now - lastTimeRef.current > 30) {
//         // Reduced from 50 to 30ms
//         // Start a new segment more frequently
//         const newSegment: InkSegment = {
//           id: Date.now(),
//           points: [currentPosition],
//           width: Math.random() * 1 + 2, // Random width between 2-3px
//           color: invertedColor === "rgb(20, 20, 60)" ? "rgba(0, 0, 50, 0.7)" : "rgba(0, 0, 0, 0.7)",
//           opacity: 0.6, // Reduced initial opacity from 0.7 to 0.6
//         }
//         setCurrentSegment(newSegment)
//         setInkTrail((prev) => [...prev.slice(-8), newSegment]) // Keep only last 8 segments (reduced from 15)
//         isDrawingRef.current = true
//       } else if (isDrawingRef.current) {
//         // Continue the current segment
//         setCurrentSegment((prev) => {
//           if (!prev) return null

//           // Add point to current segment
//           // Limit points to create shorter segments
//           const updatedPoints = [...prev.points, currentPosition].slice(-8) // Limit to 8 points max

//           const updatedSegment = {
//             ...prev,
//             points: updatedPoints,
//           }

//           // Update the segment in the trail
//           setInkTrail((trail) => trail.map((seg) => (seg.id === prev.id ? updatedSegment : seg)))

//           return updatedSegment
//         })
//       }

//       lastTimeRef.current = now

//       // Sample color at cursor position
//       try {
//         // Get the pixel data at the cursor position
//         const pixelData = ctx.getImageData(e.clientX, e.clientY, 1, 1).data
//         const [r, g, b] = pixelData

//         // Calculate the background color's brightness
//         const brightness = (r * 299 + g * 587 + b * 114) / 1000

//         // Invert the color
//         const invertedR = 255 - r
//         const invertedG = 255 - g
//         const invertedB = 255 - b

//         // Set the inverted color
//         setInvertedColor(`rgb(${invertedR}, ${invertedG}, ${invertedB})`)

//         // If the background is very light, use a darker color for better visibility
//         if (brightness > 200) {
//           setInvertedColor("rgb(20, 20, 60)")
//         }
//         // If the background is very dark, use a lighter color
//         else if (brightness < 50) {
//           setInvertedColor("rgb(220, 220, 255)")
//         }
//       } catch (error) {
//         // Fallback if we can't read the pixel
//         setInvertedColor("rgb(20, 20, 60)")
//       }

//       // Check if hovering over clickable elements
//       const element = document.elementFromPoint(e.clientX, e.clientY)
//       if (element) {
//         const clickable =
//           element.tagName === "A" ||
//           element.tagName === "BUTTON" ||
//           element.closest("a") ||
//           element.closest("button") ||
//           getComputedStyle(element).cursor === "pointer"
//         // setIsHovering(clickable)
//         setIsHovering(!!clickable)
//       } else {
//         setIsHovering(false)
//       }
//     }

//     const handleMouseDown = (e: MouseEvent) => {
//       // Create ink splash at click position
//       createInkSplash(e.clientX, e.clientY)
//     }

//     const handleMouseUp = () => {
//       isDrawingRef.current = false
//       setCurrentSegment(null)

//       // Start fading out immediately
//       setInkTrail((prev) =>
//         prev
//           .map((segment) => ({ ...segment, opacity: segment.opacity * 0.9 }))
//           .filter((segment) => segment.opacity > 0.05),
//       )
//     }

//     const handleMouseLeave = () => {
//       setVisible(false)
//       isDrawingRef.current = false
//     }

//     const handleMouseEnter = () => {
//       setVisible(true)
//     }

//     // Capture screen content for color sampling
//     const captureScreen = () => {
//       // Get all elements in the document
//       const elements = document.querySelectorAll("*")

//       // Clear the canvas
//       ctx.clearRect(0, 0, canvas.width, canvas.height)

//       // Draw a transparent background
//       ctx.fillStyle = "rgba(255, 255, 255, 0.01)"
//       ctx.fillRect(0, 0, canvas.width, canvas.height)

//       // For each element, try to get its background color
//       elements.forEach((el) => {
//         const rect = el.getBoundingClientRect()
//         if (rect.width > 0 && rect.height > 0) {
//           const style = window.getComputedStyle(el)
//           const bgColor = style.backgroundColor

//           if (bgColor && bgColor !== "rgba(0, 0, 0, 0)" && bgColor !== "transparent") {
//             ctx.fillStyle = bgColor
//             ctx.fillRect(rect.left, rect.top, rect.width, rect.height)
//           }
//         }
//       })
//     }

//     // Initial capture and setup interval for periodic captures
//     captureScreen()
//     const captureInterval = setInterval(captureScreen, 1000)

//     // Fade out ink segments more quickly
//     const fadeInterval = setInterval(() => {
//       setInkTrail((prev) => {
//         if (prev.length === 0) return prev

//         return prev
//           .map((segment, index) => {
//             // Fade all segments more quickly
//             return { ...segment, opacity: segment.opacity * 0.85 } // Increased fade rate from 0.95 to 0.85
//           })
//           .filter((segment) => segment.opacity > 0.05)
//       })
//     }, 200) // Reduced from 500ms to 200ms for faster fading

//     // Add event listeners
//     document.addEventListener("mousemove", handleMouseMove)
//     document.addEventListener("mousedown", handleMouseDown)
//     document.addEventListener("mouseup", handleMouseUp)
//     document.addEventListener("mouseleave", handleMouseLeave)
//     document.addEventListener("mouseenter", handleMouseEnter)

//     // Handle window resize
//     const handleResize = () => {
//       if (canvas) {
//         canvas.width = window.innerWidth
//         canvas.height = window.innerHeight
//         captureScreen()
//       }
//     }

//     window.addEventListener("resize", handleResize)

//     // Hide the default cursor
//     document.body.style.cursor = "none"

//     return () => {
//       document.removeEventListener("mousemove", handleMouseMove)
//       document.removeEventListener("mousedown", handleMouseDown)
//       document.removeEventListener("mouseup", handleMouseUp)
//       document.removeEventListener("mouseleave", handleMouseLeave)
//       document.removeEventListener("mouseenter", handleMouseEnter)
//       window.removeEventListener("resize", handleResize)
//       clearInterval(captureInterval)
//       clearInterval(fadeInterval)

//       // Restore the default cursor
//       document.body.style.cursor = "auto"
//     }
//   }, [invertedColor])

//   return (
//     <>
//       <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full pointer-events-none opacity-0" />

//       {/* Ink trail canvas */}
//       <canvas ref={inkCanvasRef} className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9998]" />

//       {/* Splash effect canvas */}
//       <canvas ref={splashCanvasRef} className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9997]" />

//       {/* 3D Pen Cursor */}
//       <div
//         ref={cursorRef}
//         className="fixed pointer-events-none z-[9999]"
//         style={{
//           transform: `translate(${position.x}px, ${position.y}px)`,
//           opacity: visible ? 1 : 0,
//           left: 0,
//           top: 0,
//         }}
//       >
//         <div
//           className="relative"
//           style={{
//             transform: "translate(-50%, -50%) rotate(45deg)",
//             transformOrigin: "center",
//           }}
//         >
//           {/* 3D Pen Body - LARGER */}
//           <div
//             className="absolute"
//             style={{
//               width: "10px",
//               height: "45px",
//               backgroundColor: invertedColor,
//               transform: "translateZ(0)",
//               boxShadow: `
//                 0 3px 6px rgba(0,0,0,0.3),
//                 0 2px 4px rgba(0,0,0,0.2),
//                 inset 2px 2px 3px rgba(255,255,255,0.3),
//                 inset -2px -2px 3px rgba(0,0,0,0.2)
//               `,
//               borderRadius: "2px",
//             }}
//           />

//           {/* Pen Tip - LARGER */}
//           <div
//             className="absolute"
//             style={{
//               width: "4px",
//               height: "12px",
//               backgroundColor: invertedColor === "rgb(20, 20, 60)" ? "#d4b16a" : "#8a6642",
//               transform: "translateY(45px)",
//               boxShadow: `
//                 0 2px 4px rgba(0,0,0,0.4),
//                 inset 0 -1px 2px rgba(0,0,0,0.3)
//               `,
//               borderRadius: "0 0 2px 2px",
//             }}
//           />

//           {/* Pen Cap/Highlight - LARGER */}
//           <div
//             className="absolute"
//             style={{
//               width: "10px",
//               height: "8px",
//               backgroundColor: invertedColor === "rgb(20, 20, 60)" ? "#f0f0ff" : "#444466",
//               transform: "translateY(-8px)",
//               boxShadow: "0 2px 3px rgba(0,0,0,0.2)",
//               borderRadius: "2px 2px 0 0",
//             }}
//           />

//           {/* Pen Grip - LARGER */}
//           <div
//             className="absolute"
//             style={{
//               width: "12px",
//               height: "15px",
//               backgroundColor: invertedColor === "rgb(20, 20, 60)" ? "#d0d0ff" : "#333355",
//               transform: "translateX(-1px) translateY(15px)",
//               boxShadow: `
//                 0 2px 3px rgba(0,0,0,0.3),
//                 inset 2px 0 2px rgba(255,255,255,0.2)
//               `,
//               borderRadius: "2px",
//             }}
//           />

//           {/* Pen clip */}
//           <div
//             className="absolute"
//             style={{
//               width: "3px",
//               height: "12px",
//               backgroundColor: invertedColor === "rgb(20, 20, 60)" ? "#c0c0ff" : "#555577",
//               transform: "translateX(8px) translateY(-5px)",
//               boxShadow: "0 1px 2px rgba(0,0,0,0.2)",
//               borderRadius: "1px",
//             }}
//           />

//           {/* Hover effect for clickable elements */}
//           {isHovering && (
//             <div
//               className="absolute"
//               style={{
//                 width: "60px",
//                 height: "60px",
//                 border: `2px solid ${invertedColor}`,
//                 borderRadius: "50%",
//                 transform: "rotate(-45deg) translate(-50%, -50%)",
//                 boxShadow: `0 0 15px ${invertedColor}`,
//                 opacity: 0.5,
//                 transition: "all 0.2s ease",
//               }}
//             />
//           )}
//         </div>
//       </div>
//     </>
//   )
// }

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
  const [trail, setTrail] = useState<TrailPoint[]>([])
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
      setTrail(updatedTrail)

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
        setIsHovering(clickable)
      } else {
        setIsHovering(false)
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
  }, [isMobile])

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

