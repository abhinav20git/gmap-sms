import Image from "next/image";
import Link from "next/link";
import { Search, ShoppingCart } from "lucide-react";

export function SiteHeader() {
    return (
        <>
            {/* Top Navigation Bar */}
            <div className="bg-[#f26522] py-1.5 text-xs text-white">
                <div className="container mx-auto flex items-center justify-between px-4 md:px-6 lg:px-8">
                    <Link href="/" className="hover:underline">
                        HOME
                    </Link>
                    <div className="hidden space-x-6 md:flex">
                        <Link href="/blog" className="hover:underline">
                            BLOG
                        </Link>
                        <Link
                            href="/books?category=audio"
                            className="hover:underline"
                        >
                            AUDIO BOOKS
                        </Link>
                        <Link
                            href="/books?category=children"
                            className="hover:underline"
                        >
                            CHILDREN'S BOOKS
                        </Link>
                        <Link href="/contact-us" className="hover:underline">
                            CONTACT US
                        </Link>
                        <Link href="/my-account" className="hover:underline">
                            MY ACCOUNT
                        </Link>
                        <Link href="/cart" className="hover:underline">
                            CART
                        </Link>
                    </div>
                </div>
            </div>

            {/* Main Header */}
            <header className="bg-[#a8dadc] py-4 md:py-6">
                <div className="container mx-auto px-4 md:px-6 lg:px-8">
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
                                    placeholder="Search..."
                                    className="w-full rounded-md border border-gray-300 px-4 py-2 pr-10"
                                />
                                <button className="absolute top-0 right-0 h-full rounded-r-md bg-[#f26522] px-3 text-white">
                                    <Search size={18} />
                                </button>
                            </div>
                        </div>

                        <div className="flex flex-1 justify-center space-x-4 md:justify-end lg:space-x-6">
                            <div className="hidden items-center gap-2 md:flex">
                                <div className="rounded-full bg-white p-2">
                                    <Search
                                        size={16}
                                        className="text-gray-600"
                                    />
                                </div>
                                <div className="text-xs">
                                    <p className="font-semibold">
                                        Need help finding books?
                                    </p>
                                    <p className="text-gray-600">
                                        Our staff can help you
                                    </p>
                                </div>
                            </div>

                            <div className="hidden items-center gap-2 lg:flex">
                                <div className="rounded-full bg-white p-2">
                                    <ShoppingCart
                                        size={16}
                                        className="text-gray-600"
                                    />
                                </div>
                                <div className="text-xs">
                                    <p className="font-semibold">
                                        Free shipping & return
                                    </p>
                                    <p className="text-gray-600">
                                        On orders above $200
                                    </p>
                                </div>
                            </div>

                            <div className="hidden items-center gap-2 lg:flex">
                                <div className="rounded-full bg-white p-2">
                                    <ShoppingCart
                                        size={16}
                                        className="text-gray-600"
                                    />
                                </div>
                                <div className="text-xs">
                                    <p className="font-semibold">
                                        Cash on delivery
                                    </p>
                                    <p className="text-gray-600">
                                        Get what you ordered
                                    </p>
                                </div>
                            </div>

                            <Link
                                href="/cart"
                                className="flex items-center gap-2"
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
                                    <p className="text-gray-600">$345.00</p>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
}
