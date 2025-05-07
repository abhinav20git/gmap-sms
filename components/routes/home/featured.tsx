// import { Star } from "lucide-react";
// import Image from "next/image";
// import React from "react";

// const Featured = () => {
//     return (
//         <section className="bg-white py-20">
//             <div className="mx-auto max-w-[85rem] px-4 md:px-6 lg:px-8">
//                 <h2 className="mb-10 text-center text-2xl font-semibold md:text-3xl">
//                     FEATURED BOOKS
//                 </h2>

//                 <div className="grid grid-cols-2 gap-6 md:grid-cols-5">
//                     {[1, 2, 3, 4, 5].map((book) => (
//                         <div key={book} className="group">
//                             {book === 1 && (
//                                 <div className="absolute z-10 bg-[#f26522] px-2 py-1 text-xs text-white">
//                                     SALE
//                                 </div>
//                             )}
//                             <div className="relative mb-3 overflow-hidden">
//                                 <Image
//                                     src={`/images/s${book}.png`}
//                                     alt={`Book ${book}`}
//                                     width={200}
//                                     height={300}
//                                     className="h-auto w-full transition-transform duration-300 group-hover:scale-105"
//                                 />
//                             </div>
//                             <div className="mb-1 flex justify-center">
//                                 {[1, 2, 3, 4, 5].map((star) => (
//                                     <Star
//                                         key={star}
//                                         size={14}
//                                         className="fill-yellow-400 text-yellow-400"
//                                     />
//                                 ))}
//                             </div>
//                             <h3 className="mb-1 text-center text-sm font-medium">
//                                 Book Title Here
//                             </h3>
//                             <p className="text-center font-medium text-[#f26522]">
//                                 $78.00{" "}
//                                 <span className="ml-1 text-xs text-gray-400 line-through">
//                                     $80.00
//                                 </span>
//                             </p>
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Featured;

"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { Heart, RefreshCw, Share2, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Book = {
    id: string;
    title: string;
    author: string;
    cover: string;
    price: string | { min: string; max: string };
    rating: number;
    reviewCount: number;
    description: string;
    hasOptions?: boolean;
};

const preorderBooks: Book[] = [
    {
        id: "book1",
        title: "Don't Forget The Girl",
        author: "Camelia Doe",
        cover: "/images/s1.png",
        price: { min: "₹29.95", max: "₹59.95" },
        rating: 5,
        reviewCount: 5,
        description:
            "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in...",
        hasOptions: true,
    },
    {
        id: "book2",
        title: "Table for Two",
        author: "Amor Towles",
        cover: "/images/s2.png",
        price: "₹17.29",
        rating: 4,
        reviewCount: 4,
        description:
            "Embodying the raw, wayward spirit of rock 'n' roll, the Kilburn portable active stereo speaker takes the...",
        hasOptions: true,
    },
    {
        id: "book3",
        title: "Throne of Glass",
        author: "Sarah J. Maas",
        cover: "/images/s4.png",
        price: "₹14.13",
        rating: 4,
        reviewCount: 4,
        description:
            "Embodying the raw, wayward spirit of rock 'n' roll, the Kilburn portable active stereo speaker takes the...",
        hasOptions: true,
    },
];

export default function PreorderSection() {
    const [hoveredBook, setHoveredBook] = useState<string | null>(null);

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 15,
            },
        },
    };

    const titleVariants = {
        hidden: { opacity: 0, x: -20 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                delay: 0.2,
                duration: 0.6,
            },
        },
    };

    // const optionsVariants = {
    //     hidden: { opacity: 0, height: 0 },
    //     visible: {
    //         opacity: 1,
    //         height: "auto",
    //         transition: {
    //             duration: 0.3,
    //         },
    //     },
    // };

    // Render star ratings
    const renderRating = (rating: number) => {
        return Array(5)
            .fill(0)
            .map((_, i) => (
                <svg
                    key={i}
                    className={cn(
                        "h-4 w-4",
                        i < rating ? "text-amber-400" : "text-gray-300",
                    )}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            ));
    };

    return (
        <section className="bg-white px-4 py-16 md:px-6 lg:px-8">
            <motion.div
                className="mx-auto max-w-7xl"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={containerVariants}
            >
                <div className="mb-10 flex items-center justify-between">
                    <motion.h2
                        className="text-4xl font-medium text-gray-900 md:text-5xl"
                        variants={titleVariants}
                    >
                        Pre-order now
                    </motion.h2>
                    <motion.div
                        variants={itemVariants}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Link
                            href="/pre-orders"
                            className="flex items-center font-medium text-gray-700 hover:text-gray-900"
                        >
                            Browse All <span className="ml-1">→</span>
                        </Link>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {preorderBooks.map((book) => (
                        <motion.div
                            key={book.id}
                            className="relative overflow-hidden rounded-lg bg-white"
                            variants={itemVariants}
                            onHoverStart={() => setHoveredBook(book.id)}
                            onHoverEnd={() => setHoveredBook(null)}
                        >
                            <div className="p-4">
                                <div className="relative">
                                    <div className="relative mb-4 aspect-[2/2] w-full">
                                        <Image
                                            src={
                                                book.cover || "/placeholder.svg"
                                            }
                                            alt={book.title}
                                            fill
                                            className="rounded-md object-cover"
                                        />
                                    </div>

                                    <div className="absolute top-2 right-2 flex flex-col gap-2">
                                        <motion.button
                                            className="cursor-pointer rounded-full bg-white p-2 shadow-md"
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.9 }}
                                        >
                                            <Heart className="h-4 w-4 text-gray-600" />
                                        </motion.button>

                                        <AnimatePresence>
                                            {hoveredBook === book.id && (
                                                <>
                                                    <motion.button
                                                        className="cursor-pointer rounded-full bg-white p-2 shadow-md"
                                                        initial={{
                                                            opacity: 0,
                                                            y: 10,
                                                        }}
                                                        animate={{
                                                            opacity: 1,
                                                            y: 0,
                                                        }}
                                                        exit={{
                                                            opacity: 0,
                                                            y: 10,
                                                        }}
                                                        transition={{
                                                            delay: 0.1,
                                                        }}
                                                        whileHover={{
                                                            scale: 1.1,
                                                        }}
                                                        whileTap={{
                                                            scale: 0.9,
                                                        }}
                                                    >
                                                        <RefreshCw className="h-4 w-4 text-gray-600" />
                                                    </motion.button>

                                                    <motion.button
                                                        className="cursor-pointer rounded-full bg-white p-2 shadow-md"
                                                        initial={{
                                                            opacity: 0,
                                                            y: 10,
                                                        }}
                                                        animate={{
                                                            opacity: 1,
                                                            y: 0,
                                                        }}
                                                        exit={{
                                                            opacity: 0,
                                                            y: 10,
                                                        }}
                                                        transition={{
                                                            delay: 0.2,
                                                        }}
                                                        whileHover={{
                                                            scale: 1.1,
                                                        }}
                                                        whileTap={{
                                                            scale: 0.9,
                                                        }}
                                                    >
                                                        <Share2 className="h-4 w-4 text-gray-600" />
                                                    </motion.button>
                                                </>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </div>

                                <div className="mb-2 flex items-center">
                                    <div className="mr-1 flex">
                                        {renderRating(book.rating)}
                                    </div>
                                    <span className="text-sm text-gray-500">
                                        ({book.reviewCount})
                                    </span>
                                </div>

                                <h3 className="mb-1 text-xl font-bold">
                                    {book.title}
                                </h3>
                                <p className="mb-2 text-gray-500">
                                    {book.author}
                                </p>
                                <p className="mb-3 line-clamp-2 text-sm text-gray-600">
                                    {book.description}
                                </p>

                                <div className="flex items-start justify-between">
                                    <span className="text-lg font-medium text-green-700 md:text-xl">
                                        {typeof book.price === "string"
                                            ? book.price
                                            : `${book.price.min}-${book.price.max}`}
                                    </span>

                                    {book.hasOptions && (
                                        <AnimatePresence>
                                            {hoveredBook === book.id ? (
                                                <motion.div
                                                    initial={{
                                                        opacity: 0,
                                                        scale: 0.9,
                                                    }}
                                                    animate={{
                                                        opacity: 1,
                                                        scale: 1,
                                                    }}
                                                    exit={{
                                                        opacity: 0,
                                                        scale: 0.9,
                                                    }}
                                                    transition={{
                                                        duration: 0.2,
                                                    }}
                                                    className="absolute right-0 bottom-0"
                                                >
                                                    <Button className="cursor-pointer rounded-full bg-green-600 hover:bg-green-700">
                                                        <Plus className="mr-1 h-4 w-4" />{" "}
                                                        Select Options
                                                    </Button>
                                                </motion.div>
                                            ) : null}
                                        </AnimatePresence>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
