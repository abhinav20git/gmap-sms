"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface BookPage {
  id: number
  image: string
  title?: string
  description?: string
}

const bookPages: BookPage[] = [
  {
    id: 1,
    image: "/placeholder.svg?height=500&width=400&text=Mathematics+Excellence",
    title: "Mathematics Excellence",
    description: "Grade 10",
  },
  {
    id: 2,
    image: "/placeholder.svg?height=500&width=400&text=Science+Explorer",
    title: "Science Explorer",
    description: "Grade 8",
  },
  {
    id: 3,
    image: "/placeholder.svg?height=500&width=400&text=English+Literature",
    title: "English Literature",
    description: "Grade 9",
  },
  {
    id: 4,
    image: "/placeholder.svg?height=500&width=400&text=History+Chronicles",
    title: "History Chronicles",
    description: "Grade 7",
  },
  {
    id: 5,
    image: "/placeholder.svg?height=500&width=400&text=Geography+World",
    title: "Geography World",
    description: "Grade 6",
  },
]

export default function FlippingBook() {
  const [currentPage, setCurrentPage] = useState(0)
  const [isFlipping, setIsFlipping] = useState(false)
  const [direction, setDirection] = useState<"next" | "prev">("next")
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const totalPages = bookPages.length

  const nextPage = () => {
    if (isFlipping) return
    setDirection("next")
    setIsFlipping(true)
    setTimeout(() => {
      setCurrentPage((prev) => (prev + 1) % totalPages)
      setTimeout(() => {
        setIsFlipping(false)
      }, 500)
    }, 500)
  }

  const prevPage = () => {
    if (isFlipping) return
    setDirection("prev")
    setIsFlipping(true)
    setTimeout(() => {
      setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages)
      setTimeout(() => {
        setIsFlipping(false)
      }, 500)
    }, 500)
  }

  useEffect(() => {
    // Auto-flip pages every 5 seconds
    timerRef.current = setInterval(() => {
      nextPage()
    }, 5000)

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [isFlipping])

  // Get current, next and previous pages
  const currentPageData = bookPages[currentPage]
  const nextPageData = bookPages[(currentPage + 1) % totalPages]
  const prevPageData = bookPages[(currentPage - 1 + totalPages) % totalPages]

  return (
    <div className="relative w-full h-[500px]">
      {/* Book cover and spine */}
      <div className="absolute top-0 left-0 w-[320px] h-[450px] bg-[#F2C94C] rounded-lg transform -rotate-6 z-10 shadow-xl"></div>

      {/* Book pages container */}
      <div className="absolute top-10 left-10 w-[320px] h-[450px] perspective-1000 z-20">
        {/* Current page */}
        <div
          className={`absolute inset-0 bg-white rounded-lg shadow-xl overflow-hidden transition-transform duration-1000 ease-in-out ${
            isFlipping && direction === "next"
              ? "transform-style-3d rotate-y-180"
              : isFlipping && direction === "prev"
                ? "transform-style-3d rotate-y-neg180"
                : ""
          }`}
        >
          <div className="absolute inset-0 backface-hidden">
            <Image
              src={currentPageData.image || "/placeholder.svg"}
              alt={currentPageData.title || "Book page"}
              fill
              className="object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-white p-4">
              <h3 className="font-bold text-[#2D3748]">{currentPageData.title}</h3>
              <p className="text-sm text-gray-600">{currentPageData.description}</p>
            </div>
          </div>

          {/* Back of current page (shows when flipping) */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gray-100">
            <div className="h-full w-full flex items-center justify-center p-6 text-center">
              <p className="text-gray-400 italic">Flipping to next page...</p>
            </div>
          </div>
        </div>

        {/* Next page (visible during transition) */}
        {isFlipping && direction === "next" && (
          <div className="absolute inset-0 bg-white rounded-lg shadow-xl overflow-hidden z-30 transform-style-3d rotate-y-0 transition-transform duration-1000 ease-in-out">
            <Image
              src={nextPageData.image || "/placeholder.svg"}
              alt={nextPageData.title || "Book page"}
              fill
              className="object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-white p-4">
              <h3 className="font-bold text-[#2D3748]">{nextPageData.title}</h3>
              <p className="text-sm text-gray-600">{nextPageData.description}</p>
            </div>
          </div>
        )}

        {/* Previous page (visible during transition) */}
        {isFlipping && direction === "prev" && (
          <div className="absolute inset-0 bg-white rounded-lg shadow-xl overflow-hidden z-30 transform-style-3d rotate-y-0 transition-transform duration-1000 ease-in-out">
            <Image
              src={prevPageData.image || "/placeholder.svg"}
              alt={prevPageData.title || "Book page"}
              fill
              className="object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-white p-4">
              <h3 className="font-bold text-[#2D3748]">{prevPageData.title}</h3>
              <p className="text-sm text-gray-600">{prevPageData.description}</p>
            </div>
          </div>
        )}
      </div>

      {/* Page turn shadow effect */}
      <div
        className={`absolute top-10 left-10 w-[320px] h-[450px] pointer-events-none z-40 ${
          isFlipping ? "opacity-100" : "opacity-0"
        } transition-opacity duration-500`}
      >
        <div
          className={`absolute inset-0 bg-gradient-to-r from-transparent ${
            direction === "next" ? "to-black/20" : "to-transparent"
          } rounded-r-lg`}
        ></div>
        <div
          className={`absolute inset-0 bg-gradient-to-l from-transparent ${
            direction === "prev" ? "to-black/20" : "to-transparent"
          } rounded-l-lg`}
        ></div>
      </div>

      {/* Navigation buttons */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 flex space-x-4 z-50">
        <button
          onClick={prevPage}
          disabled={isFlipping}
          className="p-2 rounded-full bg-white shadow-md hover:bg-[#FFF5E1] transition-colors duration-300 focus:outline-none"
          aria-label="Previous page"
        >
          <ChevronLeft className="h-6 w-6 text-[#2D3748]" />
        </button>
        <button
          onClick={nextPage}
          disabled={isFlipping}
          className="p-2 rounded-full bg-white shadow-md hover:bg-[#FFF5E1] transition-colors duration-300 focus:outline-none"
          aria-label="Next page"
        >
          <ChevronRight className="h-6 w-6 text-[#2D3748]" />
        </button>
      </div>

      {/* Page indicator */}
      <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 flex space-x-2 z-50">
        {bookPages.map((_, index) => (
          <div
            key={index}
            className={`h-2 w-2 rounded-full ${index === currentPage ? "bg-[#EB5757]" : "bg-gray-300"}`}
          ></div>
        ))}
      </div>

      {/* Book shadow */}
      <div className="absolute bottom-[-20px] left-[40px] w-[280px] h-[20px] bg-black/20 blur-md rounded-full z-5"></div>
    </div>
  )
}
