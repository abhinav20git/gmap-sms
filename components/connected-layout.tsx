"use client"

import { useState, useEffect, type ReactNode } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

interface ConnectedLayoutProps {
  children: ReactNode
}

export default function ConnectedLayout({ children }: ConnectedLayoutProps) {
  const [scrollY, setScrollY] = useState(0)
  const { scrollYProgress } = useScroll()

  // Create a connecting line that follows scroll progress
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="relative min-h-screen">
      {/* Connecting elements that flow through the page */}
      <div className="fixed left-0 top-0 bottom-0 w-1 z-10 pointer-events-none">
        <motion.div
          className="w-full bg-gradient-to-b from-[#F2C94C] via-[#EB5757] to-[#2D3748]"
          style={{ height: lineHeight }}
        />
      </div>

      <div className="fixed right-0 top-0 bottom-0 w-1 z-10 pointer-events-none">
        <motion.div
          className="w-full bg-gradient-to-b from-[#F2C94C] via-[#EB5757] to-[#2D3748]"
          style={{ height: lineHeight }}
        />
      </div>

      {/* Floating book elements that move with scroll */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute w-40 h-40 opacity-10"
          style={{
            x: useTransform(scrollYProgress, [0, 1], ["0vw", "20vw"]),
            y: useTransform(scrollYProgress, [0, 1], ["20vh", "80vh"]),
            rotate: useTransform(scrollYProgress, [0, 1], [0, 45]),
          }}
        >
          <div className="w-full h-full bg-[#F2C94C] rounded-lg"></div>
        </motion.div>

        <motion.div
          className="absolute w-32 h-32 opacity-10"
          style={{
            x: useTransform(scrollYProgress, [0, 1], ["80vw", "60vw"]),
            y: useTransform(scrollYProgress, [0, 1], ["10vh", "70vh"]),
            rotate: useTransform(scrollYProgress, [0, 1], [0, -30]),
          }}
        >
          <div className="w-full h-full bg-[#EB5757] rounded-lg"></div>
        </motion.div>

        <motion.div
          className="absolute w-24 h-24 opacity-10"
          style={{
            x: useTransform(scrollYProgress, [0, 1], ["40vw", "10vw"]),
            y: useTransform(scrollYProgress, [0, 1], ["90vh", "30vh"]),
            rotate: useTransform(scrollYProgress, [0, 1], [0, 60]),
          }}
        >
          <div className="w-full h-full bg-[#2D3748] rounded-lg"></div>
        </motion.div>
      </div>

      {/* Background gradient that changes with scroll */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div
          className="w-full h-full bg-gradient-radial from-white to-gray-100"
          style={{
            opacity: Math.max(0, 1 - scrollY / 1000),
          }}
        ></div>
      </div>

      {/* Main content */}
      <div className="relative z-10">{children}</div>
    </div>
  )
}
