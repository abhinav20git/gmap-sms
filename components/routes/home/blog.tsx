import Image from "next/image";
import Link from "next/link";
import React from "react";

const Blog = () => {
    return (
        <section className="bg-white py-12">
            <div className="mx-auto max-w-[85rem] px-4 md:px-6 lg:px-8">
                <h2 className="mb-10 text-center text-2xl font-semibold md:text-4xl">
                    LATEST FROM OUR BLOG
                </h2>

                <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                    {[1, 2, 3, 4].map((blog) => (
                        <div key={blog} className="group">
                            <div className="relative mb-4 overflow-hidden">
                                <Image
                                    src={`/images/s${blog}.png`}
                                    alt={`Blog ${blog}`}
                                    width={400}
                                    height={200}
                                    className="h-auto w-full transition-transform duration-300 group-hover:scale-105"
                                />
                            </div>
                            <h3 className="mb-2 text-lg font-bold">
                                Non hendrerit adipiscing diam
                            </h3>
                            <p className="mb-3 text-sm text-gray-600">
                                Lorem ipsum dolor sit amet, consectetur
                                adipiscing elit. Sed do eiusmod tempor
                                incididunt ut labore et dolore magna aliqua.
                            </p>
                            <Link
                                href="/blog"
                                className="text-sm font-medium text-[#f26522]"
                            >
                                READ MORE
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Blog;
