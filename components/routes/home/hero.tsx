// import { Button } from "@/components/ui/button";
// import Image from "next/image";
// import React from "react";

// const Hero = () => {
//     return (
//         <section className="bg-teal-600/40 py-20">
//             <div className="mx-auto xl:max-w-[85rem] px-4 md:px-6 lg:px-4">
//                 <div className="flex flex-col items-center md:flex-row">
//                     <div className="space-y-4 py-6 text-center md:w-1/2 md:py-10 md:text-left">
//                         <h2 className="text-4xl font-light md:text-5xl">
//                             Learn and grow with our books
//                         </h2>
//                         <h1 className="text-5xl font-bold md:text-6xl">
//                             GMAP Publishers
//                         </h1>
//                         <p className="text-lg text-gray-700">
//                             We are a team of experienced educators and authors
//                             who are passionate about helping children learn and
//                             grow.
//                         </p>
//                         <Button className="cursor-pointer rounded-full bg-orange-500/90 px-6 py-2 font-medium text-white uppercase hover:bg-orange-600/90">
//                             Shop now
//                         </Button>
//                     </div>
//                     <div className="relative md:w-1/2">
//                         <Image
//                             src="/images/g1.png"
//                             alt="Books collection"
//                             width={500}
//                             height={400}
//                             className="h-auto w-full"
//                         />
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// };

// export default Hero;

"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
} from "@/components/ui/carousel";
import type { CarouselApi } from "@/components/ui/carousel";

// Animation variants
const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6 },
    },
};

const fadeDown = {
    hidden: { opacity: 0, y: -40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6 },
    },
};

const fadeLeft = {
    hidden: { opacity: 0, x: 40 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6 },
    },
};

// const fadeRight = {
//     hidden: { opacity: 0, x: -40 },
//     visible: {
//         opacity: 1,
//         x: 0,
//         transition: { duration: 0.6 },
//     },
// };

const swipeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { type: "spring", stiffness: 100, damping: 15 },
    },
};

// const swipeDown = {
//     hidden: { opacity: 0, y: -50 },
//     visible: {
//         opacity: 1,
//         y: 0,
//         transition: { type: "spring", stiffness: 100, damping: 15 },
//     },
// };

const swipeLeft = {
    hidden: { opacity: 0, x: 50 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { type: "spring", stiffness: 100, damping: 15 },
    },
};

const swipeRight = {
    hidden: { opacity: 0, x: -50 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { type: "spring", stiffness: 100, damping: 15 },
    },
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
        },
    },
};

export default function HeroCarousel() {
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
        }, 6000);

        return () => clearInterval(interval);
    }, [api]);

    return (
        <Carousel
            setApi={setApi}
            className="relative h-[600px] w-full"
            opts={{
                loop: true,
                align: "start",
            }}
        >
            <CarouselContent className="h-[600px]">
                {/* First Slide - Stacked Books Design */}
                <CarouselItem>
                    <div className="flex h-full w-full flex-col items-center justify-between bg-gradient-to-r from-sky-100 to-amber-100 px-6 py-10 md:flex-row md:px-12">
                        <motion.div
                            className="z-10 flex w-full flex-col space-y-6 px-20 md:w-1/2"
                            variants={staggerContainer}
                            initial="hidden"
                            animate={current === 0 ? "visible" : "hidden"}
                        >
                            <motion.p
                                className="font-medium text-rose-600"
                                variants={fadeDown}
                            >
                                A brand new series.
                            </motion.p>

                            <motion.h1
                                className="text-4xl font-medium tracking-tight md:text-5xl lg:text-6xl"
                                variants={fadeUp}
                            >
                                THE WORLD OF YOUNG ADULT BOOKS
                            </motion.h1>

                            <motion.p
                                className="text-lg text-gray-700"
                                variants={fadeLeft}
                            >
                                Save up to 15% on new releases.
                            </motion.p>

                            <motion.div variants={swipeUp}>
                                <Link
                                    href="/young-adult"
                                    className="inline-flex items-center rounded-full bg-black px-6 py-3 text-white transition-colors hover:bg-gray-800"
                                >
                                    Discover Now
                                    <ChevronRight className="ml-2 h-4 w-4" />
                                </Link>
                            </motion.div>
                        </motion.div>

                        <motion.div
                            className="relative z-30 flex size-30 items-center justify-center"
                            variants={swipeUp}
                        >
                            <Image
                                src="/images/i1.png"
                                alt=""
                                width={1080}
                                height={680}
                                className="animate-spin-slow"
                            />
                            <span className="absolute text-2xl uppercase">
                                15% <br /> OFF
                            </span>
                        </motion.div>

                        <motion.div
                            className="relative mt-10 flex h-[300px] w-full items-center justify-center gap-10 md:mt-0 md:h-[400px] md:w-1/2"
                            variants={staggerContainer}
                            initial="hidden"
                            animate={current === 0 ? "visible" : "hidden"}
                            style={{
                                y: 40,
                            }}
                        >
                            {/* Stacked Books Design */}
                            <motion.div
                                className="relative h-[260px] w-[180px] cursor-pointer"
                                variants={swipeUp}
                                style={{
                                    skewY: 12,
                                    translateY: "-80px",
                                }}
                                whileHover={{
                                    y: -20,
                                    transition: { duration: 0.3 },
                                }}
                            >
                                <Image
                                    src="/images/s1.png"
                                    alt="When She Goes"
                                    fill
                                    className="rounded object-cover shadow-xl"
                                    priority
                                />
                            </motion.div>
                            <motion.div
                                className="relative h-[260px] w-[180px] cursor-pointer"
                                variants={swipeUp}
                                style={{
                                    skewY: 12,
                                    translateY: "-80px",
                                }}
                                whileHover={{
                                    y: -20,
                                    transition: { duration: 0.3 },
                                }}
                            >
                                <Image
                                    src="/images/s2.png"
                                    alt="This Might Hurt A Bit"
                                    fill
                                    className="rounded object-cover shadow-xl"
                                    priority
                                />
                            </motion.div>
                            <motion.div
                                className="relative h-[260px] w-[180px] cursor-pointer"
                                variants={swipeUp}
                                style={{
                                    skewY: 12,
                                    translateY: "0px",
                                }}
                                whileHover={{
                                    y: -20,
                                    transition: { duration: 0.3 },
                                }}
                            >
                                <Image
                                    src="/images/s4.png"
                                    alt="Breathe Like Water"
                                    fill
                                    className="rounded object-cover shadow-xl"
                                    priority
                                />
                            </motion.div>
                        </motion.div>
                    </div>
                </CarouselItem>

                {/* Second Slide - Floating Books Design */}
                <CarouselItem>
                    <div className="flex h-full w-full flex-col items-center justify-between bg-gradient-to-r from-emerald-100 to-sky-100 px-6 py-10 md:flex-row md:px-12">
                        <motion.div
                            className="z-10 flex w-full flex-col space-y-6 px-20 md:w-1/2"
                            variants={staggerContainer}
                            initial="hidden"
                            animate={current === 1 ? "visible" : "hidden"}
                        >
                            <motion.p
                                className="font-medium text-rose-600"
                                variants={fadeDown}
                            >
                                Fiction addiction.
                            </motion.p>

                            <motion.h1
                                className="text-4xl font-medium tracking-tight md:text-5xl lg:text-6xl"
                                variants={fadeUp}
                            >
                                YOUR ULTIMATE PAGE-TO-SCREEN READING LIST
                            </motion.h1>

                            <motion.p
                                className="text-lg text-gray-700"
                                variants={fadeLeft}
                            >
                                Save over $24 with the Booker prize shortlist
                                collection
                            </motion.p>

                            <motion.div variants={swipeUp}>
                                <Link
                                    href="/page-to-screen"
                                    className="inline-flex items-center rounded-full bg-black px-6 py-3 text-white transition-colors hover:bg-gray-800"
                                >
                                    Discover Now
                                    <ChevronRight className="ml-2 h-4 w-4" />
                                </Link>
                            </motion.div>
                        </motion.div>

                        <motion.div
                            className="relative mt-10 flex h-[300px] w-full items-center justify-center gap-10 md:mt-0 md:h-[400px] md:w-1/2"
                            variants={staggerContainer}
                            initial="hidden"
                            animate={current === 1 ? "visible" : "hidden"}
                        >
                            {/* Floating Books Design */}
                            <motion.div
                                className="h-[260px] w-[180px]"
                                variants={swipeUp}
                                animate={{
                                    y: [0, -27, 0],
                                    rotate: [0, 5, 0],
                                    scale: [1, 1.05, 1],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                whileHover={{
                                    scale: 1.1,
                                    rotate: 10,
                                    transition: { duration: 0.3 },
                                }}
                            >
                                <Image
                                    src="/images/s1.png"
                                    alt="Some Girls Do"
                                    fill
                                    className="rounded object-cover shadow-xl"
                                    priority
                                />
                            </motion.div>
                            <motion.div
                                className="h-[260px] w-[180px]"
                                variants={swipeUp}
                                animate={{
                                    y: [0, -25, 0],
                                    rotate: [0, -5, 0],
                                    scale: [1, 1.05, 1],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    delay: 0.5,
                                    ease: "easeInOut",
                                }}
                                whileHover={{
                                    scale: 1.1,
                                    rotate: -10,
                                    transition: { duration: 0.3 },
                                }}
                            >
                                <Image
                                    src="/images/s2.png"
                                    alt="The Ninth Life"
                                    fill
                                    className="rounded object-cover shadow-xl"
                                    priority
                                />
                            </motion.div>
                            <motion.div
                                className="h-[260px] w-[180px]"
                                variants={swipeUp}
                                animate={{
                                    y: [0, -30, 0],
                                    rotate: [0, 5, 0],
                                    scale: [1, 1.05, 1],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    delay: 1,
                                    ease: "easeInOut",
                                }}
                                whileHover={{
                                    scale: 1.1,
                                    rotate: 10,
                                    transition: { duration: 0.3 },
                                }}
                            >
                                <Image
                                    src="/images/s5.png"
                                    alt="The Bridge"
                                    fill
                                    className="rounded object-cover shadow-xl"
                                    priority
                                />
                            </motion.div>
                        </motion.div>
                    </div>
                </CarouselItem>

                {/* Third Slide - Rotating Books Design */}
                <CarouselItem>
                    <div className="flex h-full w-full flex-col items-center justify-between bg-gradient-to-r from-purple-100 to-pink-100 px-6 py-10 md:flex-row md:px-12">
                        <motion.div
                            className="z-10 flex w-full flex-col space-y-6 px-20 md:w-1/2"
                            variants={staggerContainer}
                            initial="hidden"
                            animate={current === 2 ? "visible" : "hidden"}
                        >
                            <motion.p
                                className="font-medium text-rose-600"
                                variants={fadeDown}
                            >
                                Reader favorites.
                            </motion.p>

                            <motion.h1
                                className="text-4xl font-medium tracking-tight md:text-5xl lg:text-6xl"
                                variants={fadeUp}
                            >
                                BESTSELLING FICTION
                            </motion.h1>

                            <motion.p
                                className="text-lg text-gray-700"
                                variants={fadeLeft}
                            >
                                Explore our collection of award-winning novels
                            </motion.p>

                            <motion.div variants={swipeUp}>
                                <Link
                                    href="/bestsellers"
                                    className="inline-flex items-center rounded-full bg-black px-6 py-3 text-white transition-colors hover:bg-gray-800"
                                >
                                    Browse Collection
                                    <ChevronRight className="ml-2 h-4 w-4" />
                                </Link>
                            </motion.div>
                        </motion.div>

                        <motion.div
                            className="relative mt-10 flex h-[300px] w-full items-center justify-center gap-10 md:mt-0 md:h-[400px] md:w-1/2"
                            variants={staggerContainer}
                            initial="hidden"
                            animate={current === 2 ? "visible" : "hidden"}
                        >
                            {/* Rotating Books Design */}
                            <motion.div
                                className="h-[260px] w-[180px]"
                                variants={swipeRight}
                                animate={{
                                    rotate: [0, 5, 0, -5, 0],
                                    y: [0, -15, 0],
                                    scale: [1, 1.05, 1],
                                }}
                                transition={{
                                    duration: 5,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                whileHover={{
                                    scale: 1.15,
                                    rotate: 15,
                                    transition: { duration: 0.3 },
                                }}
                            >
                                <Image
                                    src="/images/s5.png"
                                    alt="The Silent Patient"
                                    fill
                                    className="rounded object-cover shadow-xl"
                                    priority
                                />
                            </motion.div>
                            <motion.div
                                className="h-[260px] w-[180px]"
                                variants={swipeUp}
                                animate={{
                                    rotate: [0, -5, 0, 5, 0],
                                    y: [0, -20, 0],
                                    scale: [1, 1.05, 1],
                                }}
                                transition={{
                                    duration: 5,
                                    repeat: Infinity,
                                    delay: 0.5,
                                    ease: "easeInOut",
                                }}
                                whileHover={{
                                    scale: 1.15,
                                    rotate: -15,
                                    transition: { duration: 0.3 },
                                }}
                            >
                                <Image
                                    src="/images/s4.png"
                                    alt="Where the Crawdads Sing"
                                    fill
                                    className="rounded object-cover shadow-xl"
                                    priority
                                />
                            </motion.div>
                            <motion.div
                                className="h-[260px] w-[180px]"
                                variants={swipeLeft}
                                animate={{
                                    rotate: [0, 5, 0, -5, 0],
                                    y: [0, -25, 0],
                                    scale: [1, 1.05, 1],
                                }}
                                transition={{
                                    duration: 5,
                                    repeat: Infinity,
                                    delay: 1,
                                    ease: "easeInOut",
                                }}
                                whileHover={{
                                    scale: 1.15,
                                    rotate: 15,
                                    transition: { duration: 0.3 },
                                }}
                            >
                                <Image
                                    src="/images/s2.png"
                                    alt="The Midnight Library"
                                    fill
                                    className="rounded object-cover shadow-xl"
                                    priority
                                />
                            </motion.div>
                        </motion.div>
                    </div>
                </CarouselItem>
            </CarouselContent>

            {/* Custom indicators */}
            <div className="absolute right-0 bottom-6 left-0 z-20 flex justify-center space-x-2">
                {Array.from({ length: 3 }).map((_, index) => (
                    <Button
                        key={index}
                        variant="ghost"
                        size="icon"
                        className={cn(
                            "h-3 w-3 rounded-full p-0",
                            current === index ? "bg-green-600" : "bg-white",
                        )}
                        onClick={() => api?.scrollTo(index)}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </Carousel>
    );
}
