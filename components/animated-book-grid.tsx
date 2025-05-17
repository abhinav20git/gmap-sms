"use client"

import { useState, useRef } from "react"
import Image from "next/image"
import { motion, useInView } from "framer-motion"
import { ChevronLeft, ChevronRight, BookOpen, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Book {
  id: number
  title: string
  grade: string
  description: string
  coverImage: string
  price: string
}

interface AnimatedBookGridProps {
  books: Book[]
}

export default function AnimatedBookGrid({ books }: AnimatedBookGridProps) {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const gridRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(gridRef, { once: false, amount: 0.2 })

  const booksPerPage = 8
  const totalPages = Math.ceil(books.length / booksPerPage)

  const indexOfLastBook = currentPage * booksPerPage
  const indexOfFirstBook = indexOfLastBook - booksPerPage
  // const currentBooks = books.slice(indexOfFirstBook, indexOfLastBook)
  const currentBooks = books;
  console.log(currentBooks)
  const nextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages))
  }

  const prevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1))
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }

  return (
    <div>
      <motion.div
        ref={gridRef}
        variants={container}
        initial="hidden"
        animate={isInView ? "show" : "hidden"}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
      >
        {currentBooks.map((book, index) => (
          <motion.div
            key={book.id}
            variants={item}
            className="book-card group"
            whileHover={{ y: -10, transition: { duration: 0.3 } }}
            onClick={() => setSelectedBook(book)}
          >
            {/* <div className="relative h-[350px] w-full rounded-lg overflow-hidden shadow-lg bg-red-100">
              <Image src={book.coverImage}  sizes="100%" alt={book.title} fill className="object-contain" /> */}
            <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden shadow-lg bg-white">
  <Image
    src={book.coverImage}
    alt={book.title}
    fill
    sizes="100%"
    className="object-cover"
  />

              {/* Book spine effect */}
              <div className="absolute left-0 top-0 bottom-0 w-[10px] bg-gradient-to-r from-black/30 to-transparent"></div>

              {/* Book shadow effect */}
              <div className="absolute right-0 top-0 bottom-0 w-[20px] bg-gradient-to-l from-black/20 to-transparent"></div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <h3 className="text-white font-bold text-lg">{book.title}</h3>
                <p className="text-white/80 text-sm">Grade:{book.grade}</p>
                {/* <p className="text-white/90 font-bold mt-2">Price:{book.price}</p> */}
                <div className="mt-4 flex space-x-2">
                  <Button
                    size="sm"
                    className="bg-[#F2C94C] hover:bg-[#E6B93C] text-white w-full flex items-center justify-center"
                  >
                    <BookOpen className="h-4 w-4 mr-2" />
                    Preview
                  </Button>
                </div>
              </div>
            </div>
            <div className="mt-4 text-center">
              <h3 className="font-bold text-lg text-[#2D3748] line-clamp-1">{book.title}</h3>
              <p className="text-[#EB5757] text-sm font-medium">Grade:{book.grade}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Pagination */}
      {totalPages > 1 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex justify-center mt-12 space-x-2"
        >
          <button
            onClick={prevPage}
            disabled={currentPage === 1}
            className={`p-2 rounded-full ${
              currentPage === 1
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-white shadow-md hover:bg-[#FFF5E1] text-[#2D3748]"
            } transition-colors duration-300`}
            aria-label="Previous page"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <div className="flex items-center px-4 font-medium">
            Page {currentPage} of {totalPages}
          </div>
          <button
            onClick={nextPage}
            disabled={currentPage === totalPages}
            className={`p-2 rounded-full ${
              currentPage === totalPages
                ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                : "bg-white shadow-md hover:bg-[#FFF5E1] text-[#2D3748]"
            } transition-colors duration-300`}
            aria-label="Next page"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </motion.div>
      )}

      {/* Book Detail Modal */}
      {selectedBook && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedBook(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", damping: 20 }}
            className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex flex-col md:flex-row gap-8">
                <div className="relative w-full md:w-1/3 aspect-[3/4] rounded-lg overflow-hidden shadow-lg">
                  <div className="book-3d-container">
                    <div className="book-3d">
                      <div className="book-3d-front">
                        <Image
                          src={selectedBook.coverImage || "/placeholder.svg"}
                          alt={selectedBook.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="book-3d-back"></div>
                      <div className="book-3d-spine">
                        <span className="book-3d-spine-title">{selectedBook.title}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2">{selectedBook.title}</h3>
                  <p className="text-[#EB5757] font-medium mb-4">{selectedBook.grade}</p>
                  <p className="text-gray-700 mb-6">{selectedBook.description}</p>
                  <div className="flex items-center justify-between mb-6">
                    <div className="text-2xl font-bold text-[#2D3748]">{selectedBook.price}</div>
                    {/* <div className="flex space-x-2">
                      <Button className="bg-[#EB5757] hover:bg-[#D64545] text-white">
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Add to Cart
                      </Button>
                      <Button
                        variant="outline"
                        className="border-[#F2C94C] text-[#F2C94C] hover:bg-[#F2C94C] hover:text-white"
                      >
                        <BookOpen className="h-4 w-4 mr-2" />
                        Preview
                      </Button>
                    </div> */}
                  </div>
                  <div className="border-t pt-6">
                    <h4 className="font-bold mb-2">Book Features:</h4>
                    <ul className="list-disc list-inside space-y-1 text-gray-700">
                      <li>Comprehensive coverage of all language skills</li>
                      <li>Engaging activities and exercises</li>
                      <li>Colorful illustrations and examples</li>
                      <li>Assessment questions at the end of each chapter</li>
                      <li>Digital resources accessible via QR codes</li>
                    </ul>
                  </div>
                </div>
              </div>
              <button
                className="absolute top-4 right-4 h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors duration-200"
                onClick={() => setSelectedBook(null)}
                aria-label="Close details"
              >
                ×
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
