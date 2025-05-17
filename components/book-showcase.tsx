"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

// Sample book data
// const books = [
//     {
//         id: 1,
//         title: "Mathematics Mastery",
//         grade: "Grade 3",
//         description:
//             "A comprehensive mathematics textbook with interactive exercises and problem-solving techniques.",
//         cover: "/images/1.png",
//     },
//     {
//         id: 2,
//         title: "Science Explorer",
//         grade: "Grade 5",
//         description:
//             "Discover the wonders of science with experiments, illustrations, and engaging content.",
//         cover: "/images/2.png",
//     },
//     {
//         id: 3,
//         title: "English Literature",
//         grade: "Grade 7",
//         description:
//             "Explore classic and contemporary literature with comprehensive analysis and exercises.",
//         cover: "/images/3.png",
//     },
//     {
//         id: 4,
//         title: "History Chronicles",
//         grade: "Grade 9",
//         description:
//             "Journey through time with detailed historical accounts, maps, and primary sources.",
//         cover: "/images/4.png",
//     },
//     {
//         id: 5,
//         title: "Geography World",
//         grade: "Grade 6",
//         description:
//             "Explore the world's landscapes, cultures, and environments with detailed maps and illustrations.",
//         cover: "/images/5.png",
//     },
//     {
//         id: 6,
//         title: "Computer Science",
//         grade: "Grade 10",
//         description:
//             "Learn programming, algorithms, and computer concepts with practical examples.",
//         cover: "/images/6.png",
//     },
// ];
interface Book {
    id: number;
    title: string;
    grade: string;
    description: string;
    coverImage: string;
    price: string;
    category: string;
}
export default function BookShowcase() {
    const [books, setBooks] = useState<Book[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedBook, setSelectedBook] = useState<number | null>(null);

    const booksPerPage = 3;
    const totalPages = Math.ceil(books.length / booksPerPage);
    
    const nextSlide = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex + booksPerPage >= books.length
                ? 0
                : prevIndex + booksPerPage,
        );
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex - booksPerPage < 0
                ? books.length - booksPerPage
                : prevIndex - booksPerPage,
        );
    };

    const visibleBooks = books.slice(currentIndex, currentIndex + booksPerPage);
    useEffect(() => {
            const fetchBooks = async () => {
                try {
                    const res = await fetch(`/api/books?featured=true&limit=6`);
                    console.log("Response status:", res.status);
                    const data = await res.json();
                    console.log("Data received:", data);
                    const firstSixBooks = data.slice(0, 6);
                    setBooks(firstSixBooks);
                    // setBooks(data);
                } catch (error) {
                    console.error("Failed to fetch books", error);
                }
            };
    
            fetchBooks();
        }, []);
    return (
        <div className="relative">
            <div className="mb-8 flex items-center justify-between">
                <h3 className="text-2xl font-bold text-white">
                    Featured Books
                </h3>
                <div className="flex space-x-2">
                    <button
                        onClick={prevSlide}
                        className="rounded-full border border-white/20 bg-white/10 p-2 shadow-md backdrop-blur-sm transition-colors duration-300 hover:bg-white/20"
                        aria-label="Previous books"
                    >
                        <ChevronLeft className="h-6 w-6 text-white" />
                    </button>
                    <button
                        onClick={nextSlide}
                        className="rounded-full border border-white/20 bg-white/10 p-2 shadow-md backdrop-blur-sm transition-colors duration-300 hover:bg-white/20"
                        aria-label="Next books"
                    >
                        <ChevronRight className="h-6 w-6 text-white" />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                {visibleBooks.map((book) => (
                    <div key={book.id} className="group">
                        <div
                            className="   relative h-[26rem] transform cursor-pointer overflow-hidden rounded-lg shadow-xl transition-transform duration-300 group-hover:scale-105"
                            onClick={() => setSelectedBook(book.id)}
                        >
                            <Image
                                src={book.coverImage || "/placeholder.svg"}
                                alt={book.title}
                                fill
                                className="object-contain bg-white"
                                
                            />
                            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 to-transparent p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                <h4 className="text-xl font-bold text-white">
                                    {book.title}
                                </h4>
                                <p className="mt-2 text-sm text-white/80">
                                    {book.grade}
                                </p>
                                <Button className="mt-4 bg-[#F2C94C] text-white shadow-md hover:bg-[#E6B93C]">
                                    <BookOpen className="mr-2 h-4 w-4" />
                                    View Details
                                </Button>
                            </div>
                        </div>
                        <div className="mt-4">
                            <h4 className="text-lg font-bold text-white">
                                {book.title}
                            </h4>
                            <p className="text-sm font-medium text-[#EB5757]">
                                {book.grade}
                            </p>
                            <p className="mt-2 line-clamp-2 text-sm text-gray-300">
                                {book.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 flex justify-center">
                {Array.from({ length: totalPages }).map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index * booksPerPage)}
                        className={`mx-1 h-2 w-2 rounded-full ${
                            index === Math.floor(currentIndex / booksPerPage)
                                ? "bg-[#EB5757]"
                                : "bg-white/30"
                        }`}
                        aria-label={`Go to page ${index + 1}`}
                    />
                ))}
            </div>

            {/* Book Detail Modal - would be implemented with a proper modal component in a real application */}
            {selectedBook && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
                    onClick={() => setSelectedBook(null)}
                >
                    <div
                        className="max-h-[90vh] w-full max-w-3xl overflow-auto rounded-lg bg-white shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="p-6">
                            <div className="flex flex-col gap-8 md:flex-row">
                                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg shadow-xl md:w-1/3">
                                    <Image
                                        src={
                                            books.find(
                                                (b) => b.id === selectedBook,
                                            )?.coverImage || ""
                                        }
                                        alt={
                                            books.find(
                                                (b) => b.id === selectedBook,
                                            )?.title || ""
                                        }
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-2xl font-bold">
                                        {
                                            books.find(
                                                (b) => b.id === selectedBook,
                                            )?.title
                                        }
                                    </h3>
                                    <p className="mt-1 font-medium text-[#EB5757]">
                                        {
                                            books.find(
                                                (b) => b.id === selectedBook,
                                            )?.grade
                                        }
                                    </p>
                                    <div className="mt-4 space-y-4">
                                        <p className="text-gray-600">
                                            {
                                                books.find(
                                                    (b) =>
                                                        b.id === selectedBook,
                                                )?.description
                                            }
                                        </p>
                                        <div className="border-t pt-4">
                                            <h4 className="mb-2 font-bold">
                                                Key Features:
                                            </h4>
                                            <ul className="list-inside list-disc space-y-1 text-gray-600">
                                                <li>
                                                    Comprehensive curriculum
                                                    coverage
                                                </li>
                                                <li>
                                                    Interactive exercises and
                                                    activities
                                                </li>
                                                <li>
                                                    Colorful illustrations and
                                                    diagrams
                                                </li>
                                                <li>
                                                    Practice questions and
                                                    assessments
                                                </li>
                                                <li>
                                                    Teacher resources and guides
                                                </li>
                                            </ul>
                                        </div>
                                        <div className="mt-6 flex flex-wrap gap-4">
                                            <Button className="bg-[#EB5757] text-white shadow-md hover:bg-[#D64545]">
                                                Order Now
                                            </Button>
                                            <Button
                                                variant="outline"
                                                className="border-[#F2C94C] text-[#F2C94C] hover:bg-[#F2C94C] hover:text-white"
                                            >
                                                Download Sample
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <button
                                className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200"
                                onClick={() => setSelectedBook(null)}
                                aria-label="Close details"
                            >
                                ×
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
