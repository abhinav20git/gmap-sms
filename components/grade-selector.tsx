// "use client"

// import { useState } from "react"
// import { Button } from "@/components/ui/button"
// import { BookOpen } from "lucide-react"

// const gradeCategories = [
//   { id: "kg", name: "Kindergarten", icon: "🧸", color: "#FFEDD5" },
//   { id: "primary", name: "Primary (1-5)", icon: "📚", color: "#FEE2E2" },
//   { id: "middle", name: "Middle (6-8)", icon: "🔍", color: "#E0E7FF" },
//   { id: "high", name: "High (9-12)", icon: "🎓", color: "#DCFCE7" },
// ]

// export default function GradeSelector() {
//   const [selectedCategory, setSelectedCategory] = useState("kg")

//   return (
//     <div>
//       <div className="flex flex-wrap justify-center gap-4 mb-8">
//         {gradeCategories.map((category) => (
//           <button
//             key={category.id}
//             onClick={() => setSelectedCategory(category.id)}
//             className={`
//               flex items-center px-6 py-3 rounded-full transition-all duration-300 shadow-lg
//               ${
//                 selectedCategory === category.id
//                   ? `bg-[#F2C94C] text-white shadow-xl transform scale-105`
//                   : `bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 border border-white/20`
//               }
//             `}
//           >
//             <span className="mr-2">{category.icon}</span>
//             <span className="font-medium">{category.name}</span>
//           </button>
//         ))}
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {selectedCategory === "kg" && (
//           <>
//             {[
//               { title: "ABC Adventures", description: "Learn the alphabet through fun stories and activities" },
//               { title: "Number Friends", description: "Introduction to numbers and basic counting skills" },
//               { title: "My First Science", description: "Simple science concepts for young learners" },
//               { title: "Colorful World", description: "Explore colors, shapes, and patterns" },
//               { title: "Rhyme Time", description: "Collection of nursery rhymes with colorful illustrations" },
//               { title: "Let's Draw", description: "Basic drawing and coloring activities for little artists" },
//             ].map((book, index) => (
//               <BookCard
//                 key={index}
//                 title={book.title}
//                 description={book.description}
//                 color={gradeCategories[0].color}
//               />
//             ))}
//           </>
//         )}

//         {selectedCategory === "primary" && (
//           <>
//             {[
//               {
//                 title: "English Essentials Grade 3",
//                 description: "Comprehensive English language arts for primary students",
//               },
//               { title: "Math Mastery Grade 4", description: "Building strong foundations in mathematics" },
//               { title: "Science Explorer Grade 2", description: "Discovering the natural world through experiments" },
//               { title: "Social Studies Grade 5", description: "Learning about communities and cultures" },
//               { title: "Art & Craft Grade 1", description: "Creative projects and artistic skills development" },
//               { title: "Reading Adventures Grade 3", description: "Engaging stories to improve reading comprehension" },
//             ].map((book, index) => (
//               <BookCard
//                 key={index}
//                 title={book.title}
//                 description={book.description}
//                 color={gradeCategories[1].color}
//               />
//             ))}
//           </>
//         )}

//         {selectedCategory === "middle" && (
//           <>
//             {[
//               { title: "Advanced Mathematics Grade 7", description: "Pre-algebra and mathematical problem solving" },
//               { title: "Life Science Grade 6", description: "Biology concepts with detailed illustrations" },
//               { title: "World History Grade 8", description: "Exploring civilizations and historical events" },
//               { title: "English Literature Grade 7", description: "Classic and contemporary literature analysis" },
//               { title: "Earth Science Grade 6", description: "Geology, meteorology, and astronomy" },
//               { title: "Computer Basics Grade 8", description: "Introduction to computing and digital literacy" },
//             ].map((book, index) => (
//               <BookCard
//                 key={index}
//                 title={book.title}
//                 description={book.description}
//                 color={gradeCategories[2].color}
//               />
//             ))}
//           </>
//         )}

//         {selectedCategory === "high" && (
//           <>
//             {[
//               { title: "Calculus Grade 12", description: "Advanced mathematics for college preparation" },
//               { title: "Physics Grade 11", description: "Mechanics, electricity, and modern physics" },
//               { title: "World Literature Grade 10", description: "Global literary traditions and critical analysis" },
//               { title: "Chemistry Grade 9", description: "Atomic structure, chemical reactions, and lab work" },
//               { title: "Economics Grade 11", description: "Micro and macroeconomics principles" },
//               { title: "Computer Science Grade 10", description: "Programming fundamentals and algorithms" },
//             ].map((book, index) => (
//               <BookCard
//                 key={index}
//                 title={book.title}
//                 description={book.description}
//                 color={gradeCategories[3].color}
//               />
//             ))}
//           </>
//         )}
//       </div>
//     </div>
//   )
// }

// function BookCard({ title, description, color }: { title: string; description: string; color: string }) {
//   return (
//     <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-white/20">
//       <div className="h-3" style={{ backgroundColor: color }} />
//       <div className="p-6">
//         <div className="flex items-start">
//           <div className="mr-4 mt-1">
//             <div className="h-10 w-10 rounded-full flex items-center justify-center" style={{ backgroundColor: color }}>
//               <BookOpen className="h-5 w-5 text-gray-700" />
//             </div>
//           </div>
//           <div>
//             <h3 className="font-bold text-lg mb-2 text-white">{title}</h3>
//             <p className="text-gray-300 text-sm">{description}</p>
//             <Button variant="link" className="mt-2 p-0 h-auto text-[#F2C94C] hover:text-[#E6B93C]">
//               Learn more
//             </Button>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

"use client"

import { useState, useEffect } from "react"
import { BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { title } from "node:process"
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
