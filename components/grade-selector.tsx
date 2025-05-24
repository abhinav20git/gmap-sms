
"use client"

import { useState, useEffect } from "react"
import { BookOpen } from "lucide-react"
type Book = {
  _id: string
  id: string
  title: string
  grade: string
  description: string
  category: string
  coverImage: string
}


const gradeCategories = [
  { id: "art-craft", name: "Smart Art & Craft", icon: "🎨", color: "#FFEDD5" },
  { id: "computer", name: "Genzee-computer", icon: "💻", color: "#FEE2E2" },
  { id: "marathi", name: "Kasturi-Marathi", icon: "📖", color: "#E0E7FF" },
  { id: "kids", name: "Ananda Kids", icon: "🧩", color: "#DCFCE7" },
  { id: "integrated", name: "Ananda-Integrated", icon: "🌟", color: "#FFEDD5" },
  { id: "jigyasa", name: "Jigyasa", icon: "❓", color: "#FEE2E2" },
]

function BookCard({ title, description, color,grade }: { title: string; description: string; color: string ;grade:string}) {
  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-white/20">
      <div className="h-3" style={{ backgroundColor: color }} />
      <div className="p-6">
        <div className="flex items-start">
          <div className="mr-4 mt-1">
            <div className="h-10 w-10 rounded-full flex items-center justify-center" style={{ backgroundColor: color }}>
              <BookOpen className="h-5 w-5 text-gray-700" />
            </div>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-2 text-white">{title}</h3>
            <p className="text-gray-300 text-sm">{description}</p>
            <p className="text-gray-300 text-sm">Grade {grade}</p>
            {/* <Button variant="link" className="mt-2 p-0 h-auto text-[#F2C94C] hover:text-[#E6B93C]">
              Learn more
            </Button> */}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function GradeSelector() {
  const [bookSeries, setBookSeries] = useState<Book[]>([])
  const [selectedCategory, setSelectedCategory] = useState("art-craft")
  // const [bookSeries, setBookSeries] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true)
      try {
        const res = await fetch(`/api/books?category=${selectedCategory}`)
        const data = await res.json()
        console.log(data)
        setBookSeries(data)
        // const titles = data.map((book: { category: string }) => book.category)
      // setBookSeries(titles)
      } catch (error) {
        console.error("Error fetching book series:", error)
        setBookSeries([])
      } finally {
        setLoading(false)
      }
    }

    fetchBooks()
  }, [selectedCategory])
  

console.log(bookSeries)
  const selectedColor = gradeCategories.find(cat => cat.id === selectedCategory)?.color || "#ffffff"

  return (
    <div>
      {/* Category buttons */}
      <div className="flex flex-wrap justify-center gap-4 mb-8">
        {gradeCategories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`flex items-center px-6 py-3 rounded-full transition-all duration-300 shadow-lg ${
              selectedCategory === category.id
                ? `bg-[#F2C94C] text-white shadow-xl transform scale-105`
                : `bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 border border-white/20`
            }`}
          >
            <span className="mr-2">{category.icon}</span>
            <span className="font-medium">{category.name}</span>
          </button>
        ))}
      </div>

      {/* Book series cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <p className="text-gray-300 text-center col-span-full">Loading book series...</p>
        ) : bookSeries.length === 0 ? (
          <p className="text-gray-400 text-center col-span-full">No book series found for this category.</p>
        ) : (
          [...new Map(bookSeries.map(book => [book.grade, book])).values()].map((book) => (
  <BookCard
    key={book._id}
    title={book.title}
    grade={book.grade}
    description={book.description}
    color={selectedColor}
  />
))

        )}
      </div>
    </div>
  )
}
