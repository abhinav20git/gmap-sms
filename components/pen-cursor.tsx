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

interface CursorPoint {
  x: number
  y: number
  timestamp: number
}

interface CursorTrail {
  id: number
  x: number
  y: number
  opacity: number
  scale: number
}

interface InkDrop {
  id: number
  x: number
  y: number
  size: number
  opacity: number
  color: string
}

interface InkSegment {
  id: number
  points: { x: number; y: number }[]
  width: number
  color: string
  opacity: number
}

interface SplashDrop {
  id: number
  startX: number
  startY: number
  x: number
  y: number
  targetX: number
  targetY: number
  size: number
  opacity: number
  color: string
  progress: number
  speed: number
}

interface LaserPoint {
  x: number
  y: number
  opacity: number
}

export default function PenCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [visible, setVisible] = useState(false)
  const [invertedColor, setInvertedColor] = useState("rgb(0, 0, 0)")
  const [isHovering, setIsHovering] = useState(false)
  const [cursorTrail, setCursorTrail] = useState<CursorTrail[]>([])
  const [inkTrail, setInkTrail] = useState<InkSegment[]>([])
  const [splashDrops, setSplashDrops] = useState<SplashDrop[]>([])
  const [currentSegment, setCurrentSegment] = useState<InkSegment | null>(null)
  // Removed laserTrail state
  const cursorRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const trailCanvasRef = useRef<HTMLCanvasElement>(null)
  const inkCanvasRef = useRef<HTMLCanvasElement>(null)
  const splashCanvasRef = useRef<HTMLCanvasElement>(null)
  const laserCanvasRef = useRef<HTMLCanvasElement>(null)
  const pointsRef = useRef<CursorPoint[]>([])
  const lastPointRef = useRef<{ x: number; y: number } | null>(null)
  const lastTimeRef = useRef<number>(0)
  const animationFrameRef = useRef<number | null>(null)
  const pointerRef = useRef<HTMLDivElement>(null)
  const laserColorRef = useRef<string>("rgba(255, 0, 0, 1)")
  const laserSizeRef = useRef<number>(3)
  const isDrawingRef = useRef<boolean>(false)

  // Initialize canvas context
  useEffect(() => {
    const trailCanvas = trailCanvasRef.current
    const inkCanvas = inkCanvasRef.current
    const splashCanvas = splashCanvasRef.current
    const laserCanvas = laserCanvasRef.current

    if (!trailCanvas || !inkCanvas || !splashCanvas || !laserCanvas) return

    const trailCtx = trailCanvas.getContext("2d")
    const inkCtx = inkCanvas.getContext("2d")
    const splashCtx = splashCanvas.getContext("2d")
    const laserCtx = laserCanvas.getContext("2d")

    if (!trailCtx || !inkCtx || !splashCtx || !laserCtx) return

    // Set canvas size
    trailCanvas.width = window.innerWidth
    trailCanvas.height = window.innerHeight
    inkCanvas.width = window.innerWidth
    inkCanvas.height = window.innerHeight
    splashCanvas.width = window.innerWidth
    splashCanvas.height = window.innerHeight
    laserCanvas.width = window.innerWidth
    laserCanvas.height = window.innerHeight

    // Set up for high quality rendering
    inkCtx.lineCap = "round"
    inkCtx.lineJoin = "round"
    inkCtx.shadowBlur = 1
    inkCtx.shadowColor = "rgba(0, 0, 0, 0.3)"

    // Initialize splash canvas
    splashCtx.lineCap = "round"
    splashCtx.lineJoin = "round"

    // Handle window resize
    const handleResize = () => {
      if (trailCanvas) {
        trailCanvas.width = window.innerWidth
        trailCanvas.height = window.innerHeight
      }
      if (inkCanvas) {
        inkCanvas.width = window.innerWidth
        inkCanvas.height = window.innerHeight
      }
      if (splashCanvas) {
        splashCanvas.width = window.innerWidth
        splashCanvas.height = window.innerHeight
      }
      if (laserCanvas) {
        laserCanvas.width = window.innerWidth
        laserCanvas.height = window.innerHeight
      }
    }

    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  // Draw ink on canvas
  useEffect(() => {
    const inkCanvas = inkCanvasRef.current
    if (!inkCanvas) return

    const ctx = inkCanvas.getContext("2d")
    if (!ctx) return

    // Clear canvas
    ctx.clearRect(0, 0, inkCanvas.width, inkCanvas.height)

    // Draw all ink segments
    inkTrail.forEach((segment) => {
      if (segment.points.length < 2) return

      ctx.beginPath()
      ctx.moveTo(segment.points[0].x, segment.points[0].y)

      for (let i = 1; i < segment.points.length; i++) {
        const p0 = segment.points[i - 1]
        const p1 = segment.points[i]

        // Use quadratic curves for smoother lines
        if (i < segment.points.length - 1) {
          const xc = (p0.x + p1.x) / 2
          const yc = (p0.y + p1.y) / 2
          ctx.quadraticCurveTo(p0.x, p0.y, xc, yc)
        } else {
          ctx.lineTo(p1.x, p1.y)
        }
      }

      ctx.strokeStyle = segment.color
      ctx.globalAlpha = segment.opacity
      ctx.lineWidth = segment.width
      ctx.stroke()
    })

    // Reset alpha
    ctx.globalAlpha = 1
  }, [inkTrail])

  // Animate cursor trail
  useEffect(() => {
    const animateTrail = () => {
      const ctx = trailCanvasRef.current?.getContext("2d")
      if (!ctx || !trailCanvasRef.current) return

      // Clear canvas
      ctx.clearRect(0, 0, trailCanvasRef.current.width, trailCanvasRef.current.height)

      // Draw cursor trail
      cursorTrail.forEach((cursor) => {
        ctx.save()
        ctx.translate(cursor.x, cursor.y)
        ctx.scale(cursor.scale, cursor.scale)

        // Draw cursor SVG
        ctx.globalAlpha = cursor.opacity

        // SVG path drawing
        ctx.beginPath()
        ctx.fillStyle = "#fff"
        ctx.moveTo(-6, -11)
        ctx.lineTo(6, -11)
        ctx.lineTo(6, 7)
        ctx.lineTo(0, 11)
        ctx.lineTo(-6, 7)
        ctx.closePath()
        ctx.fill()

        ctx.beginPath()
        ctx.fillStyle = "#000"
        ctx.moveTo(-4, -9)
        ctx.lineTo(4, -9)
        ctx.lineTo(4, 6)
        ctx.lineTo(0, 9)
        ctx.lineTo(-4, 6)
        ctx.closePath()
        ctx.fill()

        ctx.restore()
      })

      // Continue animation
      animationFrameRef.current = requestAnimationFrame(animateTrail)
    }

    // Start animation if there are trail elements
    if (cursorTrail.length > 0 && !animationFrameRef.current) {
      animationFrameRef.current = requestAnimationFrame(animateTrail)
    }

    // Clean up animation frame on unmount
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
        animationFrameRef.current = null
      }
    }
  }, [cursorTrail])

  // Animate splash drops
  useEffect(() => {
    const animateSplashDrops = () => {
      const splashCanvas = splashCanvasRef.current
      if (!splashCanvas) return

      const ctx = splashCanvas.getContext("2d")
      if (!ctx) return

      // Clear canvas
      ctx.clearRect(0, 0, splashCanvas.width, splashCanvas.height)

      // Update and draw splash drops
      setSplashDrops((prevDrops) => {
        const updatedDrops = prevDrops.map((drop) => {
          // Update progress
          const newProgress = drop.progress + drop.speed

          // Calculate new position based on progress (easing out)
          const easeOutProgress = 1 - Math.pow(1 - newProgress, 2)
          const newX = drop.startX + (drop.targetX - drop.startX) * easeOutProgress
          const newY = drop.startY + (drop.targetY - drop.startY) * easeOutProgress

          // Calculate new opacity (fade out as it reaches target)
          const newOpacity = drop.opacity * (1 - newProgress)

          return {
            ...drop,
            x: newX,
            y: newY,
            progress: newProgress,
            opacity: newOpacity,
            size: drop.size * (1 + newProgress * 0.5), // Grow slightly as it moves
          }
        })

        // Draw the updated drops
        updatedDrops.forEach((drop) => {
          if (drop.opacity <= 0) return

          ctx.beginPath()
          ctx.arc(drop.x, drop.y, drop.size, 0, Math.PI * 2)
          ctx.fillStyle = drop.color
          ctx.globalAlpha = drop.opacity
          ctx.fill()

          // Add a slight shadow
          ctx.shadowColor = "rgba(0, 0, 0, 0.2)"
          ctx.shadowBlur = 2
          ctx.shadowOffsetX = 1
          ctx.shadowOffsetY = 1
        })

        // Reset shadow and alpha
        ctx.shadowColor = "transparent"
        ctx.shadowBlur = 0
        ctx.shadowOffsetX = 0
        ctx.shadowOffsetY = 0
        ctx.globalAlpha = 1

        // Keep only drops that haven't completed
        return updatedDrops.filter((drop) => drop.progress < 1 && drop.opacity > 0.05)
      })

      // Continue animation if there are drops
      if (splashDrops.length > 0) {
        animationFrameRef.current = requestAnimationFrame(animateSplashDrops)
      } else {
        animationFrameRef.current = null
      }
    }

    // Start animation if there are splash drops and no animation is running
    if (splashDrops.length > 0 && !animationFrameRef.current) {
      animationFrameRef.current = requestAnimationFrame(animateSplashDrops)
    }

    // Clean up animation frame on unmount
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [splashDrops])

  // Create ink splash effect
  const createInkSplash = (x: number, y: number) => {
    // Create between 8-12 splash drops
    const numDrops = Math.floor(Math.random() * 5) + 8
    const newDrops: SplashDrop[] = []

    const baseColor = invertedColor === "rgb(20, 20, 60)" ? "rgba(0, 0, 50, 0.7)" : "rgba(0, 0, 0, 0.7)"

    for (let i = 0; i < numDrops; i++) {
      // Random angle
      const angle = (Math.PI * 2 * i) / numDrops + Math.random() * 0.5

      // Random distance (20-60 pixels)
      const distance = Math.random() * 40 + 20

      // Calculate target position
      const targetX = x + Math.cos(angle) * distance
      const targetY = y + Math.sin(angle) * distance

      // Random size (2-6 pixels)
      const size = Math.random() * 4 + 2

      // Random speed (0.01-0.03 progress per frame)
      const speed = Math.random() * 0.02 + 0.01

      newDrops.push({
        id: Date.now() + i,
        startX: x,
        startY: y,
        x: x,
        y: y,
        targetX,
        targetY,
        size,
        opacity: 0.7,
        color: baseColor,
        progress: 0,
        speed,
      })
    }

    // Add the new drops to the state
    setSplashDrops((prev) => [...prev, ...newDrops])
  }

  // Animate laser dot (no trail)
  useEffect(() => {
    const animateLaser = () => {
      const canvas = laserCanvasRef.current
      if (!canvas) return

      const ctx = canvas.getContext("2d")
      if (!ctx) return

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Continue animation
      animationFrameRef.current = requestAnimationFrame(animateLaser)
    }

    // Start animation
    if (!animationFrameRef.current) {
      animationFrameRef.current = requestAnimationFrame(animateLaser)
    }

    // Clean up animation frame on unmount
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
        animationFrameRef.current = null
      }
    }
  }, [position])

  // Main effect for cursor behavior
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d", { willReadFrequently: true })
    if (!ctx) return

    // Set canvas size to match window
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    // Draw something on the canvas to test color sampling
    ctx.fillStyle = "rgba(255, 255, 255, 0.01)" // Nearly transparent white
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    const handleMouseMove = (e: MouseEvent) => {
      const currentPosition = { x: e.clientX, y: e.clientY }
      const now = Date.now()

      // Update cursor position
      setPosition(currentPosition)
      setVisible(true)

      // Handle ink trail - create new segments more frequently for shorter lines
      if (!isDrawingRef.current || now - lastTimeRef.current > 30) {
        // Reduced from 50 to 30ms
        // Start a new segment more frequently
        const newSegment: InkSegment = {
          id: Date.now(),
          points: [currentPosition],
          width: Math.random() * 1 + 2, // Random width between 2-3px
          color: invertedColor === "rgb(20, 20, 60)" ? "rgba(0, 0, 50, 0.7)" : "rgba(0, 0, 0, 0.7)",
          opacity: 0.6, // Reduced initial opacity from 0.7 to 0.6
        }
        setCurrentSegment(newSegment)
        setInkTrail((prev) => [...prev.slice(-8), newSegment]) // Keep only last 8 segments (reduced from 15)
        isDrawingRef.current = true
      } else if (isDrawingRef.current) {
        // Continue the current segment
        setCurrentSegment((prev) => {
          if (!prev) return null

          // Add point to current segment
          // Limit points to create shorter segments
          const updatedPoints = [...prev.points, currentPosition].slice(-8) // Limit to 8 points max

          const updatedSegment = {
            ...prev,
            points: updatedPoints,
          }

          // Update the segment in the trail
          setInkTrail((trail) => trail.map((seg) => (seg.id === prev.id ? updatedSegment : seg)))

          return updatedSegment
        })
      }

      // Sample color at cursor position
      try {
        // Get the pixel data at the cursor position
        const pixelData = ctx.getImageData(e.clientX, e.clientY, 1, 1).data
        const [r, g, b] = pixelData

        // Calculate the background color's brightness
        const brightness = (r * 299 + g * 587 + b * 114) / 1000

        // Invert the color
        const invertedR = 255 - r
        const invertedG = 255 - g
        const invertedB = 255 - b

        // Set the inverted color
        setInvertedColor(`rgb(${invertedR}, ${invertedG}, ${invertedB})`)

        // If the background is very light, use a darker color for better visibility
        if (brightness > 200) {
          setInvertedColor("rgb(20, 20, 60)")
        }
        // If the background is very dark, use a lighter color
        else if (brightness < 50) {
          setInvertedColor("rgb(220, 220, 255)")
        }
      } catch (error) {
        // Fallback if we can't read the pixel
        setInvertedColor("rgb(20, 20, 60)")
      }

      // Check if hovering over clickable elements
      const element = document.elementFromPoint(e.clientX, e.clientY)
      if (element) {
        const clickable =
          element.tagName === "A" ||
          element.tagName === "BUTTON" ||
          element.closest("a") ||
          element.closest("button") ||
          getComputedStyle(element).cursor === "pointer"
        setIsHovering(!!clickable)

        // Increase laser size when hovering over clickable elements
        laserSizeRef.current = clickable ? 5 : 3
      } else {
        setIsHovering(false)
        laserSizeRef.current = 3
      }
    }

    const handleMouseDown = (e: MouseEvent) => {
      // Remove this line: createInkSplash(e.clientX, e.clientY)

      // Pulse effect on click
      if (pointerRef.current) {
        pointerRef.current.style.width = "20px"
        pointerRef.current.style.height = "20px"
        setTimeout(() => {
          if (pointerRef.current) {
            pointerRef.current.style.width = isHovering ? "16px" : "12px"
            pointerRef.current.style.height = isHovering ? "16px" : "12px"
          }
        }, 150)
      }
    }

    const handleMouseUp = () => {
      isDrawingRef.current = false
      setCurrentSegment(null)

      // Start fading out immediately
      setInkTrail((prev) =>
        prev
          .map((segment) => ({ ...segment, opacity: segment.opacity * 0.9 }))
          .filter((segment) => segment.opacity > 0.05),
      )
    }

    const handleMouseLeave = () => {
      setVisible(false)
    }

    const handleMouseEnter = () => {
      setVisible(true)
    }

    // Capture screen content for color sampling
    const captureScreen = () => {
      // Get all elements in the document
      const elements = document.querySelectorAll("*")

      // Clear the canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw a transparent background
      ctx.fillStyle = "rgba(255, 255, 255, 0.01)"
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      // For each element, try to get its background color
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect()
        if (rect.width > 0 && rect.height > 0) {
          const style = window.getComputedStyle(el)
          const bgColor = style.backgroundColor

          if (bgColor && bgColor !== "rgba(0, 0, 0, 0)" && bgColor !== "transparent") {
            ctx.fillStyle = bgColor
            ctx.fillRect(rect.left, rect.top, rect.width, rect.height)
          }
        }
      })
    }

    // Initial capture and setup interval for periodic captures
    captureScreen()
    const captureInterval = setInterval(captureScreen, 1000)

    // Add event listeners
    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mousedown", handleMouseDown)
    document.addEventListener("mouseup", handleMouseUp)
    document.addEventListener("mouseleave", handleMouseLeave)
    document.addEventListener("mouseenter", handleMouseEnter)

    // Handle window resize
    const handleResize = () => {
      if (canvas) {
        canvas.width = window.innerWidth
        canvas.height = window.innerHeight
        captureScreen()
      }
    }

    window.addEventListener("resize", handleResize)

    // Hide the default cursor
    document.body.style.cursor = "none"

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mousedown", handleMouseDown)
      document.removeEventListener("mouseup", handleMouseUp)
      document.removeEventListener("mouseleave", handleMouseLeave)
      document.removeEventListener("mouseenter", handleMouseEnter)
      window.removeEventListener("resize", handleResize)
      clearInterval(captureInterval)

      // Restore the default cursor
      document.body.style.cursor = "auto"
    }
  }, [])

  return (
    <>
      <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full pointer-events-none opacity-0" />

      {/* Cursor trail canvas */}
      <canvas ref={trailCanvasRef} className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9998]" />

      {/* Ink trail canvas */}
      <canvas ref={inkCanvasRef} className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9997]" />

      {/* Splash effect canvas */}
      <canvas ref={splashCanvasRef} className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9996]" />

      {/* Laser effect canvas */}
      <canvas ref={laserCanvasRef} className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9995]" />

      {/* SVG Filters for glow effect */}
      <svg className="fixed top-0 left-0 w-0 h-0 z-0 pointer-events-none">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* Laser Pointer Container */}
      <div
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9999]"
        style={{
          position: "fixed",
          width: "100%",
          height: "100%",
        }}
      >
        {/* Laser Pointer Dot */}
        <div
          ref={pointerRef}
          className="absolute rounded-full"
          style={{
            left: `${position.x}px`,
            top: `${position.y}px`,
            width: isHovering ? "16px" : "12px",
            height: isHovering ? "16px" : "12px",
            backgroundColor: "rgba(255, 0, 0, 0.8)",
            transform: "translate(-50%, -50%)",
            filter: "url(#glow)",
            boxShadow: "0 0 10px 2px rgba(255, 0, 0, 0.7)",
            transition: "width 0.2s, height 0.2s",
            opacity: visible ? 1 : 0,
          }}
        />
      </div>

      {/* Pen Cursor */}
      <div
        ref={cursorRef}
        className="fixed pointer-events-none z-[9999]"
        style={{
          transform: `translate(${position.x}px, ${position.y}px)`,
          opacity: visible ? 1 : 0,
          left: 0,
          top: 0,
        }}
      >
        <div
          className="relative"
          style={{
            transform: "translate(-50%, -50%) rotate(-45deg)", // Pointing up
            transformOrigin: "center",
          }}
        >
          {/* Pen Body */}
          <div
            className="absolute"
            style={{
              width: "10px",
              height: "45px",
              backgroundColor: invertedColor,
              transform: "translateZ(0)",
              boxShadow: `
                0 3px 6px rgba(0,0,0,0.3),
                0 2px 4px rgba(0,0,0,0.2),
                inset 2px 2px 3px rgba(255,255,255,0.3),
                inset -2px -2px 3px rgba(0,0,0,0.2)
              `,
              borderRadius: "2px",
            }}
          />

          {/* Pen Tip - Now at the top */}
          <div
            className="absolute"
            style={{
              width: "4px",
              height: "12px",
              backgroundColor: invertedColor === "rgb(20, 20, 60)" ? "#d4b16a" : "#8a6642",
              transform: "translateY(-12px)", // At the top
              boxShadow: `
                0 2px 4px rgba(0,0,0,0.4),
                inset 0 -1px 2px rgba(0,0,0,0.3)
              `,
              borderRadius: "2px 2px 0 0", // Round the top
            }}
          />

          {/* Pen Cap/Highlight - Now at the bottom */}
          <div
            className="absolute"
            style={{
              width: "10px",
              height: "8px",
              backgroundColor: invertedColor === "rgb(20, 20, 60)" ? "#f0f0ff" : "#444466",
              transform: "translateY(45px)", // At the bottom
              boxShadow: "0 2px 3px rgba(0,0,0,0.2)",
              borderRadius: "0 0 2px 2px", // Round the bottom
            }}
          />

          {/* Pen Grip */}
          <div
            className="absolute"
            style={{
              width: "12px",
              height: "15px",
              backgroundColor: invertedColor === "rgb(20, 20, 60)" ? "#d0d0ff" : "#333355",
              transform: "translateX(-1px) translateY(15px)",
              boxShadow: `
                0 2px 3px rgba(0,0,0,0.3),
                inset 2px 0 2px rgba(255,255,255,0.2)
              `,
              borderRadius: "2px",
            }}
          />

          {/* Pen clip */}
          <div
            className="absolute"
            style={{
              width: "3px",
              height: "12px",
              backgroundColor: invertedColor === "rgb(20, 20, 60)" ? "#c0c0ff" : "#555577",
              transform: "translateX(8px) translateY(35px)", // Near the bottom
              boxShadow: "0 1px 2px rgba(0,0,0,0.2)",
              borderRadius: "1px",
            }}
          />

          {/* Hover effect for clickable elements */}
          {isHovering && (
            <div
              className="absolute"
              style={{
                width: "60px",
                height: "60px",
                border: `2px solid ${invertedColor}`,
                borderRadius: "50%",
                transform: "rotate(45deg) translate(-50%, -50%)",
                boxShadow: `0 0 15px ${invertedColor}`,
                opacity: 0.5,
                transition: "all 0.2s ease",
              }}
            />
          )}
        </div>
      </div>
    </>
  )
}

