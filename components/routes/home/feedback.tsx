// import React from "react";

// const Feedback = () => {
//     return (
//         <section className="bg-[#3d2b1f] py-12 text-white">
//             <div className="container mx-auto px-4 text-center md:px-6 lg:px-8">
//                 <div className="mx-auto max-w-3xl">
//                     <div className="mb-6 font-serif text-4xl">&quot;</div>
//                     <p className="mb-6 text-lg">
//                         At first, I thought books were boring. But when I
//                         started reading your books, I realized that they&apos;re
//                         actually fun and exciting. I really love the books you
//                         sell. Thank you!
//                     </p>
//                     <div className="flex justify-center space-x-2">
//                         <button className="h-3 w-3 rounded-full bg-gray-400"></button>
//                         <button className="h-3 w-3 rounded-full bg-[#f26522]"></button>
//                         <button className="h-3 w-3 rounded-full bg-gray-400"></button>
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Feedback;

"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";
import type { CarouselApi } from "@/components/ui/carousel";

type Testimonial = {
    id: string;
    name: string;
    date: string;
    rating: number;
    title: string;
    content: string;
};

const testimonials: Testimonial[] = [
    {
        id: "t1",
        name: "Pam Pruitt",
        date: "Dec 10, 2024",
        rating: 5,
        title: "Great Books, Excellent Service",
        content:
            "Not only diverse books but also friendly and helpful staff. A memorable book shopping experience!",
    },
    {
        id: "t2",
        name: "Chloe H.",
        date: "Dec 1, 2024",
        rating: 5,
        title: "A Haven for Book Lovers",
        content:
            "Every visit is an immersion into the world of knowledge. Quality books and attentive customer service.",
    },
    {
        id: "t3",
        name: "Joanne H.",
        date: "Dec 2, 2024",
        rating: 5,
        title: "A Paradise of Knowledge",
        content:
            "An amazing space for book lovers, offering the latest and most high-quality titles across genres",
    },
    {
        id: "t4",
        name: "Viorel M.",
        date: "Nov 28, 2024",
        rating: 5,
        title: "Quick and Reliable",
        content:
            "Fast shipping and excellent customer service. Will definitely order again!",
    },
];

export default function TestimonialSection() {
    const [api, setApi] = useState<CarouselApi>();
    const [current, setCurrent] = useState(0);

    //eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!api) {
            return;
        }

        setCount(api.scrollSnapList().length);
        setCurrent(api.selectedScrollSnap());

        api.on("select", () => {
            setCurrent(api.selectedScrollSnap());
        });
    }, [api]);

    // Auto-advance carousel
    useEffect(() => {
        if (!api) return;

        const interval = setInterval(() => {
            api.scrollNext();
        }, 5000);

        return () => clearInterval(interval);
    }, [api]);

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

    const titleVariants = {
        hidden: { opacity: 0, y: -20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                delay: 0.2,
                duration: 0.6,
            },
        },
    };

    // Render star ratings
    const renderRating = (rating: number) => {
        return Array(5)
            .fill(0)
            .map((_, i) => (
                <svg
                    key={i}
                    className={cn(
                        "h-5 w-5",
                        i < rating ? "text-yellow-500" : "text-gray-300",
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
        <section className="bg-gray-50 px-4 py-20 md:px-6 lg:px-8">
            <motion.div
                className="mx-auto max-w-7xl"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={containerVariants}
            >
                <motion.h2
                    className="mb-12 text-center text-4xl font-medium text-gray-900 md:text-5xl"
                    variants={titleVariants}
                >
                    What client says
                </motion.h2>

                <div className="flex flex-col items-center gap-8 md:flex-row">
                    <div className="w-80">
                        <motion.div
                            className="mb-4 flex size-40 flex-col items-center justify-center rounded-full bg-green-700 text-center text-white"
                            initial={{ scale: 0.8, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            transition={{
                                type: "spring",
                                stiffness: 100,
                                damping: 15,
                                delay: 0.3,
                            }}
                        >
                            <div className="text-4xl font-bold">
                                4.8<span className="text-xl">/5</span>
                            </div>
                            <div className="flex justify-center">
                                {renderRating(5)}
                            </div>
                            <div className="text-xs">
                                12,598 Verified Reviews
                            </div>
                        </motion.div>

                        <motion.button
                            className="mx-auto -mt-10 -ml-4 flex items-center justify-center rounded-full border bg-white px-4 py-1 font-medium text-gray-700 hover:text-gray-900"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Write Your Review{" "}
                            <ChevronRight className="ml-1 h-4 w-4" />
                        </motion.button>
                    </div>

                    <div className="w-full md:w-full">
                        <Carousel
                            setApi={setApi}
                            opts={{
                                loop: true,
                                align: "start",
                                slidesToScroll: 1,
                            }}
                            className="w-full px-16"
                        >
                            <CarouselContent className="-ml-4">
                                {testimonials.map((testimonial) => (
                                    <CarouselItem
                                        key={testimonial.id}
                                        className="mb-2 pl-4 md:basis-1/2"
                                    >
                                        <div className="h-full rounded-lg bg-white p-6 shadow-sm">
                                            <div className="mb-4 flex items-start justify-between">
                                                <div>
                                                    <h3 className="text-lg font-bold">
                                                        {testimonial.name}
                                                    </h3>
                                                    <div className="mt-1 flex">
                                                        {renderRating(
                                                            testimonial.rating,
                                                        )}
                                                    </div>
                                                </div>
                                                <span className="text-sm text-gray-500">
                                                    {testimonial.date}
                                                </span>
                                            </div>

                                            <h4 className="mb-2 text-lg font-semibold">
                                                {testimonial.title}
                                            </h4>
                                            <p className="text-gray-600">
                                                {testimonial.content}
                                            </p>
                                        </div>
                                    </CarouselItem>
                                ))}
                            </CarouselContent>

                            <div className="mt-6 flex justify-center space-x-2">
                                {Array.from({
                                    length: Math.ceil(testimonials.length / 2),
                                }).map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => api?.scrollTo(index * 2)}
                                        className={cn(
                                            "h-3 w-3 rounded-full transition-colors",
                                            current === index * 2 ||
                                                current === index * 2 + 1
                                                ? "bg-green-600"
                                                : "bg-gray-300",
                                        )}
                                        aria-label={`Go to testimonial group ${index + 1}`}
                                    />
                                ))}
                            </div>

                            <CarouselPrevious className="left-2" />
                            <CarouselNext className="right-2" />
                        </Carousel>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
