"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu, X, Home, BookOpen, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

const bookCategories = [
    { title: "Art- Smart Art and Craft Series", href: "/books/art-craft" },
    { title: "Genzee-Computer Books Series", href: "/books/computer" },
    { title: "Kasturi-Marathi Text Books Series", href: "/books/marathi" },
    { title: "Ananda kids Book Series", href: "/books/kids" },
    {
        title: "Ananda an Integrated Course Books Series",
        href: "/books/integrated",
    },
    {
        title: "Jigyasa an integrated Course Books Series",
        href: "/books/jigyasa",
    },
];

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    //eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [scrolled, setScrolled] = useState(false);

    //eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [isMobile, setIsMobile] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const checkIfMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };

        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };

        const handleClickOutside = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setIsDropdownOpen(false);
            }
        };

        checkIfMobile();
        handleScroll();

        window.addEventListener("resize", checkIfMobile);
        window.addEventListener("scroll", handleScroll);
        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            window.removeEventListener("resize", checkIfMobile);
            window.removeEventListener("scroll", handleScroll);
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
        if (isMenuOpen) {
            setIsDropdownOpen(false);
        }
    };

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    return (
        <header className="fixed top-0 right-0 left-0 z-50 w-full">
            <div
                className={cn(
                    "border-b bg-white/60 py-2 backdrop-blur-md transition-all duration-300",
                )}
            >
                <div className="container mx-auto flex items-center justify-between px-4 md:px-10">
                    {/* Logo */}
                    <Link
                        href="/"
                        className="relative z-10 flex items-start space-x-2"
                    >
                        <div className="relative h-12 w-40 md:h-14 md:w-32">
                            <Image
                                src="/images/gmap-logo.png"
                                alt="MAP Publications"
                                fill
                                priority
                                className="object-contain"
                            />
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden items-center space-x-8 md:flex">
                        <Link
                            href="/"
                            className="flex items-center py-2 text-base font-medium tracking-wide text-slate-700 transition-colors duration-200 hover:text-slate-900"
                        >
                            <Home className="mr-1.5 h-4 w-4" />
                            <span>Home</span>
                        </Link>

                        <div className="group relative" ref={dropdownRef}>
                            <button className="flex cursor-pointer items-center py-2 text-base font-medium tracking-wide text-slate-700 transition-colors duration-200 group-hover:text-slate-900 hover:text-slate-900">
                                <BookOpen className="mr-1.5 h-4 w-4" />
                                <span>Books</span>
                                <ChevronDown className="ml-1 h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" />
                            </button>

                            <div className="pointer-events-none absolute right-0 z-20 mt-0 w-80 origin-top-right scale-95 transform overflow-hidden rounded-xl opacity-0 shadow-lg transition-all duration-200 group-hover:pointer-events-auto group-hover:scale-100 group-hover:opacity-100">
                                <div className="overflow-hidden rounded-xl border border-slate-100 bg-white/95 backdrop-blur-md">
                                    <div className="py-1">
                                        {bookCategories.map(
                                            (category, index) => (
                                                <Link
                                                    key={index}
                                                    href={category.href}
                                                    className="flex items-center px-4 py-3 text-sm text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
                                                >
                                                    <BookOpen className="mr-2 h-3.5 w-3.5 text-slate-500" />
                                                    <span className="line-clamp-1">
                                                        {category.title}
                                                    </span>
                                                </Link>
                                            ),
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        <Link
                            href="/contact"
                            className="flex items-center py-2 text-base font-medium tracking-wide text-slate-700 transition-colors duration-200 hover:text-slate-900"
                        >
                            <Mail className="mr-1.5 h-4 w-4" />
                            <span>Contact us</span>
                        </Link>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        className="relative z-10 text-slate-700 transition-colors hover:text-slate-900 md:hidden"
                        onClick={toggleMenu}
                        aria-label="Toggle menu"
                    >
                        {isMenuOpen ? (
                            <X className="h-6 w-6" />
                        ) : (
                            <Menu className="h-6 w-6" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            <div
                className={cn(
                    "fixed inset-0 z-40 transform bg-white/95 backdrop-blur-md transition-all duration-300 ease-in-out md:hidden",
                    isMenuOpen
                        ? "translate-x-0 opacity-100"
                        : "translate-x-full opacity-0",
                )}
            >
                <div className="flex h-full flex-col overflow-y-auto px-6 pt-24">
                    <Link
                        href="/"
                        className="flex items-center border-b border-slate-100 py-4 text-slate-700 hover:text-slate-900"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        <Home className="mr-3 h-5 w-5 text-slate-500" />
                        <span className="font-medium">Home</span>
                    </Link>

                    <button
                        onClick={toggleDropdown}
                        className="flex w-full items-center justify-between border-b border-slate-100 py-4 text-left text-slate-700 hover:text-slate-900"
                    >
                        <span className="flex items-center">
                            <BookOpen className="mr-3 h-5 w-5 text-slate-500" />
                            <span className="font-medium">Books</span>
                        </span>
                        <ChevronDown
                            className={cn(
                                "h-4 w-4 transition-transform duration-200",
                                isDropdownOpen ? "rotate-180" : "",
                            )}
                        />
                    </button>

                    <div
                        className={cn(
                            "overflow-hidden transition-all duration-300 ease-in-out",
                            isDropdownOpen
                                ? "max-h-[500px] opacity-100"
                                : "max-h-0 opacity-0",
                        )}
                    >
                        <div className="my-2 rounded-lg bg-slate-50">
                            {bookCategories.map((category, index) => (
                                <Link
                                    key={index}
                                    href={category.href}
                                    className="flex rounded-lg px-5 py-3 text-sm text-slate-700 hover:bg-slate-100 hover:text-slate-900"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    <BookOpen className="mt-0.5 mr-2 h-4 w-4 flex-shrink-0 text-slate-500" />
                                    <span className="line-clamp-1">
                                        {category.title}
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>

                    <Link
                        href="/contact"
                        className="flex items-center border-b border-slate-100 py-4 text-slate-700 hover:text-slate-900"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        <Mail className="mr-3 h-5 w-5 text-slate-500" />
                        <span className="font-medium">Contact us</span>
                    </Link>
                </div>
            </div>
        </header>
    );
};

export default Header;
