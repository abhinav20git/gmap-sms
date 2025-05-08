"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type SubCategory = {
    name: string;
    slug: string;
};

type Category = {
    name: string;
    slug: string;
    color: string;
    image: string;
    subCategories: SubCategory[];
};

const categories: Category[] = [
    {
        name: "Fiction & Fantasy",
        slug: "fiction-fantasy",
        color: "bg-amber-400",
        image: "/images/s1.png",
        subCategories: [
            { name: "Contemporary", slug: "contemporary" },
            { name: "Cultural", slug: "cultural" },
            { name: "Foreign Language", slug: "foreign-language" },
            { name: "Historical", slug: "historical" },
        ],
    },
    {
        name: "Romance",
        slug: "romance",
        color: "bg-pink-400",
        image: "/images/s2.png",
        subCategories: [
            { name: "Action & Adventure", slug: "action-adventure" },
            { name: "Animals", slug: "animals" },
            { name: "Arts & Literature", slug: "arts-literature" },
            { name: "Classics", slug: "classics" },
            { name: "European", slug: "european" },
        ],
    },
    {
        name: "Biographies",
        slug: "biographies",
        color: "bg-yellow-400",
        image: "/images/s5.png",
        subCategories: [
            { name: "Contemporary", slug: "contemporary" },
            { name: "Cultural", slug: "cultural" },
            { name: "Foreign Language", slug: "foreign-language" },
            { name: "Historical", slug: "historical" },
        ],
    },
    {
        name: "History",
        slug: "history",
        color: "bg-teal-400",
        image: "/images/s4.png",
        subCategories: [
            { name: "Action & Adventure", slug: "action-adventure" },
            { name: "Animals", slug: "animals" },
            { name: "Arts & Literature", slug: "arts-literature" },
            { name: "Classics", slug: "classics" },
            { name: "European", slug: "european" },
        ],
    },
];

export default function CategorySection() {
    const [activeCategory, setActiveCategory] = useState<string | null>(null);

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

    return (
        <section className="bg-gray-50 px-4 py-16 md:px-6 lg:px-8">
            <motion.div
                className="mx-auto max-w-full px-10"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={containerVariants}
            >
                <motion.h2
                    className="mb-12 text-4xl font-bold text-gray-900"
                    variants={titleVariants}
                >
                    Shop by category
                </motion.h2>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 mt-20">
                    {categories.map((category) => (
                        <motion.div
                            key={category.slug}
                            className="relative rounded-lg border border-gray-200 bg-white"
                            variants={itemVariants}
                            onHoverStart={() =>
                                setActiveCategory(category.slug)
                            }
                            onHoverEnd={() => setActiveCategory(null)}
                        >
                            <div className="relative h-full">
                                <div className="relative">
                                    <motion.div
                                        className="absolute -top-5 -left-2 z-20"
                                        animate={{
                                            y:
                                                activeCategory === category.slug
                                                    ? -20
                                                    : 0,
                                            transition: { duration: 0.3 },
                                        }}
                                    >
                                        <div className="relative h-40 w-32 shadow-lg">
                                            <Image
                                                src={
                                                    category.image ||
                                                    "/placeholder.svg"
                                                }
                                                alt={category.name}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                    </motion.div>

                                    <div
                                        className={cn(
                                            "flex h-10 items-center pr-4 pl-32",
                                            category.color,
                                        )}
                                    >
                                        <h3 className="text-lg font-bold pl-6 text-white">
                                            {category.name}
                                        </h3>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 p-4 pt-6">
                                    <div>

                                    </div>
                                    <ul className="space-y-2">
                                        {category.subCategories.map(
                                            (subCategory) => (
                                                <motion.li
                                                    key={`${category.slug}-${subCategory.slug}`}
                                                    whileHover={{ x: 5 }}
                                                    transition={{
                                                        type: "spring",
                                                        stiffness: 300,
                                                        damping: 20,
                                                    }}
                                                >
                                                    <Link
                                                        href={`/category/${category.slug}/${subCategory.slug}`}
                                                        className="text-gray-600 transition-colors hover:text-red-600"
                                                    >
                                                        {subCategory.name}
                                                    </Link>
                                                </motion.li>
                                            ),
                                        )}
                                    </ul>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
