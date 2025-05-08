// import { Star } from "lucide-react";
// import { ChevronRight } from "lucide-react";
// import Image from "next/image";
// import React from "react";

// const Categories = () => {
//     return (
//         <section className="bg-white py-12">
//             <div className="mx-auto max-w-[85rem] px-4 md:px-6 lg:px-8">
//                 <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
//                     <div>
//                         <h3 className="mb-6 flex items-center text-xl font-bold">
//                             <span>BOOK</span>
//                             <ChevronRight
//                                 size={20}
//                                 className="ml-2 text-[#f26522]"
//                             />
//                         </h3>

//                         <div className="space-y-4">
//                             {[1, 2, 3, 4].map((book) => (
//                                 <div key={book} className="flex gap-4">
//                                     <Image
//                                         src={`/images/s${book}.png`}
//                                         alt={`Book ${book}`}
//                                         width={60}
//                                         height={80}
//                                         className="h-auto w-20"
//                                     />
//                                     <div>
//                                         <div className="mb-1 flex">
//                                             {[1, 2, 3, 4, 5].map((star) => (
//                                                 <Star
//                                                     key={star}
//                                                     size={12}
//                                                     className="fill-yellow-400 text-yellow-400"
//                                                 />
//                                             ))}
//                                         </div>
//                                         <h4 className="text-sm font-medium">
//                                             Book Title Here
//                                         </h4>
//                                         <p className="text-sm font-medium text-[#f26522]">
//                                             $78.00
//                                         </p>
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>

//                     <div>
//                         <h3 className="mb-6 flex items-center text-xl font-bold">
//                             <span>CHILDREN BOOKS</span>
//                             <ChevronRight
//                                 size={20}
//                                 className="ml-2 text-[#f26522]"
//                             />
//                         </h3>

//                         <div className="space-y-4">
//                             {[1, 2, 3, 4].map((book) => (
//                                 <div key={book} className="flex gap-4">
//                                     <Image
//                                         src={`/images/g${book}.png`}
//                                         alt={`Audio Book ${book}`}
//                                         width={1000}
//                                         height={1000}
//                                         className="h-auto w-28 object-cover"
//                                     />
//                                     <div>
//                                         <div className="mb-1 flex">
//                                             {[1, 2, 3, 4, 5].map((star) => (
//                                                 <Star
//                                                     key={star}
//                                                     size={12}
//                                                     className="fill-yellow-400 text-yellow-400"
//                                                 />
//                                             ))}
//                                         </div>
//                                         <h4 className="text-sm font-medium">
//                                             Audio Book Title
//                                         </h4>
//                                         <p className="text-sm font-medium text-[#f26522]">
//                                             $45.00
//                                         </p>
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     </div>

//                     <div>
//                         <h3 className="mb-6 flex items-center text-xl font-bold">
//                             <span>CHILDREN&apos;S BOOKS</span>
//                             <ChevronRight
//                                 size={20}
//                                 className="ml-2 text-[#f26522]"
//                             />
//                         </h3>

//                         <div className="space-y-4">
//                             {[1, 2, 3].map((book) => (
//                                 <div key={book} className="flex gap-4">
//                                     <Image
//                                         src={`/images/s${book}.png`}
//                                         alt={`Children's Book ${book}`}
//                                         width={60}
//                                         height={80}
//                                         className="h-auto w-20"
//                                     />
//                                     <div>
//                                         <div className="mb-1 flex">
//                                             {[1, 2, 3, 4, 5].map((star) => (
//                                                 <Star
//                                                     key={star}
//                                                     size={12}
//                                                     className="fill-yellow-400 text-yellow-400"
//                                                 />
//                                             ))}
//                                         </div>
//                                         <h4 className="text-sm font-medium">
//                                             Children&apos;s Book Title
//                                         </h4>
//                                         <p className="text-sm font-medium text-[#f26522]">
//                                             $35.00
//                                         </p>
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>

//                         <div className="mt-4 rounded-md bg-orange-600/90 p-4 text-white">
//                             <h4 className="mb-2 font-bold">
//                                 SIGN UP FOR THE NEWSLETTER
//                             </h4>
//                             <p className="mb-4 text-sm">
//                                 Sign up for our newsletter to get up-to-date
//                                 from us
//                             </p>
//                             <button className="w-full rounded-md bg-white px-4 py-2 text-sm font-medium text-[#f26522]">
//                                 SIGN UP
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Categories;

"use client";

"use client";

import { useState } from "react";
import { Heart, Eye, Share2, ShoppingCart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion, AnimatePresence } from "motion/react";

// Sample book data
const books = {
    popular: [
        {
            id: 1,
            title: "THE ROOM OF WHITE FIRE",
            author: "",
            price: 7.49,
            originalPrice: 9.49,
            image: "/images/g1.png",
            rating: 4,
            deal: "Latest Deal",
            discount: "-21%",
        },
        {
            id: 2,
            title: "To Kill A Mockingbird",
            author: "Dana Chambers",
            price: 17.29,
            image: "/images/s1.png",
            rating: 4,
        },
        {
            id: 3,
            title: "Extremely Loud And Incredibly Close",
            author: "Enrique Wallace",
            price: 36.08,
            image: "/images/s2.png",

            rating: 4,
        },
    ],
    onSale: [
        {
            id: 5,
            title: "The Great Gatsby",
            author: "F. Scott Fitzgerald",
            price: 12.99,
            originalPrice: 19.99,
            image: "/images/s1.png",

            rating: 5,
            discount: "-35%",
        },
        {
            id: 6,
            title: "1984",
            author: "George Orwell",
            price: 9.99,
            originalPrice: 15.99,
            image: "/images/s2.png",

            rating: 4,
            discount: "-38%",
        },
        {
            id: 7,
            title: "Pride and Prejudice",
            author: "Jane Austen",
            price: 8.49,
            originalPrice: 14.99,
            image: "/images/s3.png",

            rating: 4,
            discount: "-43%",
        },
        {
            id: 8,
            title: "The Catcher in the Rye",
            author: "J.D. Salinger",
            price: 10.99,
            originalPrice: 16.99,
            image: "/images/s4.png",

            rating: 3,
            discount: "-35%",
        },
    ],
    topRated: [
        {
            id: 9,
            title: "To Kill a Mockingbird",
            author: "Harper Lee",
            price: 14.99,
            image: "/images/s1.png",

            rating: 5,
        },
        {
            id: 10,
            title: "The Lord of the Rings",
            author: "J.R.R. Tolkien",
            price: 29.99,
            image: "/images/s2.png",

            rating: 5,
        },
        {
            id: 11,
            title: "Harry Potter and the Sorcerer's Stone",
            author: "J.K. Rowling",
            price: 24.99,
            image: "/images/s3.png",

            rating: 5,
        },
        {
            id: 12,
            title: "The Hobbit",
            author: "J.R.R. Tolkien",
            price: 19.99,
            image: "/images/s4.png",

            rating: 5,
        },
    ],
};

export default function Home() {
    const [activeTab, setActiveTab] = useState("popular");

    return (
        <main className="mx-auto w-full max-w-7xl px-4 py-8 md:px-0">
            <div className="mb-8">
                <motion.div
                    className="mb-6 flex items-center justify-between"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <motion.h1
                        className="text-4xl font-medium md:text-5xl"
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        Picks for you
                    </motion.h1>
                </motion.div>

                <Tabs
                    defaultValue="popular"
                    className="w-full"
                    onValueChange={setActiveTab}
                >
                    <motion.div
                        className="mb-6 flex justify-end"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                    >
                        <TabsList>
                            <TabsTrigger value="popular" className="px-4 py-1">
                                Popular Books
                            </TabsTrigger>
                            <TabsTrigger value="onSale" className="px-4 py-1">
                                On Sale
                            </TabsTrigger>
                            <TabsTrigger value="topRated" className="px-4 py-1">
                                Top Rated
                            </TabsTrigger>
                        </TabsList>
                    </motion.div>

                    <AnimatePresence mode="wait">
                        <motion.div key={activeTab} className="w-full">
                            <TabsContent value="popular">
                                <BookSection
                                    books={books.popular}
                                    value={"popular"}
                                />
                            </TabsContent>

                            <TabsContent value="onSale">
                                <BookSection
                                    books={books.onSale}
                                    value={"onSale"}
                                />
                            </TabsContent>

                            <TabsContent value="topRated">
                                <BookSection
                                    books={books.topRated}
                                    value={"topRated"}
                                />
                            </TabsContent>
                        </motion.div>
                    </AnimatePresence>
                </Tabs>
            </div>
        </main>
    );
}

interface Book {
    id: number;
    title: string;
    author: string;
    price: number;
    originalPrice?: number;
    image: string;
    rating: number;
    deal?: string;
    discount?: string;
}

interface BookSectionProps {
    books: Book[];
    value: string;
}

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2,
        },
    },
};

function BookSection({ books, value }: BookSectionProps) {
    return (
        <motion.div
            className={`grid grid-cols-1 gap-6 lg:grid-cols-${
                value === "popular" ? "4" : "4"
            }`}
            variants={container}
            initial="hidden"
            animate="show"
        >
            {books.map((book, index) => (
                <BookCard key={book.id} book={book} index={index} />
            ))}
        </motion.div>
    );
}

interface BookCardProps {
    book: {
        id: number;
        title: string;
        author: string;
        price: number;
        originalPrice?: number;
        image: string;
        rating: number;
        deal?: string;
        discount?: string;
    };
    index: number;
}

// Animation variants
const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const imageVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    show: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.5, ease: "easeOut" },
    },
};

const titleVariants = {
    hidden: { opacity: 0, x: -20 },
    show: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.5, delay: 0.2 },
    },
};

const authorVariants = {
    hidden: { opacity: 0, x: 20 },
    show: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.5, delay: 0.3 },
    },
};

const priceVariants = {
    hidden: { opacity: 0, y: 10 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, delay: 0.4 },
    },
};

const ratingVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            duration: 0.5,
            delay: 0.5,
            staggerChildren: 0.1,
        },
    },
};

const starVariant = {
    hidden: { opacity: 0, scale: 0 },
    show: { opacity: 1, scale: 1 },
};

const buttonVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, delay: 0.6 },
    },
};

const discountVariants = {
    hidden: { opacity: 0, scale: 0, rotate: -10 },
    show: {
        opacity: 1,
        scale: 1,
        rotate: 0,
        transition: { duration: 0.5, delay: 0.3, type: "spring" },
    },
};

function BookCard({ book, index }: BookCardProps) {
    const [isHovered, setIsHovered] = useState(false);
    const isFeatured = book.id === 1;

    return (
        <motion.div
            className={`relative h-full overflow-hidden rounded-lg transition-all duration-300 ${
                index === 0 && isFeatured ? "col-span-2" : ""
            }`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            variants={item}
        >
            {isFeatured ? (
                <div className="relative h-full overflow-hidden rounded-lg bg-green-800 text-white">
                    <div className="absolute top-4 left-4 z-10">
                        {book.deal && (
                            <motion.div
                                className="mb-1 text-sm font-medium"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 }}
                            >
                                {book.deal}
                            </motion.div>
                        )}
                        <motion.div
                            className="flex h-16 w-16 flex-col items-center justify-center rounded-full bg-yellow-300 font-bold text-black"
                            initial={{ opacity: 0, scale: 0, rotate: -10 }}
                            animate={{ opacity: 1, scale: 1, rotate: 0 }}
                            transition={{ delay: 0.3, type: "spring" }}
                        >
                            <div className="text-xs line-through">
                                ${book.originalPrice?.toFixed(2)}
                            </div>
                            <div className="text-lg">
                                ${book.price.toFixed(2)}
                            </div>
                        </motion.div>
                    </div>

                    <div className="absolute right-4 bottom-4 left-4 z-10">
                        <motion.h2
                            className="mb-2 text-4xl font-bold"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                        >
                            {book.title}
                        </motion.h2>
                        <motion.div
                            className="mt-4 flex items-center justify-between"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                        >
                            <div>
                                Buy online at{" "}
                                <a href="#" className="underline">
                                    gmap.com
                                </a>
                            </div>
                            <Button
                                variant="outline"
                                className="border-white text-black hover:bg-white hover:text-green-800"
                            >
                                Shop Now <span className="ml-1">→</span>
                            </Button>
                        </motion.div>
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <motion.img
                        src={book.image || "/placeholder.svg"}
                        alt={book.title}
                        className="h-full w-full object-cover opacity-60"
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 0.6, scale: 1 }}
                        transition={{ duration: 0.7 }}
                    />
                </div>
            ) : (
                <div className="flex h-full flex-col rounded-lg bg-white shadow-sm">
                    <div className="relative overflow-hidden">
                        {book.discount && (
                            <motion.div
                                className="absolute top-2 right-2 z-10 rounded-sm bg-red-600 px-2 py-1 text-xs font-bold text-white"
                                variants={discountVariants}
                            >
                                {book.discount}
                            </motion.div>
                        )}

                        <div className="relative pt-[100%]">
                            <motion.img
                                src={book.image || "/placeholder.svg"}
                                alt={book.title}
                                className="absolute inset-0 h-full w-full object-cover"
                                variants={imageVariants}
                            />

                            {/* Hover options */}
                            <div
                                className={`absolute right-2 flex flex-col gap-2 transition-all duration-300 ${
                                    isHovered
                                        ? "translate-x-0 opacity-100"
                                        : "translate-x-10 opacity-0"
                                }`}
                            >
                                <Button
                                    size="icon"
                                    variant="secondary"
                                    className="h-10 w-10 rounded-full"
                                >
                                    <Heart className="h-5 w-5" />
                                </Button>
                                <Button
                                    size="icon"
                                    variant="secondary"
                                    className="h-10 w-10 rounded-full"
                                >
                                    <Eye className="h-5 w-5" />
                                </Button>
                                <Button
                                    size="icon"
                                    variant="secondary"
                                    className="h-10 w-10 rounded-full"
                                >
                                    <Share2 className="h-5 w-5" />
                                </Button>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-grow flex-col p-4">
                        <motion.div variants={ratingVariants}>
                            <StarRating rating={book.rating} />
                        </motion.div>

                        <motion.h3
                            className="mt-2 text-lg font-semibold"
                            variants={titleVariants}
                        >
                            {book.title}
                        </motion.h3>

                        {book.author && (
                            <motion.p
                                className="text-sm text-gray-500"
                                variants={authorVariants}
                            >
                                {book.author}
                            </motion.p>
                        )}

                        <div className="mt-auto flex items-center justify-between pt-4">
                            <motion.div
                                className="flex items-center"
                                variants={priceVariants}
                            >
                                {book.originalPrice ? (
                                    <div className="flex items-center gap-2">
                                        <span className="text-xl font-bold text-green-700">
                                            ${book.price.toFixed(2)}
                                        </span>
                                        <span className="text-sm text-gray-500 line-through">
                                            ${book.originalPrice.toFixed(2)}
                                        </span>
                                    </div>
                                ) : (
                                    <span className="text-xl font-bold text-green-700">
                                        ${book.price.toFixed(2)}
                                    </span>
                                )}
                            </motion.div>

                            <motion.div variants={buttonVariants}>
                                <Button
                                    variant="default"
                                    className={`cursor-pointer rounded-full bg-green-700 transition-all duration-300 hover:bg-green-800 ${
                                        isHovered ? "opacity-100" : "opacity-0"
                                    }`}
                                >
                                    <ShoppingCart className="mr-2 h-4 w-4" />{" "}
                                    Add To Cart
                                </Button>
                            </motion.div>
                        </div>
                    </div>
                </div>
            )}
        </motion.div>
    );
}

interface StarRatingProps {
    rating: number;
    maxRating?: number;
}

function StarRating({ rating, maxRating = 5 }: StarRatingProps) {
    return (
        <div className="flex items-center">
            {[...Array(maxRating)].map((_, i) => (
                <motion.div key={i} variants={starVariant} custom={i}>
                    <Star
                        className={`h-4 w-4 ${i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                    />
                </motion.div>
            ))}
            <motion.span
                className="ml-1 text-xs text-gray-500"
                variants={starVariant}
                custom={maxRating}
            >
                ({rating})
            </motion.span>
        </div>
    );
}
