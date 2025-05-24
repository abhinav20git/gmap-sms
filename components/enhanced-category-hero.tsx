"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { Play, Pause, Volume2, VolumeX, Maximize, Minimize } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
// import type { Player } from "youtube-player/dist/types";
declare global {
  interface Window {
    YT: typeof YT;
    onYouTubeIframeAPIReady: () => void;
  }
}

interface EnhancedCategoryHeroProps {
  category: string
  description: string
  videoSrc: string
  subtitle:string
}

export default function EnhancedCategoryHero({ category,subtitle, videoSrc }: EnhancedCategoryHeroProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [progress, setProgress] = useState(0)
  const [showControls, setShowControls] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const [showYouTubePlayer, setShowYouTubePlayer] = useState(false)
  useEffect(() => {
    // Simulate video loading
    const timer = setTimeout(() => {
      setIsLoaded(true)
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const tag = document.createElement("script")
    tag.src = "https://www.youtube.com/iframe_api"
    document.body.appendChild(tag)
    if (!videoRef.current) return

    const videoElement = videoRef.current

    const handleTimeUpdate = () => {
      if (!videoElement) return
      const currentProgress = (videoElement.currentTime / videoElement.duration) * 100
      setProgress(currentProgress)
    }

    const handleEnded = () => {
      setIsPlaying(false)
      if (videoElement) {
        videoElement.currentTime = 0
      }
    }

    videoElement.addEventListener("timeupdate", handleTimeUpdate)
    videoElement.addEventListener("ended", handleEnded)

    return () => {
      videoElement.removeEventListener("timeupdate", handleTimeUpdate)
      videoElement.removeEventListener("ended", handleEnded)
    }
  }, [isLoaded])

  const togglePlay = () => {

   if (!showYouTubePlayer) {
    setShowYouTubePlayer(true)
    setIsPlaying(true)
    return
  }

  if (playerRef.current && playerRef.current.playVideo && playerRef.current.pauseVideo) {
    if (isPlaying) {
      playerRef.current.pauseVideo()
    } else {
      playerRef.current.playVideo()
    }
    setIsPlaying(!isPlaying)
  }
  resetControlsTimeout()
}


  const toggleMute = () => {
     if (playerRef.current) {
    if (isMuted) {
      playerRef.current.unMute()
    } else {
      playerRef.current.mute()
    }
    setIsMuted(!isMuted)
  }
  }

  const toggleFullscreen = () => {
    if (!containerRef.current) return

    if (!isFullscreen) {
      if (containerRef.current.requestFullscreen) {
        containerRef.current.requestFullscreen()
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen()
      }
    }
    setIsFullscreen(!isFullscreen)
    resetControlsTimeout()
  }

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!videoRef.current) return

    const progressBar = e.currentTarget
    const rect = progressBar.getBoundingClientRect()
    const pos = (e.clientX - rect.left) / rect.width
    const seekTime = pos * videoRef.current.duration

    videoRef.current.currentTime = seekTime
    resetControlsTimeout()
  }

  const resetControlsTimeout = () => {
    setShowControls(true)

    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current)
    }

    controlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying) {
        setShowControls(false)
      }
    }, 3000)
  }

  const handleMouseMove = () => {
    resetControlsTimeout()
  }

  const handleMouseEnter = () => {
    setShowControls(true)
  }

  const handleMouseLeave = () => {
    if (isPlaying) {
      setShowControls(false)
    }
  }

  useEffect(() => {
    return () => {
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current)
      }
    }
  }, [])
  // const playerRef = useRef<any>(null)
  const playerRef = useRef<YT.Player | null>(null);

useEffect(() => {
  const loadYouTubeAPI = () => {
    if (window.YT && window.YT.Player) {
      initPlayer()
    } else {
      window.onYouTubeIframeAPIReady = initPlayer
    }
  }

  const initPlayer = () => {
    if (playerRef.current) return

    playerRef.current = new window.YT.Player("yt-player", {
      videoId: videoSrc,
      playerVars: {
        autoplay: 1,
        mute: isMuted ? 1 : 0,
        controls: 0,
        modestbranding: 1,
        rel: 0,
      },
      events: {
        onReady: (event: YT.PlayerEvent) => {
          if (isMuted) event.target.mute()
          else event.target.unMute()

          if (isPlaying) event.target.playVideo()
        },
        onStateChange: (event: YT.OnStateChangeEvent) => {
          if (event.data === window.YT.PlayerState.ENDED) {
            setIsPlaying(false)
          }
        },
      },
    })
  }

  if (!showYouTubePlayer) return

  // Load script only once
  if (!window.YT) {
    const tag = document.createElement("script")
    tag.src = "https://www.youtube.com/iframe_api"
    document.body.appendChild(tag)
  }

  loadYouTubeAPI()
}, [showYouTubePlayer, isMuted, isPlaying, videoSrc])

  return (
    <motion.section
      ref={containerRef}
      className="relative h-screen flex items-center justify-center overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Video Background - Full immersive with no overlay */}
      <div className="absolute inset-0 z-0">
        {isLoaded && !showYouTubePlayer ? (
  <video
    ref={videoRef}
    className="w-full h-full object-cover"
    poster="/images/placeholder.svg"
    muted={isMuted}
    playsInline
    loop
  >
    <source  src={videoSrc} type="video/mp4" />
    Your browser does not support the video tag.
  </video>
) : isLoaded && showYouTubePlayer ? (
  
  
   <div className="w-full h-full">
    <div id="yt-player" className="w-full h-full"></div>
  </div>
) :


(
  <Image src="/images/placeholder.svg" alt="Video thumbnail" fill className="object-cover" priority />
)
}

      </div>

      {/* Category Title - Large, centered, and prominent */}
      {!isPlaying && (
  <div className="absolute inset-0 flex flex-col items-center justify-center z-10 ">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="text-center px-4"
    >
      {category && (
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-block px-6 py-1 bg-[#F2C94C] text-[#2D3748] rounded-full text-lg font-medium mb-3 shadow-lg"
        >
          
          {subtitle}
        </motion.span>
      )}
      <motion.h1
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="text-7xl md:text-9xl font-bold text-white mb-46 drop-shadow-lg tracking-tight"
      >
        {category.charAt(0).toUpperCase() + category.slice(1)}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="text-xl md:text-2xl text-white max-w-2xl mx-auto drop-shadow-md font-light"
      >
        Comprehensive {category.charAt(0).toUpperCase() + category.slice(1)} learning resources for students from Grade 1 to Grade 12
      </motion.p>
    </motion.div>
  </div>
)}


      {/* Minimal Video Controls - Only show on hover/interaction */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center"
          >
            <div className="w-full max-w-3xl px-4 mb-4">
              <div className="h-1 bg-white/30 rounded-full overflow-hidden cursor-pointer" onClick={handleSeek}>
                <div className="h-full bg-[#F2C94C]" style={{ width: `${progress}%` }}></div>
              </div>
            </div>

            <div className="flex items-center space-x-4 bg-black/30 backdrop-blur-sm px-6 py-3 rounded-full">
            <button
                onClick={togglePlay}
                className="w-12 h-12 rounded-full bg-[#F2C94C] flex items-center justify-center text-[#2D3748] hover:bg-[#E6B93C] transition-colors duration-300"
                aria-label={isPlaying ? "Pause video" : "Play video"}
              >
                {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
              </button>

              <button
                onClick={toggleMute}
                className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-300"
                aria-label={isMuted ? "Unmute video" : "Mute video"}
              >
                {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
              </button> 

              <button
                onClick={toggleFullscreen}
                className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-300"
                aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              >
                {isFullscreen ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Play Button Overlay - Large centered play button when video is not playing */}
      {!isPlaying && isLoaded && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.3 }}
          onClick={togglePlay}
          className=" absolute z-20 w-24 h-24 rounded-full bg-[#F2C94C]/80 backdrop-blur-sm flex items-center justify-center text-white hover:bg-[#F2C94C] transition-all duration-300 shadow-xl"
          aria-label="Play video"
        >
          <Play className="h-12 w-12 text-white" />
        </motion.button>
      )}

      {/* Loading Overlay */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-[#1A202C] z-30 flex items-center justify-center">
          <div className="text-center">
            <div className="book-loader">
              <div className="book-page"></div>
              <div className="book-page"></div>
              <div className="book-page"></div>
            </div>
            <p className="text-white mt-4 animate-pulse">Loading video...</p>
          </div>
        </div>
      )}
    </motion.section>
  )
}
