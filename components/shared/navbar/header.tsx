"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, ShoppingCart, ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useMediaQuery } from "@/hooks/use-mobile";

export function SiteHeader() {
    const isMobile = useMediaQuery("(max-width: 768px)");
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

    return (
        <header className="w-full">
            <div className="flex items-center justify-between bg-orange-600/90 px-4 py-0.5 text-white">
                <div className="flex items-center">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                variant="ghost"
                                size="sm"
                                className="flex items-center gap-1"
                            >
                                <span className="mr-1">🇬🇧</span> English{" "}
                                <ChevronDown className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start">
                            <DropdownMenuItem>English</DropdownMenuItem>
                            <DropdownMenuItem>French</DropdownMenuItem>
                            <DropdownMenuItem>Spanish</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>

                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button
                                variant="ghost"
                                size="sm"
                                className="flex items-center gap-1"
                            >
                                USD $ <ChevronDown className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start">
                            <DropdownMenuItem>USD $</DropdownMenuItem>
                            <DropdownMenuItem>EUR €</DropdownMenuItem>
                            <DropdownMenuItem>GBP £</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                <div className="flex items-center gap-4 text-sm">
                    <Link href="/account" className="hover:underline">
                        My Account
                    </Link>
                    <span>|</span>
                    <Link href="/checkout" className="hover:underline">
                        Checkout
                    </Link>
                    <span>|</span>
                    <Link href="/signin" className="hover:underline">
                        Sign In
                    </Link>
                </div>
            </div>

            <header className="bg-teal-600/40 py-4 md:py-6">
                <div className=" max-w-[85rem] mx-auto px-4 md:px-6 lg:px-0">
                    <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
                        <div className="flex flex-1 justify-center md:justify-start">
                            <Link href="/" className="flex items-center">
                                <Image
                                    src="/images/gmap-logo.png"
                                    alt="Koparion"
                                    width={1000}
                                    height={1000}
                                    className="h-16 w-auto"
                                />
                            </Link>
                        </div>

                        <div className="w-full max-w-md flex-1">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search your favourite books here..."
                                    className="w-full rounded-md border border-white bg-white px-4 py-2 pr-10"
                                />
                                <button className="absolute top-0 right-0 h-full rounded-r-md bg-[#f26522] px-3 text-white">
                                    <Search size={18} />
                                </button>
                            </div>
                        </div>

                        <div className="flex flex-1 justify-center space-x-4 md:justify-end lg:space-x-6">
                            <Link
                                href="/cart"
                                className="flex items-center gap-4"
                            >
                                <div className="relative">
                                    <ShoppingCart
                                        size={24}
                                        className="text-[#f26522]"
                                    />
                                    <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#f26522] text-xs text-white">
                                        3
                                    </span>
                                </div>
                                <div className="text-xs">
                                    <p className="font-semibold">My Cart</p>
                                    <p className="text-gray-600">₹345.00</p>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </header>

            {isMobile ? (
                <div className="bg-black text-white">
                    <Button
                        variant="ghost"
                        className="w-full justify-between py-3 text-white"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        MENU <ChevronDown className="h-4 w-4" />
                    </Button>
                    {mobileMenuOpen && (
                        <div className="flex flex-col">
                            <MobileMenuItem title="HOME" />
                            <MobileMenuItemWithDropdown
                                title="BOOK"
                                items={[
                                    {
                                        title: "SHIRTS",
                                        items: [
                                            "Tops & Tees",
                                            "Sweaters",
                                            "Hoodies",
                                            "Jackets & Coats",
                                        ],
                                    },
                                ]}
                            />
                            <MobileMenuItemWithDropdown
                                title="AUDIO BOOKS"
                                items={[
                                    {
                                        title: "TOPS & TEES",
                                        items: [
                                            "Long Sleeve",
                                            "Short Sleeve",
                                            "Polo Short Sleeve",
                                            "Sleeveless",
                                        ],
                                    },
                                ]}
                            />
                            <MobileMenuItemWithDropdown
                                title="CHILDREN'S BOOKS"
                                items={[
                                    {
                                        title: "JACKETS",
                                        items: [
                                            "Sweaters",
                                            "Hoodies",
                                            "Wedges",
                                            "Vests",
                                        ],
                                    },
                                ]}
                            />
                            <MobileMenuItem title="BLOG" />
                            <MobileMenuItem title="PAGES" />
                            <MobileMenuItem title="SALES OFF" />
                        </div>
                    )}
                </div>
            ) : (
                <CustomNavigation />
            )}
        </header>
    );
}

function MobileMenuItem({ title }: { title: string }) {
    return (
        <Link
            href="#"
            className="border-t border-gray-700 px-4 py-3 hover:bg-gray-800"
        >
            {title}
        </Link>
    );
}

function MobileMenuItemWithDropdown({
    title,
    items,
}: {
    title: string;
    items: { title: string; items: string[] }[];
}) {
    const [isOpen, setIsOpen] = React.useState(false);

    return (
        <div>
            <button
                className="flex w-full items-center justify-between border-t border-gray-700 px-4 py-3 hover:bg-gray-800"
                onClick={() => setIsOpen(!isOpen)}
            >
                {title}{" "}
                <ChevronDown
                    className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
                />
            </button>

            {isOpen && (
                <div className="bg-gray-800 px-4 py-2">
                    {items.map((category, idx) => (
                        <div key={idx} className="mb-4">
                            <h3 className="mb-2 font-medium">
                                {category.title}
                            </h3>
                            <ul className="space-y-1 pl-4">
                                {category.items.map((item, idx) => (
                                    <li key={idx}>
                                        <Link
                                            href="#"
                                            className="text-sm hover:underline"
                                        >
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

type NavItemProps = {
    title: string;
    href: string;
    isActive?: boolean;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
};

type NavItemWithDropdownProps = {
    title: string;
    children: React.ReactNode;
    isOpen: boolean;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
};

function CustomNavigation() {
    const [activeMenu, setActiveMenu] = React.useState<string | null>(null);

    const handleMouseEnter = (menu: string) => {
        setActiveMenu(menu);
    };

    const handleMouseLeave = () => {
        setActiveMenu(null);
    };

    return (
        <div className="w-full  bg-black">
            <div className="flex gap-3 max-w-[85rem] mx-auto">
                <NavItem
                    title="HOME"
                    href="/"
                    isActive={true}
                    onMouseEnter={() => handleMouseEnter("home")}
                    onMouseLeave={handleMouseLeave}
                />

                <NavItemWithDropdown
                    title="BOOK"
                    isOpen={activeMenu === "book"}
                    onMouseEnter={() => handleMouseEnter("book")}
                    onMouseLeave={handleMouseLeave}
                >
                    <div className="grid w-[400px] gap-3 p-4 md:w-[350px] lg:w-[400px]">
                        <div>
                            <h3 className="mb-2 text-lg font-medium">
                                Story Books
                            </h3>
                            <ul className="grid grid-cols-2 gap-2">
                                <li>
                                    <Link href="#" className="hover:underline">
                                        Story Books
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="hover:underline">
                                        Picture Books
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="hover:underline">
                                        Activity Books
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="hover:underline">
                                        Activity Books
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </NavItemWithDropdown>

                <NavItemWithDropdown
                    title="AUDIO BOOKS"
                    isOpen={activeMenu === "audiobooks"}
                    onMouseEnter={() => handleMouseEnter("audiobooks")}
                    onMouseLeave={handleMouseLeave}
                >
                    <div className="grid w-[400px] gap-3 p-4 md:w-[350px] lg:w-[400px]">
                        <div>
                            <h3 className="mb-2 text-lg font-medium">
                                Audio Books
                            </h3>
                            <ul className="grid grid-cols-2 gap-2">
                                <li>
                                    <Link href="#" className="hover:underline">
                                        Ultimate Audio Books
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="hover:underline">
                                        Middle Grade Books
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="hover:underline">
                                        Young Adult Books
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="hover:underline">
                                        Children&apos;s Books
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </NavItemWithDropdown>

                <NavItemWithDropdown
                    title="CHILDREN'S BOOKS"
                    isOpen={activeMenu === "childrensbooks"}
                    onMouseEnter={() => handleMouseEnter("childrensbooks")}
                    onMouseLeave={handleMouseLeave}
                >
                    <div className="grid w-[400px] gap-3 p-4 md:w-[350px] lg:w-[400px]">
                        <div>
                            <h3 className="mb-2 text-lg font-medium">
                                JACKETS
                            </h3>
                            <ul className="grid grid-cols-2 gap-2">
                                <li>
                                    <Link href="#" className="hover:underline">
                                        Sweaters
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="hover:underline">
                                        Hoodies
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="hover:underline">
                                        Wedges
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="hover:underline">
                                        Vests
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </NavItemWithDropdown>

                <NavItemWithDropdown
                    title="BLOG"
                    isOpen={activeMenu === "blog"}
                    onMouseEnter={() => handleMouseEnter("blog")}
                    onMouseLeave={handleMouseLeave}
                >
                    <div className="grid w-[200px] gap-3 p-4">
                        <div>
                            <ul className="grid gap-2">
                                <li>
                                    <Link href="#" className="hover:underline">
                                        Latest Posts
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="hover:underline">
                                        Categories
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="hover:underline">
                                        Authors
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </NavItemWithDropdown>

                <NavItemWithDropdown
                    title="PAGES"
                    isOpen={activeMenu === "pages"}
                    onMouseEnter={() => handleMouseEnter("pages")}
                    onMouseLeave={handleMouseLeave}
                >
                    <div className="grid w-[200px] gap-3 p-4">
                        <div>
                            <ul className="grid gap-2">
                                <li>
                                    <Link href="#" className="hover:underline">
                                        About Us
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="hover:underline">
                                        Contact
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#" className="hover:underline">
                                        FAQ
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </NavItemWithDropdown>

                <NavItem
                    title="SALES OFF"
                    href="/sales"
                    onMouseEnter={() => handleMouseEnter("sales")}
                    onMouseLeave={handleMouseLeave}
                />
            </div>
        </div>
    );
}

function NavItem({
    title,
    href,
    isActive,
    onMouseEnter,
    onMouseLeave,
}: NavItemProps) {
    return (
        <Link
            href={href}
            className={`inline-flex items-center px-6 py-3 text-white ${
                isActive
                    ? "bg-orange-500 hover:bg-orange-600/90"
                    : "bg-black hover:bg-orange-500/90"
            }`}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
        >
            {title}
        </Link>
    );
}

function NavItemWithDropdown({
    title,
    children,
    isOpen,
    onMouseEnter,
    onMouseLeave,
}: NavItemWithDropdownProps) {
    return (
        <div
            className="relative"
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
        >
            <button className="inline-flex items-center bg-black cursor-pointer px-6 py-3 text-white hover:bg-orange-500/90">
                {title} <ChevronDown className="ml-1 h-4 w-4" />
            </button>

            {isOpen && (
                <div className="absolute top-full left-0 z-10 bg-white text-black shadow-lg">
                    {children}
                </div>
            )}
        </div>
    );
}
