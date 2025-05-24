"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"

const testimonials = [ 
  {
    id: 1,
    content:
      "GMAP Publication's textbooks have transformed my teaching experience. The content is well-structured, engaging, and perfectly aligned with the curriculum. My students love the colorful illustrations and interactive exercises.",
    author: "Aman G.",
    role: "Primary School Teacher",
    location: "Pune",
    avatar: "https://res.cloudinary.com/dphulm0s9/image/upload/v1739106438/a2.jpg",
  },
  {
    id: 2,
    content:
      "As a parent, I've seen a significant improvement in my child's interest in learning since we started using GMAP books. The content is presented in such an engaging way that my daughter actually looks forward to studying!",
    author: "Rahul Sharma",
    role: "Parent of Grade 4 Student",
    location: "Delhi",
    avatar: "https://res.cloudinary.com/dphulm0s9/image/upload/v1739106438/a1.jpg",
  },
  {
    id: 3,
    content:
      "The science textbooks from GMAP Publication are exceptional. They explain complex concepts in simple terms and include practical experiments that can be done with everyday materials. This hands-on approach has made science the favorite subject in my classroom.",
    author: "Mr. Deepak",
    role: "Science Department Head",
    location: "Mumbai",
    avatar: "https://res.cloudinary.com/dphulm0s9/image/upload/v1739106438/a3.jpg",
  },
  {
    id: 4,
    content:
      "I've been using GMAP's mathematics books for three years now, and they've consistently helped my students achieve excellent results. The progressive difficulty level and ample practice problems make them perfect for building strong foundations.",
    author: "Priya Sharma",
    role: "Mathematics Teacher",
    location: "Pune",
    avatar: "https://res.cloudinary.com/dphulm0s9/image/upload/v1739106438/a4.jpg",
  },
  {
    id: 5,
    content:
      "The GMAP English series has been a game-changer in our school. The stories are culturally relevant and the vocabulary exercises are well thought out. Our students have shown improved reading comprehension.",
    author: "Neha Verma",
    role: "English Teacher",
    location: "Delhi",
    // avatar: "https://res.cloudinary.com/dphulm0s9/image/upload/v1739106438/a5.jpg",
  },
  {
    id: 6,
    content:
      "Our school adopted GMAP’s integrated learning approach last year and the feedback from both teachers and students has been overwhelmingly positive. It's encouraging to see students more engaged and curious.",
    author: "Suresh Iyer",
    role: "School Administrator",
    location: "Mumbai",
    // avatar: "https://res.cloudinary.com/dphulm0s9/image/upload/v1739106438/a6.jpg",
  },
  {
    id: 7,
    content:
      "I'm impressed by the thought put into every GMAP book. The design, flow of chapters, and the learning outcomes are all clearly focused on the student's holistic development.",
    author: "Dr. Meenakshi Rao",
    role: "Educational Consultant",
    location: "Pune",
    // avatar: "https://res.cloudinary.com/dphulm0s9/image/upload/v1739106438/a7.jpg",
  },
 
  {
    id: 8,
    content:
      "GMAP books have made a remarkable difference in how we conduct our classroom activities. The integrated exercises not only support academic learning but also promote life skills.",
    author: "Anjali Desai",
    role: "Curriculum Coordinator",
    location: "Mumbai",
    // avatar: "https://res.cloudinary.com/dphulm0s9/image/upload/v1739106438/a8.jpg",
  },
  {
    id: 9,
    content:
      "I’ve been recommending GMAP books to fellow educators for their clarity and alignment with NEP guidelines. They make lesson planning so much easier.",
    author: "Karan Joshi",
    role: "Senior Educator",
    location: "Delhi",
    // avatar: "https://res.cloudinary.com/dphulm0s9/image/upload/v1739106438/a9.jpg",
  },
  {
    id: 10,
    content:
      "What I love most about GMAP books is how they blend traditional learning with modern educational practices. My son particularly enjoys the self-assessment sections.",
    author: "Sneha Kapoor",
    role: "Parent of Grade 6 Student",
    location: "Pune",
    // avatar: "https://res.cloudinary.com/dphulm0s9/image/upload/v1739106438/a10.jpg",
  },
  {
    id: 11,
    content:
      "Being a visual learner, my daughter finds GMAP books incredibly helpful. The illustrations, charts, and layout make complex topics easier to understand.",
    author: "Ravi Mehta",
    role: "Parent",
    location: "Delhi",
    // avatar: "https://res.cloudinary.com/dphulm0s9/image/upload/v1739106438/a11.jpg",
  },
  {
    id: 12,
    content:
      "Our school adopted the full GMAP curriculum last year and we've seen noticeable improvements in student participation and results. Highly recommended for progressive schools.",
    author: "Sunita Rao",
    role: "Vice Principal",
    location: "Mumbai",
    // avatar: "https://res.cloudinary.com/dphulm0s9/image/upload/v1739106438/a12.jpg",
  },


]


export default function TestimonialSlider() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  const nextSlide = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length)
  }

  const prevSlide = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length)
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimating(false)
    }, 500)

    return () => clearTimeout(timer)
  }, [currentIndex])

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 8000)

    return () => clearInterval(interval)
  }, [isAnimating])

  return (
    <div className="relative max-w-4xl mx-auto">
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="w-full flex-shrink-0 px-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-lg p-8 md:p-10 relative border border-white/20">
                <Quote className="h-12 w-12 text-[#F2C94C] opacity-30 absolute top-6 left-6" />
                <div className="relative z-10">
                  <p className="text-white text-lg md:text-xl italic mb-8">&quot;{testimonial.content}&quot;</p>
                  <div className="flex items-center">
                    <div className="relative h-14 w-14 rounded-full overflow-hidden mr-4 border-2 border-[#F2C94C] shadow-lg">
                      <Image
                        src={testimonial.avatar || "/images/placeholder.svg"}
                        alt={testimonial.author}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-white">{testimonial.author}</h4>
                      <p className="text-gray-300">{testimonial.role}</p>
                      <p className="text-gray-300">{testimonial.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center mt-8 items-center">
        <button
          onClick={prevSlide}
          className="p-2 rounded-full bg-white/10 backdrop-blur-sm shadow-md hover:bg-white/20 transition-colors duration-300 mr-4 border border-white/20"
          disabled={isAnimating}
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="h-6 w-6 text-white" />
        </button>

        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              if (isAnimating) return
              setIsAnimating(true)
              setCurrentIndex(index)
            }}
            className={`h-3 w-3 rounded-full mx-1 transition-colors duration-300 ${
              index === currentIndex ? "bg-[#EB5757]" : "bg-white/30"
            }`}
            aria-label={`Go to testimonial ${index + 1}`}
          />
        ))}

        <button
          onClick={nextSlide}
          className="p-2 rounded-full bg-white/10 backdrop-blur-sm shadow-md hover:bg-white/20 transition-colors duration-300 ml-4 border border-white/20"
          disabled={isAnimating}
          aria-label="Next testimonial"
        >
          <ChevronRight className="h-6 w-6 text-white" />
        </button>
      </div>
    </div>
  )
}
