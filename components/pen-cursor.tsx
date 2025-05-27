// "use client"

// import { useEffect, useRef, useState } from "react"

// export default function PenCursor() {
//   const pointerRef = useRef<HTMLDivElement>(null)
//   const trailRef = useRef<SVGPathElement>(null)
//   const gradientRef = useRef<SVGLinearGradientElement>(null)

//   const [mouse, setMouse] = useState({ x: 0, y: 0 })
//   const [moving, setMoving] = useState(false)
//   const trail = useRef(Array(4).fill({ x: 0, y: 0 })) // fewer points = tighter sketch
//   const moveTimeout = useRef<NodeJS.Timeout | null>(null)

//   useEffect(() => {
//     const handleMouseMove = (e: MouseEvent) => {
//       const x = e.clientX
//       const y = e.clientY
//       setMouse({ x, y })

//       if (pointerRef.current) {
//         pointerRef.current.style.left = `${x}px`
//         pointerRef.current.style.top = `${y}px`
//       }

//       setMoving(true)
//       if (moveTimeout.current) clearTimeout(moveTimeout.current)
//       moveTimeout.current = setTimeout(() => setMoving(false), 100)
//     }

//     document.addEventListener("mousemove", handleMouseMove)
//     document.body.style.cursor = "none"

//     return () => {
//       document.removeEventListener("mousemove", handleMouseMove)
//       document.body.style.cursor = "auto"
//     }
//   }, [])

//   useEffect(() => {
//     const animate = () => {
//       if (moving) {
//         const points = trail.current.map((p, i) => {
//           if (i === 0) {
//             return {
//               x: p.x + (mouse.x - p.x) * 0.7, // higher factor for tighter trail
//               y: p.y + (mouse.y - p.y) * 0.7,
//             }
//           } else {
//             const prev = trail.current[i - 1]
//             return {
//               x: p.x + (prev.x - p.x) * 0.7,
//               y: p.y + (prev.y - p.y) * 0.7,
//             }
//           }
//         })

//         trail.current = points

//         const dx = mouse.x - points[1].x
//         const dy = mouse.y - points[1].y
//         if (gradientRef.current) {
//           gradientRef.current.setAttribute("x1", dx > 0 ? "0" : "1")
//           gradientRef.current.setAttribute("y1", dy > 0 ? "0" : "1")
//           gradientRef.current.setAttribute("x2", dx > 0 ? "1" : "0")
//           gradientRef.current.setAttribute("y2", dy > 0 ? "1" : "0")
//         }

//         if (trailRef.current) {
//           const p = trail.current
//           const d = `M ${mouse.x},${mouse.y} C ${p[1].x},${p[1].y} ${p[2].x},${p[2].y} ${p[3].x},${p[3].y}`
//           trailRef.current.setAttribute("d", d)
//         }
//       } else {
//         if (trailRef.current) trailRef.current.setAttribute("d", "")
//       }

//       requestAnimationFrame(animate)
//     }

//     animate()
//   }, [mouse, moving])

//   return (
//     <>
//       {/* Pointer dot */}
//       <div
//         ref={pointerRef}
//         style={{
//           position: "fixed",
//           top: 0,
//           left: 0,
//           width: "8px",
//           height: "8px",
//           borderRadius: "50%",
//           backgroundColor: "red",
//           boxShadow: "0 0 6px red",
//           pointerEvents: "none",
//           zIndex: 9999,
//         }}
//       />

//       {/* SVG trail path */}
//       <svg className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9998]">
//         <defs>
//           <filter id="glow">
//             <feGaussianBlur stdDeviation="3" result="coloredBlur" />
//             <feMerge>
//               <feMergeNode in="coloredBlur" />
//               <feMergeNode in="SourceGraphic" />
//             </feMerge>
//           </filter>
//           <linearGradient id="linear" ref={gradientRef}>
//             <stop offset="0%" stopColor="red" />
//             <stop offset="100%" stopColor="orange" />
//           </linearGradient>
//         </defs>
//         <path
//           ref={trailRef}
//           filter="url(#glow)"
//           stroke="url(#linear)"
//           strokeWidth="1.5"
//           fill="none"
//           style={{ transition: "opacity 0.2s ease", opacity: moving ? 1 : 0 }}
//         />
//       </svg>
//     </>
//   )
// }

"use client"

import { useEffect, useRef, useState } from "react"

interface TrailPoint {
  x: number
  y: number
}

export default function SmoothCursor() {
  const [isMobile, setIsMobile] = useState(false)
  const pointerRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<SVGPathElement>(null)
  const gradientRef = useRef<SVGLinearGradientElement>(null)

  const [mouse, setMouse] = useState({ x: 0, y: 0 })
  const [moving, setMoving] = useState(false)
  const trail = useRef<TrailPoint[]>(Array(4).fill({ x: 0, y: 0 }))
  const moveTimeout = useRef<NodeJS.Timeout | null>(null)

  // Detect mobile devices
  useEffect(() => {
    const checkMobile = () => {
      const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0
      const isSmallScreen = window.innerWidth <= 768
      const isMobileUserAgent = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent,
      )
      return isTouchDevice || isSmallScreen || isMobileUserAgent
    }

    setIsMobile(checkMobile())

    const handleResize = () => {
      setIsMobile(checkMobile())
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  useEffect(() => {
    if (isMobile) return

    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX
      const y = e.clientY
      setMouse({ x, y })

      if (pointerRef.current) {
        pointerRef.current.style.left = `${x}px`
        pointerRef.current.style.top = `${y}px`
      }

      setMoving(true)
      if (moveTimeout.current) clearTimeout(moveTimeout.current)
      moveTimeout.current = setTimeout(() => setMoving(false), 100)
    }

    document.addEventListener("mousemove", handleMouseMove)
    document.body.style.cursor = "none"
    document.documentElement.style.cursor = "none"

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.body.style.cursor = "auto"
      document.documentElement.style.cursor = "auto"
    }
  }, [isMobile])

  useEffect(() => {
    if (isMobile) return

    const animate = () => {
      if (moving) {
        // Update trail points with smooth following
        const newTrail = [...trail.current]
        newTrail[0] = { x: mouse.x, y: mouse.y }

        for (let i = 1; i < newTrail.length; i++) {
          const target = newTrail[i - 1]
          const current = newTrail[i]
          const easing = 0.3

          newTrail[i] = {
            x: current.x + (target.x - current.x) * easing,
            y: current.y + (target.y - current.y) * easing,
          }
        }

        trail.current = newTrail

        // Create smooth laser path
        if (trailRef.current && newTrail.length > 1) {
          // Create a smooth curve through all points
          let pathData = `M ${newTrail[0].x},${newTrail[0].y}`

          for (let i = 1; i < newTrail.length - 1; i++) {
            const current = newTrail[i]
            const next = newTrail[i + 1]
            const controlX = (current.x + next.x) / 2
            const controlY = (current.y + next.y) / 2
            pathData += ` Q ${current.x},${current.y} ${controlX},${controlY}`
          }

          // Add the final point
          if (newTrail.length > 1) {
            const lastPoint = newTrail[newTrail.length - 1]
            pathData += ` T ${lastPoint.x},${lastPoint.y}`
          }

          trailRef.current.setAttribute("d", pathData)
        }

        // Update gradient direction
        if (gradientRef.current && newTrail.length > 1) {
          const dx = mouse.x - newTrail[newTrail.length - 1].x
          const dy = mouse.y - newTrail[newTrail.length - 1].y

          if (Math.abs(dx) > Math.abs(dy)) {
            gradientRef.current.setAttribute("x1", dx > 0 ? "0" : "1")
            gradientRef.current.setAttribute("y1", "0")
            gradientRef.current.setAttribute("x2", dx > 0 ? "1" : "0")
            gradientRef.current.setAttribute("y2", "0")
          } else {
            gradientRef.current.setAttribute("x1", "0")
            gradientRef.current.setAttribute("y1", dy > 0 ? "0" : "1")
            gradientRef.current.setAttribute("x2", "0")
            gradientRef.current.setAttribute("y2", dy > 0 ? "1" : "0")
          }
        }
      } else {
        // Clear laser when not moving
        if (trailRef.current) {
          trailRef.current.setAttribute("d", "")
        }
      }

      requestAnimationFrame(animate)
    }

    animate()
  }, [mouse, moving, isMobile])

  // Don't render on mobile
  if (isMobile) {
    return null
  }

  return (
    <>
      <div
        ref={pointerRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "12px",
          height: "12px",
          borderRadius: "50%",
          backgroundColor: "#1e3a8a",
          boxShadow: "0 0 8px #1e3a8a",
          pointerEvents: "none",
          zIndex: 9999,
          transform: "translate(-50%, -50%)",
        }}
      />

      <svg
        className="fixed top-0 left-0 w-screen h-screen pointer-events-none z-[9998]"
        style={{ width: "100vw", height: "100vh" }}
      >
        <defs>
          <filter id="glow">
            <feGaussianBlur className="blur" result="coloredBlur" stdDeviation="4" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="linear" ref={gradientRef}>
            <stop offset="0" stopColor="#1e3a8a" stopOpacity="0" />
            <stop offset="1" stopColor="#1e3a8a" />
          </linearGradient>
        </defs>

        <path
          ref={trailRef}
          fill="transparent"
          stroke="url(#linear)"
          strokeWidth="3"
          filter="url(#glow)"
          style={{
            transition: "opacity 0.2s ease",
            opacity: moving ? 1 : 0,
          }}
        />
      </svg>
    </>
  )
}
