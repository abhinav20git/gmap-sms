import Image from "next/image";
import Link from "next/link";
import { Facebook, Twitter, Instagram, Youtube, Linkedin } from "lucide-react";

export function SiteFooter() {
    return (
        <footer className="bg-black py-20 text-white">
            <div className="mx-auto max-w-[85rem] px-4 md:px-6 lg:px-8">
                <Link href="/" className="flex items-center">
                    <Image
                        src="/images/gmap-logo.png"
                        alt="Koparion"
                        width={1000}
                        height={1000}
                        className="h-16 w-auto"
                    />
                </Link>
                <div className="mt-5 mb-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                    <div>
                        <h3 className="mb-4 text-lg font-medium">
                            LATEST TWEETS
                        </h3>
                        <p className="mb-4 text-sm text-gray-400">
                            Check out our latest tweets and stay updated with
                            what&apos;s happening in the world of books.
                        </p>
                        <div className="flex space-x-3">
                            <button className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f26522]">
                                <Facebook size={16} className="text-white" />
                            </button>
                            <button className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f26522]">
                                <Twitter size={16} className="text-white" />
                            </button>
                            <button className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f26522]">
                                <Instagram size={16} className="text-white" />
                            </button>
                            <button className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f26522]">
                                <Youtube size={16} className="text-white" />
                            </button>
                            <button className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f26522]">
                                <Linkedin size={16} className="text-white" />
                            </button>
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-4 text-lg font-medium">
                            STAY CONNECTED
                        </h3>
                        <div className="space-y-2 text-sm text-gray-400">
                            <p>Address: 123 Main Street, New York, NY 10001</p>
                            <p>Phone: +1 234 567 8901</p>
                            <p>Email: info@koparion.com</p>
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-4 text-lg font-medium">PRODUCTS</h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li>
                                <Link
                                    href="/books"
                                    className="hover:text-[#f26522]"
                                >
                                    New Books
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/books?category=bestsellers"
                                    className="hover:text-[#f26522]"
                                >
                                    Top Sellers
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/books?category=featured"
                                    className="hover:text-[#f26522]"
                                >
                                    Featured Books
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/books?category=audio"
                                    className="hover:text-[#f26522]"
                                >
                                    Audio Books
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/books?category=sale"
                                    className="hover:text-[#f26522]"
                                >
                                    Sale
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-4 text-lg font-medium">
                            OUR COMPANY
                        </h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li>
                                <Link
                                    href="/about-us"
                                    className="hover:text-[#f26522]"
                                >
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/contact-us"
                                    className="hover:text-[#f26522]"
                                >
                                    Contact Us
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/terms"
                                    className="hover:text-[#f26522]"
                                >
                                    Terms & Conditions
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/privacy"
                                    className="hover:text-[#f26522]"
                                >
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/faq"
                                    className="hover:text-[#f26522]"
                                >
                                    FAQ
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-700 pt-6">
                    <div className="flex flex-col items-center justify-between md:flex-row">
                        <p className="mb-4 text-sm text-gray-300 md:mb-0">
                            © 2025 GMAP Publications. All Rights Reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
