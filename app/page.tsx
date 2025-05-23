"use client";
import Link from "next/link";
import Image from "next/image";
import {
    AlignCenterHorizontal,
    Aperture,
    Book,
    BookOpen,
    ChevronRight,
    GraduationCap,
    Mail,
    MapPin,
    Phone,
    Sparkle,
    Sticker,
    Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import BookShowcase from "@/components/book-showcase";
import TestimonialSlider from "@/components/testimonial-slider";
import NewsletterSignup from "@/components/newsletter-signup";
import GradeSelector from "@/components/grade-selector";
import FlipBook from "@/components/flip-book";
import Header from "@/components/header";
import { useEffect, useRef, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
interface Book {
    id: number;
    title: string;
    grade: string;
    description: string;
    coverImage: string;
    price: string;
    category: string;
}
// const cards = [
//   {
//     title: 'Comprehensive Curriculum',
//     description: 'Our books cover the entire curriculum from Kindergarten to Grade 12, aligned with national education standards.',
//     icon: BookOpen,
//     color: '#EB5757',
//   },
//   {
//     title: 'Expert Authors',
//     description: 'Our books are written by experienced educators and subject matter experts to ensure accuracy and relevance.',
//     icon: GraduationCap,
//     color: '#F2C94C',
//   },
//   {
//     title: 'Student-Centered Approach',
//     description: 'We design our books with students in mind, making learning engaging, accessible, and effective.',
//     icon: Users,
//     color: '#2D3748',
//   },
// ];
const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.2 } },
};
const books = [
  { id: 1, title: "Smart Art & Craft", coverImage: "https://res.cloudinary.com/dxmuxo5dk/image/upload/v1747395447/Nursery_Cover_Page_page-0001_jasmnn.jpg" },
  { id: 2, title: "Genzee-computer", coverImage: "https://res.cloudinary.com/dxmuxo5dk/image/upload/v1747994799/computer_nsljmt.jpg" },
  { id: 3, title: "Kasturi-Marathi", coverImage: "https://res.cloudinary.com/dxmuxo5dk/image/upload/v1747994999/kasturi_ymfp9w.png" },
  { id: 4, title: "Ananda Kids", coverImage: "https://res.cloudinary.com/dxmuxo5dk/image/upload/v1747994953/kids_m6ys31.png" },
  { id: 5, title: "Ananda-Integrated", coverImage: "https://res.cloudinary.com/dxmuxo5dk/image/upload/v1747994266/integrated_an2j9r.png" },
  { id: 6, title: "Jigyasa", coverImage: "https://res.cloudinary.com/dxmuxo5dk/image/upload/v1747994889/jigyasa_yinpia.png" },
];

export default function Home() {
    // const [books, setBooks] = useState<Book[]>([]);
    const [selectedBook, setSelectedBook] = useState<number | null>(null);
    const aboutControls = useAnimation();
    const aboutRawRef = useRef<HTMLDivElement | null>(null);
    const collectionRef = useRef<HTMLDivElement | null>(null);

    const { ref: aboutInViewRef, inView: aboutInView } = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });

    const setAboutRefs = (node: HTMLDivElement) => {
        aboutRawRef.current = node;
        aboutInViewRef(node);
    };

    const { ref: featuredRef, inView: featuredInView } = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });
    const featuredControls = useAnimation();



    // useEffect(() => {
    //     const fetchBooks = async () => {
    //         try {
    //             const res = await fetch(`/api/books?featured=true&limit=4`);
    //             console.log("Response status:", res.status);
    //             const data = await res.json();
    //             console.log("Data received:", data);
    //             const firstSixBooks = data.slice(2, 6);
    //             setBooks(firstSixBooks);
    //             // setBooks(data);
    //         } catch (error) {
    //             console.error("Failed to fetch books", error);
    //         }
    //     };

    //     fetchBooks();
    // }, []);
    // Trigger animation when sections are in view
    useEffect(() => {
        if (aboutInView) {
            aboutControls.start("visible");
        }
    }, [aboutInView, aboutControls]);

    useEffect(() => {
        if (featuredInView) {
            featuredControls.start("visible");
        }
    }, [featuredInView, featuredControls]);

    return (
        <div className="relative overflow-hidden bg-white">
            <Header />
            {/* Decorative elements that connect throughout the page */}
            <div className="absolute top-0 left-0 z-0 h-full w-1/3 -skew-x-12 bg-[#FFFAF0]" />
            <div className="absolute top-[30%] right-0 z-0 h-[70%] w-1/4 -skew-x-12 bg-[#FFF5E1]" />
            <div className="absolute top-[60%] left-0 z-0 h-[40%] w-1/5 -skew-x-12 bg-[#FFEDD5]" />

            {/* Hero Section */}
            <section className="relative z-20 flex flex-col items-center justify-center overflow-hidden px-4 py-16 sm:px-6 lg:min-h-screen lg:px-8">
                <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#1A202C] to-[#2D3748] opacity-10"></div>
                <div className="container mx-auto">
                    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
                        {/* Left Content */}
                        <div className="pt-12 sm:pt-0">
                            <div className="flex flex-col items-center space-y-6 text-center lg:items-start lg:text-left">
                                <div className="inline-block transform rounded-full bg-[#F2C94C] px-3 py-1 text-sm font-medium text-white shadow-lg transition-transform duration-300 hover:scale-105">
                                    Educational Excellence
                                </div>
                                <h1 className="text-3xl leading-snug font-bold sm:text-4xl md:text-5xl lg:text-6xl">
                                    <span className="text-[#2D3748]">
                                        Shaping
                                    </span>{" "}
                                    <span className="text-[#EB5757]">
                                        Minds
                                    </span>{" "}
                                    <span className="text-[#F2C94C]">
                                        Through
                                    </span>{" "}
                                    <span className="text-[#2D3748]">
                                        Books
                                    </span>
                                </h1>
                                <p className="max-w-md text-base text-gray-600 sm:max-w-lg sm:text-lg">
                                    GMAP Publication offers a comprehensive
                                    collection of educational books for students
                                    from Kindergarten to 12th grade.
                                </p>
                                <div className="flex flex-col items-center gap-4 sm:flex-row lg:items-start">
                                    <Button
                                        onClick={() => {
                                            collectionRef.current?.scrollIntoView(
                                                { behavior: "smooth" },
                                            );
                                        }}
                                        className="-skew-x-12 bg-[#EB5757] text-white shadow-md hover:bg-[#D64545]"
                                    >
                                        Explore Collection
                                    </Button>
                                    <Button
                                        variant="outline"
                                        className="-skew-x-12 border-[#F2C94C] text-[#F2C94C] shadow-md hover:bg-[#F2C94C] hover:text-white"
                                        onClick={() => {
                                            aboutRawRef.current?.scrollIntoView(
                                                { behavior: "smooth" },
                                            );
                                        }}
                                    >
                                        About Us
                                    </Button>
                                </div>
                            </div>
                        </div>

                        {/* Right Content - FlipBook */}
                        <div className="relative hidden sm:block">
                            <FlipBook />
                        </div>
                    </div>
                </div>

                {/* Chevron */}
                <div className="absolute right-0 bottom-5 left-0 flex justify-center">
                    <a href="#about" className="animate-bounce">
                        <ChevronRight className="h-8 w-8 rotate-90 transform text-[#F2C94C]" />
                    </a>
                </div>
            </section>

            {/* About Section */}
            <section
                id="about"
                className="relative z-20 py-24"
                ref={setAboutRefs}
            >
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        className="mx-auto mb-16 max-w-3xl text-center"
                        variants={fadeInUp}
                        initial="hidden"
                        animate={aboutControls}
                    >
                        <h2 className="mb-6 text-4xl font-bold">
                            <span className="text-[#EB5757]">About</span> GMAP
                            Publication
                        </h2>
                        <div className="mx-auto mb-6 h-1 w-24 bg-[#F2C94C]"></div>
                        <p className="text-lg text-gray-600">
                            For over two decades, GMAP Publication has been at
                            the forefront of educational publishing, creating
                            high-quality learning materials that inspire
                            students and support teachers.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                        {[
                            {
                                title: "Divergent Thinking",
                                description:
                                    "Divergent Thinking is the process of generating multiple, unique solutions for a problem. Different valuable ideas are explored before coming up with the one that best solves the problem.",
                                color: "#EB5757",
                                icon: Sparkle,
                            },
                            {
                                title: "Experiential Learning",
                                description:
                                    "Experiential learning is the process of learning through experience and is more specifically defined as “learning through reflection on doing.”",
                                color: "#F2C94C",
                                icon: Book,
                            },
                            {
                                title: "Social and Emotional Learning",
                                description:
                                    "Social and Emotional Learning is the process through which we acquire and apply the knowledge, skills, and attitudes to understand emotions, achieve goals, feel and show empathy for others, establish and maintain positive relationships, and make responsible decisions.",
                                color: "#2D9CDB",
                                icon: Sticker,
                            },
                            {
                                title: "Metacognitive Awareness",
                                description:
                                    "To solve and evaluate tasks cognitively means it is essential to think about one’s own thinking — a process known as metacognition. Developing this awareness helps learners take charge of their own learning.",
                                color: "#27AE60",
                                icon: Aperture,
                            },
                            {
                                title: "Piagetian Alignment",
                                description:
                                    "Piagetian Alignment is aligning of the curriculum in the development stages of the child.",
                                color: "#F2994A",
                                icon: AlignCenterHorizontal,
                            },
                            {
                                title: "Cooperative Learning",
                                description:
                                    "Cooperative learning is the instruction use of small groups so students work together to maximize their own and each other’s learning.",
                                color: "#9B51E0",
                                icon: Users,
                            },
                        ].map((card, index) => (
                            <motion.div
                                key={index}
                                className={`rounded-lg border-t-4 bg-white p-8 shadow-lg transition-transform duration-300 hover:-translate-y-2`}
                                style={{ borderTopColor: card.color }}
                                variants={fadeInUp}
                                initial="hidden"
                                animate={aboutControls}
                                transition={{ delay: 0.1 * index }}
                            >
                                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF5E1]">
                                    <card.icon
                                        className="h-8 w-8"
                                        style={{ color: card.color }}
                                    />
                                </div>
                                <h3 className="mb-4 text-xl font-bold">
                                    {card.title}
                                </h3>
                                <p className="text-gray-600">
                                    {card.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Books Section */}

            <section className="relative z-20 bg-gradient-to-b from-white to-gray-100 py-24">
                <div
                    className="container mx-auto px-4 sm:px-6 lg:px-8"
                    ref={featuredRef}
                >
                    {/* Animated Heading and Description */}
                    <motion.div
                        className="mx-auto mb-16 max-w-3xl text-center"
                        variants={fadeInUp}
                        initial="hidden"
                        animate={featuredControls}
                    >
                        <h2 className="mb-6 text-4xl font-bold">
                            <span className="text-[#EB5757]">Featured</span>{" "}
                            Series
                        </h2>
                        <div className="mx-auto mb-6 h-1 w-24 bg-[#F2C94C]"></div>
                        <p className="text-lg text-gray-600">
                            Our most popular and highly recommended educational
                            resources.
                        </p>
                    </motion.div>

                    {/* Animated Book Cards */}
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                        {books.map((book, index) => (
                            <motion.div
                                key={book.id}
                                className="group"
                                variants={fadeInUp}
                                initial="hidden"
                                animate="visible"
                            >
                                <div
                                    onClick={() => setSelectedBook(book.id)}
                                    className="relative mb-4 h-55 overflow-hidden rounded-lg shadow-xl transition-shadow duration-300 group-hover:shadow-2xl"
                                >
                                    <Image
                                        src={
                                            book.coverImage ||
                                            "/placeholder.svg"
                                        }
                                        alt={book.title}
                                        fill
                                        className="flex h-full items-center justify-center bg-white object-contain"
                                    />
                                    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 to-transparent p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                        <h4 className="text-xl font-bold text-white">
                                            {book.title}
                                        </h4>
                                        {/* <p className="mt-2 text-sm text-white/80">
                                            Grade {book.grade}
                                        </p> */}
                                        <Button className="mt-4 bg-[#F2C94C] text-white shadow-md hover:bg-[#E6B93C]">
                                            <BookOpen className="mr-2 h-4 w-4" />
                                            View Details
                                        </Button>
                                    </div>
                                </div>
                                <h3 className="mb-1 text-lg font-bold">
                                    {book.title}
                                </h3>
                                <p className="text-sm text-gray-600">
                                    Comprehensive {book.title} textbook with
                                    interactive exercises
                                </p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Modal for Book Details */}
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
                                                        (b) =>
                                                            b.id ===
                                                            selectedBook,
                                                    )?.coverImage || ""
                                                }
                                                alt={
                                                    books.find(
                                                        (b) =>
                                                            b.id ===
                                                            selectedBook,
                                                    )?.title || ""
                                                }
                                                fill
                                                className="flex items-center justify-center bg-white"
                                            />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-2xl font-bold">
                                                {
                                                    books.find(
                                                        (b) =>
                                                            b.id ===
                                                            selectedBook,
                                                    )?.title
                                                }
                                            </h3>
                                            {/* <p className="mt-1 font-medium text-[#EB5757]">
                                                Grade{" "}
                                                {
                                                    books.find(
                                                        (b) =>
                                                            b.id ===
                                                            selectedBook,
                                                    )?.grade
                                                }
                                            </p> */}
                                            <div className="mt-4 space-y-4">
                                                {/* <p className="text-gray-600">
                                                    {
                                                        books.find(
                                                            (b) =>
                                                                b.id ===
                                                                selectedBook,
                                                        )?.description
                                                    }
                                                </p> */}
                                                <div className="border-t pt-4">
                                                    <h4 className="mb-2 font-bold">
                                                        Key Features:
                                                    </h4>
                                                    <ul className="list-inside list-disc space-y-1 text-gray-600">
                                                        <li>
                                                            Comprehensive
                                                            curriculum coverage
                                                        </li>
                                                        <li>
                                                            Interactive
                                                            exercises and
                                                            activities
                                                        </li>
                                                        <li>
                                                            Colorful
                                                            illustrations and
                                                            diagrams
                                                        </li>
                                                        <li>
                                                            Practice questions
                                                            and assessments
                                                        </li>
                                                        <li>
                                                            Teacher resources
                                                            and guides
                                                        </li>
                                                    </ul>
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
            </section>

            <section ref={collectionRef}>
                <motion.section
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true, amount: 0.3 }}
                    className="relative z-20 bg-[#1A202C] py-24"
                >
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ staggerChildren: 0.2 }}
                        className="container mx-auto px-4 sm:px-6 lg:px-16"
                    >
                        <motion.div
                            variants={{
                                hidden: { opacity: 0, y: 40 },
                                visible: { opacity: 1, y: 0 },
                            }}
                            transition={{ duration: 0.6 }}
                            className="mx-auto mb-16 max-w-3xl text-center"
                        >
                            <h2 className="mb-6 text-4xl font-bold text-white">
                                Our <span className="text-[#F2C94C]">Book</span>{" "}
                                Collection
                            </h2>
                            <div className="mx-auto mb-6 h-1 w-24 bg-[#EB5757]"></div>
                            <p className="text-lg text-gray-300">
                                Explore our extensive collection of educational
                                books designed to make learning enjoyable and
                                effective.
                            </p>
                        </motion.div>

                        <motion.div
                            variants={{
                                hidden: { opacity: 0, y: 30 },
                                visible: { opacity: 1, y: 0 },
                            }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                        >
                            <GradeSelector />
                        </motion.div>
                    </motion.div>
                </motion.section>
            </section>

            <section className="relative z-20 bg-[#3D2C29] py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto mb-16 max-w-3xl text-center">
                        <h2 className="mb-6 text-4xl font-bold text-white">
                            What <span className="text-[#F2C94C]">People</span>{" "}
                            Say
                        </h2>
                        <div className="mx-auto mb-6 h-1 w-24 bg-[#EB5757]"></div>
                        <p className="text-lg text-gray-300">
                            Hear from teachers, students, and parents who have
                            experienced the quality of GMAP Publication books.
                        </p>
                    </div>

                    <TestimonialSlider />
                </div>
            </section>

            <section className="relative z-20 py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-6xl overflow-hidden rounded-xl bg-[#2D3748] shadow-xl">
                        <div className="grid grid-cols-1 lg:grid-cols-2">
                            <div className="flex items-center p-12">
                                <div>
                                    <h2 className="mb-4 text-3xl font-bold text-white">
                                        Stay Updated
                                    </h2>
                                    <p className="mb-6 text-gray-300">
                                        Subscribe to our newsletter to receive
                                        updates on new books, educational
                                        resources, and special offers.
                                    </p>
                                    <NewsletterSignup />
                                </div>
                            </div>
                            <div className="relative h-full min-h-[300px] lg:min-h-0">
                                <Image
                                    src="/images/newsletter.png"
                                    alt="Students reading GMAP books"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="relative z-20 bg-gradient-to-br from-[#1A202C] to-[#2D3748] py-24">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        className="mx-auto mb-16 max-w-3xl text-center"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="mb-6 text-4xl font-bold text-white">
                            Get In <span className="text-[#EB5757]">Touch</span>
                        </h2>
                        <div className="mx-auto mb-6 h-1 w-24 bg-[#F2C94C]"></div>
                        <p className="text-lg text-gray-300">
                            Have questions about our books or want to place an
                            order? Contact us today.
                        </p>
                    </motion.div>

                    <motion.div
                        className="flex justify-center px-4 py-12"
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                            {/* Card 1 */}
                            <motion.div
                                className="rounded-xl border border-white/20 bg-white/10 p-6 text-center shadow-xl backdrop-blur-sm transition hover:scale-[1.02] hover:shadow-2xl sm:p-8"
                                whileHover={{ scale: 1.05 }}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                                viewport={{ once: true }}
                            >
                                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF5E1] shadow-md">
                                    <MapPin className="h-8 w-8 text-[#EB5757]" />
                                </div>
                                <h3 className="mb-2 text-lg font-semibold text-white sm:text-xl">
                                    Our Location
                                </h3>
                                <p className="text-sm text-gray-300 sm:text-base">
                                    734, Kasba Peth, Pune Maharashtra, 411011
                                </p>
                            </motion.div>

                            {/* Card 2 */}
                            <motion.div
                                className="rounded-xl border border-white/20 bg-white/10 p-6 text-center shadow-xl backdrop-blur-sm transition hover:scale-[1.02] hover:shadow-2xl sm:p-8"
                                whileHover={{ scale: 1.05 }}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1, duration: 0.5 }}
                                viewport={{ once: true }}
                            >
                                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF5E1] shadow-md">
                                    <Mail className="h-8 w-8 text-[#2D3748]" />
                                </div>
                                <h3 className="mb-2 text-lg font-semibold text-white sm:text-xl">
                                    Email Us
                                </h3>
                                <p className="text-sm text-gray-300 sm:text-base">
                                    gmappublication@gmail.com
                                </p>
                            </motion.div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="mx-auto mt-16 max-w-3xl rounded-lg bg-white p-8 shadow-xl"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        viewport={{ once: true }}
                    >
                        <form>
                            <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="mb-1 block text-sm font-medium text-gray-700"
                                    >
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-[#F2C94C] focus:ring-[#F2C94C]"
                                        placeholder="Your name"
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mb-1 block text-sm font-medium text-gray-700"
                                    >
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-[#F2C94C] focus:ring-[#F2C94C]"
                                        placeholder="Your email"
                                    />
                                </div>
                            </div>
                            <div className="mb-6">
                                <label
                                    htmlFor="subject"
                                    className="mb-1 block text-sm font-medium text-gray-700"
                                >
                                    Subject
                                </label>
                                <input
                                    type="text"
                                    id="subject"
                                    className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-[#F2C94C] focus:ring-[#F2C94C]"
                                    placeholder="Subject"
                                />
                            </div>
                            <div className="mb-6">
                                <label
                                    htmlFor="message"
                                    className="mb-1 block text-sm font-medium text-gray-700"
                                >
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    rows={4}
                                    className="w-full rounded-md border border-gray-300 px-4 py-2 focus:border-[#F2C94C] focus:ring-[#F2C94C]"
                                    placeholder="Your message"
                                ></textarea>
                            </div>
                            <div>
                                <Button className="w-full bg-[#EB5757] text-white shadow-md hover:bg-[#D64545]">
                                    Send Message
                                </Button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </section>

            {/* Footer */}
            <footer className="relative z-20 bg-[#2D3748] py-12 text-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                        <div>
                            <div className="mb-6 flex items-center">
                                {/* <BookOpen className="mr-2 h-8 w-8 text-[#F2C94C]" />
                                <span className="text-2xl font-bold">GMAP</span> */}
                                <Image
                                    src="/images/gmap-logo.png"
                                    alt="MAP Publications"
                                    width={1000}
                                    height={400}
                                    priority
                                    className="h-20 w-1/2 object-contain"
                                />
                            </div>
                            <p className="mb-6 text-gray-300">
                                Providing quality educational resources for
                                students from Kindergarten to Grade 12.
                            </p>
                            <div className="flex space-x-4">
                                <a
                                    href="#"
                                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors duration-300 hover:bg-[#F2C94C]"
                                >
                                    <span className="sr-only">Facebook</span>
                                    <svg
                                        className="h-5 w-5"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                        aria-hidden="true"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </a>
                                <a
                                    href="#"
                                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors duration-300 hover:bg-[#F2C94C]"
                                >
                                    <span className="sr-only">Instagram</span>
                                    <svg
                                        className="h-5 w-5"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                        aria-hidden="true"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </a>
                                <a
                                    href="#"
                                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors duration-300 hover:bg-[#F2C94C]"
                                >
                                    <span className="sr-only">Twitter</span>
                                    <svg
                                        className="h-5 w-5"
                                        fill="currentColor"
                                        viewBox="0 0 24 24"
                                        aria-hidden="true"
                                    >
                                        <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                                    </svg>
                                </a>
                            </div>
                        </div>

                        <div>
                            <h3 className="mb-6 text-lg font-bold">
                                Quick Links
                            </h3>
                            <ul className="space-y-3">
                                <li>
                                    <Link
                                        href="#"
                                        className="text-gray-300 transition-colors duration-300 hover:text-[#F2C94C]"
                                    >
                                        Home
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="#"
                                        className="text-gray-300 transition-colors duration-300 hover:text-[#F2C94C]"
                                    >
                                        About Us
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="#"
                                        className="text-gray-300 transition-colors duration-300 hover:text-[#F2C94C]"
                                    >
                                        Books
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/contact"
                                        className="text-gray-300 transition-colors duration-300 hover:text-[#F2C94C]"
                                    >
                                        Contact
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="mb-6 text-lg font-bold">
                                Book Categories
                            </h3>
                            <ul className="space-y-3">
                                <li>
                                    <Link
                                        href="/art-craft"
                                        className="text-gray-300 transition-colors duration-300 hover:text-[#F2C94C]"
                                    >
                                        Art Smart Art & Craft
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="computer"
                                        className="text-gray-300 transition-colors duration-300 hover:text-[#F2C94C]"
                                    >
                                        Genzee Computer
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="marathi"
                                        className="text-gray-300 transition-colors duration-300 hover:text-[#F2C94C]"
                                    >
                                        Kasturi Marathi
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/kids"
                                        className="text-gray-300 transition-colors duration-300 hover:text-[#F2C94C]"
                                    >
                                        Ananda Kids
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/inegrated"
                                        className="text-gray-300 transition-colors duration-300 hover:text-[#F2C94C]"
                                    >
                                        Ananda Integrated
                                    </Link>
                                </li>

                                <li>
                                    <Link
                                        href="/jigyasa"
                                        className="text-gray-300 transition-colors duration-300 hover:text-[#F2C94C]"
                                    >
                                        Jigyasa
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="mb-6 text-lg font-bold">
                                Contact Info
                            </h3>
                            <ul className="space-y-4">
                                <li className="flex items-start">
                                    <MapPin className="mt-1 mr-3 h-5 w-5 flex-shrink-0 text-[#F2C94C]" />
                                    <span className="text-gray-300">
                                        734, Kasba Peth, Pune Maharashtra,
                                        411011
                                    </span>
                                </li>

                                <li className="flex items-center">
                                    <Mail className="mr-3 h-5 w-5 flex-shrink-0 text-[#F2C94C]" />
                                    <span className="text-gray-300">
                                        gmappublication@gmail.com
                                    </span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="mt-12 flex flex-col items-center justify-between border-t border-white/10 pt-8 md:flex-row">
                        <p className="text-sm text-gray-300">
                            &copy; {new Date().getFullYear()} GMAP Publication.
                            All rights reserved.
                        </p>
                        <div className="mt-4 md:mt-0">
                            <ul className="flex space-x-6">
                                <li>
                                    <Link
                                        href="/privacy"
                                        className="text-sm text-gray-300 transition-colors duration-300 hover:text-[#F2C94C]"
                                    >
                                        Privacy Policy
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/refund"
                                        className="text-sm text-gray-300 transition-colors duration-300 hover:text-[#F2C94C]"
                                    >
                                        Return & Refund Policy
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/conditions"
                                        className="text-sm text-gray-300 transition-colors duration-300 hover:text-[#F2C94C]"
                                    >
                                        Terms and condition
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
