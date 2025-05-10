// import Image from "next/image";
// import Link from "next/link";
// import { Facebook, Twitter, Instagram, Youtube, Linkedin } from "lucide-react";

// export function SiteFooter() {
//     return (
//         <footer className="bg-black py-20 text-white">
//             <div className="mx-auto max-w-[85rem] px-4 md:px-6 lg:px-8">
//                 <Link href="/" className="flex items-center">
//                     <Image
//                         src="/images/gmap-logo.png"
//                         alt="Koparion"
//                         width={1000}
//                         height={1000}
//                         className="h-16 w-auto"
//                     />
//                 </Link>
//                 <div className="mt-5 mb-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
//                     <div>
//                         <h3 className="mb-4 text-lg font-medium">
//                             LATEST TWEETS
//                         </h3>
//                         <p className="mb-4 text-sm text-gray-400">
//                             Check out our latest tweets and stay updated with
//                             what&apos;s happening in the world of books.
//                         </p>
//                         <div className="flex space-x-3">
//                             <button className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f26522]">
//                                 <Facebook size={16} className="text-white" />
//                             </button>
//                             <button className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f26522]">
//                                 <Twitter size={16} className="text-white" />
//                             </button>
//                             <button className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f26522]">
//                                 <Instagram size={16} className="text-white" />
//                             </button>
//                             <button className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f26522]">
//                                 <Youtube size={16} className="text-white" />
//                             </button>
//                             <button className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f26522]">
//                                 <Linkedin size={16} className="text-white" />
//                             </button>
//                         </div>
//                     </div>

//                     <div>
//                         <h3 className="mb-4 text-lg font-medium">
//                             STAY CONNECTED
//                         </h3>
//                         <div className="space-y-2 text-sm text-gray-400">
//                             <p>Address: 123 Main Street, New York, NY 10001</p>
//                             <p>Phone: +1 234 567 8901</p>
//                             <p>Email: info@koparion.com</p>
//                         </div>
//                     </div>

//                     <div>
//                         <h3 className="mb-4 text-lg font-medium">PRODUCTS</h3>
//                         <ul className="space-y-2 text-sm text-gray-400">
//                             <li>
//                                 <Link
//                                     href="/books"
//                                     className="hover:text-[#f26522]"
//                                 >
//                                     New Books
//                                 </Link>
//                             </li>
//                             <li>
//                                 <Link
//                                     href="/books?category=bestsellers"
//                                     className="hover:text-[#f26522]"
//                                 >
//                                     Top Sellers
//                                 </Link>
//                             </li>
//                             <li>
//                                 <Link
//                                     href="/books?category=featured"
//                                     className="hover:text-[#f26522]"
//                                 >
//                                     Featured Books
//                                 </Link>
//                             </li>
//                             <li>
//                                 <Link
//                                     href="/books?category=audio"
//                                     className="hover:text-[#f26522]"
//                                 >
//                                     Audio Books
//                                 </Link>
//                             </li>
//                             <li>
//                                 <Link
//                                     href="/books?category=sale"
//                                     className="hover:text-[#f26522]"
//                                 >
//                                     Sale
//                                 </Link>
//                             </li>
//                         </ul>
//                     </div>

//                     <div>
//                         <h3 className="mb-4 text-lg font-medium">
//                             OUR COMPANY
//                         </h3>
//                         <ul className="space-y-2 text-sm text-gray-400">
//                             <li>
//                                 <Link
//                                     href="/about-us"
//                                     className="hover:text-[#f26522]"
//                                 >
//                                     About Us
//                                 </Link>
//                             </li>
//                             <li>
//                                 <Link
//                                     href="/contact-us"
//                                     className="hover:text-[#f26522]"
//                                 >
//                                     Contact Us
//                                 </Link>
//                             </li>
//                             <li>
//                                 <Link
//                                     href="/terms"
//                                     className="hover:text-[#f26522]"
//                                 >
//                                     Terms & Conditions
//                                 </Link>
//                             </li>
//                             <li>
//                                 <Link
//                                     href="/privacy"
//                                     className="hover:text-[#f26522]"
//                                 >
//                                     Privacy Policy
//                                 </Link>
//                             </li>
//                             <li>
//                                 <Link
//                                     href="/faq"
//                                     className="hover:text-[#f26522]"
//                                 >
//                                     FAQ
//                                 </Link>
//                             </li>
//                         </ul>
//                     </div>
//                 </div>

//                 <div className="border-t border-gray-700 pt-6">
//                     <div className="flex flex-col items-center justify-between md:flex-row">
//                         <p className="mb-4 text-sm text-gray-300 md:mb-0">
//                             © 2025 GMAP Publications. All Rights Reserved.
//                         </p>
//                     </div>
//                 </div>
//             </div>
//         </footer>
//     );
// }

"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { Facebook, Twitter, Instagram, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Footer() {
    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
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

    const linkVariants = {
        hidden: { opacity: 0, x: -10 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 15,
            },
        },
    };

    const socialVariants = {
        hidden: { scale: 0, opacity: 0 },
        visible: {
            scale: 1,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 200,
                damping: 15,
            },
        },
    };

    return (
        <footer className="border-t border-gray-200 bg-white">
            {/* Newsletter Section */}
            <div className="border-b border-gray-200">
                <motion.div
                    className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 md:flex-row md:px-6 lg:px-8"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={containerVariants}
                >
                    <motion.h3
                        className="text-3xl font-medium text-gray-900"
                        variants={itemVariants}
                    >
                        Stay in the know
                    </motion.h3>

                    <motion.div
                        className="max-w-xl flex-1"
                        variants={itemVariants}
                    >
                        <p className="mb-2 text-gray-600">
                            Subscribe to our newsletter and stay updated on
                            latest offers, discounts and events near you.
                        </p>
                        <div className="flex gap-2">
                            <Input
                                type="email"
                                placeholder="Email id"
                                className="border-0 bg-gray-100"
                            />
                            <Button className="bg-green-600 hover:bg-green-700">
                                Subscribe{" "}
                                <ArrowRight className="ml-1 h-4 w-4" />
                            </Button>
                        </div>
                    </motion.div>

                    <motion.div
                        className="flex gap-3"
                        variants={containerVariants}
                    >
                        <motion.a
                            href="https://facebook.com"
                            className="rounded-full bg-blue-500 p-2 text-white"
                            variants={socialVariants}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <Facebook className="h-5 w-5" />
                        </motion.a>
                        <motion.a
                            href="https://twitter.com"
                            className="rounded-full bg-black p-2 text-white"
                            variants={socialVariants}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <Twitter className="h-5 w-5" />
                        </motion.a>
                        <motion.a
                            href="https://instagram.com"
                            className="rounded-full bg-purple-600 p-2 text-white"
                            variants={socialVariants}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <Instagram className="h-5 w-5" />
                        </motion.a>
                    </motion.div>
                </motion.div>
            </div>

            {/* Main Footer */}
            <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 lg:px-8">
                <motion.div
                    className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={containerVariants}
                >
                    <motion.div variants={itemVariants}>
                        <motion.div
                            className="mb-6"
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.5 }}
                        >
                            <Link href="/" className="inline-block">
                                <div className="w-full">
                                    <Image
                                        src="/images/gmap-logo.png"
                                        alt="Bokifa"
                                        width={1000}
                                        height={1000}
                                        className="w-[80%] object-cover"
                                    />
                                </div>
                            </Link>
                        </motion.div>
                        <motion.p
                            className="mb-4 text-gray-600"
                            variants={itemVariants}
                        >
                            Bokifa draws book lovers of all ages into a
                            community, engage with booklovers and meet their
                            favourite literary personalities.
                        </motion.p>
                        <motion.div
                            className="mb-2 text-xl font-bold text-amber-500"
                            variants={itemVariants}
                        >
                            +91 XXXXX
                        </motion.div>
                        <motion.div
                            className="text-gray-600"
                            variants={itemVariants}
                        >
                            gmappublication@gmail.com
                        </motion.div>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h4 className="mb-4 text-lg font-bold">Category</h4>
                        <ul className="space-y-2">
                            {[
                                "Action Books",
                                "Comedy",
                                "Drama",
                                "Horror",
                                "Kids Books",
                                "Top 50 Books",
                            ].map((item, index) => (
                                <motion.li
                                    key={item}
                                    variants={linkVariants}
                                    custom={index}
                                    whileHover={{ x: 5 }}
                                >
                                    <Link
                                        href={`/category/${item.toLowerCase().replace(/\s+/g, "-")}`}
                                        className="text-gray-600 hover:text-gray-900"
                                    >
                                        {item}
                                    </Link>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h4 className="mb-4 text-lg font-bold">Useful links</h4>
                        <ul className="space-y-2">
                            {[
                                "Secure Shopping",
                                "Privacy Policy",
                                "Terms of Use",
                                "Shipping Policy",
                                "Returns Policy",
                                "Payment Option",
                            ].map((item, index) => (
                                <motion.li
                                    key={item}
                                    variants={linkVariants}
                                    custom={index}
                                    whileHover={{ x: 5 }}
                                >
                                    <Link
                                        href={`/${item.toLowerCase().replace(/\s+/g, "-")}`}
                                        className="text-gray-600 hover:text-gray-900"
                                    >
                                        {item}
                                    </Link>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div variants={itemVariants}>
                        <h4 className="mb-4 text-lg font-bold">Explore</h4>
                        <ul className="space-y-2">
                            {[
                                "About us",
                                "Store Locator",
                                "Kids Club",
                                "Blogs",
                                "Careers",
                                "Become a Franchisee",
                                "Contact Us",
                            ].map((item, index) => (
                                <motion.li
                                    key={item}
                                    variants={linkVariants}
                                    custom={index}
                                    whileHover={{ x: 5 }}
                                >
                                    <Link
                                        href={`/${item.toLowerCase().replace(/\s+/g, "-")}`}
                                        className="text-gray-600 hover:text-gray-900"
                                    >
                                        {item}
                                    </Link>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>
                </motion.div>

                <motion.div
                    className="mt-12 flex flex-col items-center justify-between border-t border-gray-200 pt-8 md:flex-row"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                >
                    <div className="mb-4 text-gray-500 md:mb-0">
                        Copyright © 2024{" "}
                        <Link
                            href="/"
                            className="text-green-600 hover:underline"
                        >
                            GMAP
                        </Link>
                        . All rights reserved
                    </div>
                    <div className="flex gap-2">
                        {[
                            "mastercard",
                            "paypal",
                            "visa",
                            "western-union",
                            "google-pay",
                        ].map((payment) => (
                            <motion.div
                                key={payment}
                                className="h-6 w-10 rounded bg-gray-100"
                                whileHover={{ y: -2 }}
                            />
                        ))}
                    </div>
                </motion.div>
            </div>
        </footer>
    );
}
