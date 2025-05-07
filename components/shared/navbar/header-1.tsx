"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Heart, Search, ShoppingBag, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Navbar() {
    const [searchCategory, setSearchCategory] = useState("All");

    return (
        <header className="w-full border-b">
            {/* Top Bar */}
            <div className="flex max-w-full items-center justify-between px-10 py-4">
                {/* Logo */}
                <Link href="/" className="flex items-center">
                    <div className="relative h-10 w-32">
                        <div className="flex items-center">
                            <div className="text-3xl font-bold text-green-700">
                                <span className="text-green-700">GMAP</span>
                            </div>
                        </div>
                    </div>
                </Link>

                {/* Search */}
                <div className="mx-8 max-w-xl flex-1">
                    <div className="flex">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button
                                    variant="outline"
                                    className="flex w-24 gap-1 rounded-r-none border-r-0 rounded-l-full shadow-none"
                                >
                                    {searchCategory}{" "}
                                    <ChevronDown className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="start">
                                <DropdownMenuItem
                                    onClick={() => setSearchCategory("All")}
                                >
                                    Books
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    onClick={() => setSearchCategory("Books")}
                                >
                                    Fiction
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    onClick={() =>
                                        setSearchCategory("Electronics")
                                    }
                                >
                                    Kids Books
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    onClick={() =>
                                        setSearchCategory("Clothing")
                                    }
                                >
                                    Non Fiction
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                        <Input
                            type="text"
                            placeholder="Search products..."
                            className="rounded-none border-r-0"
                        />
                        <Button className="rounded-l-none bg-green-700 hover:bg-green-800 rounded-r-full">
                            <Search className="h-5 w-5" />
                            <span className="ml-2 hidden sm:inline">
                                Search
                            </span>
                        </Button>
                    </div>
                </div>

                {/* Right Icons */}
                <div className="flex items-center gap-4">
                    <Link href="/account" className="flex items-center">
                        <User className="h-6 w-6" />
                    </Link>

                    <Link
                        href="/wishlist"
                        className="relative flex items-center"
                    >
                        <Heart className="h-6 w-6" />
                        <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-green-700 text-xs text-white">
                            2
                        </span>
                    </Link>

                    <Link href="/cart" className="relative flex items-center">
                        <ShoppingBag className="h-6 w-6" />
                        <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-green-700 text-xs text-white">
                            0
                        </span>
                    </Link>
                </div>
            </div>

            {/* Main Navigation */}
            <div className="flex max-w-full items-center justify-between px-10 py-3">
                <nav className="flex items-center space-x-8">
                    <NavItem href="/" label="Home" />
                    <NavItem
                        href="/shop"
                        label="Shop"
                        items={[
                            "All Products",
                            "Featured",
                            "New Arrivals",
                            "Best Sellers",
                        ]}
                    />
                    <NavItem
                        href="/blogs"
                        label="Blogs"
                        items={["All Posts", "News", "Guides", "Reviews"]}
                    />
                    <NavItem
                        href="/pages"
                        label="Pages"
                        items={["About Us", "FAQ", "Contact", "Terms"]}
                    />
                    <NavItem href="/contact" label="Contact" />
                </nav>
                <div className="text-sm">
                    Need help? Call Us:{" "}
                    <span className="font-semibold">+84 2500 888 33</span>
                </div>
            </div>
        </header>
    );
}

interface NavItemProps {
    href: string;
    label: string;
    items?: string[];
}

function NavItem({ href, label, items }: NavItemProps) {
    if (!items) {
        return (
            <Link
                href={href}
                className="font-medium transition-colors hover:text-green-700"
            >
                {label}
            </Link>
        );
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 font-medium transition-colors hover:text-green-700">
                {label} <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                {items.map((item) => (
                    <DropdownMenuItem key={item}>
                        <Link
                            href={`${href}/${item.toLowerCase().replace(/\s+/g, "-")}`}
                            className="w-full"
                        >
                            {item}
                        </Link>
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
