import { Star } from "lucide-react";
import Image from "next/image";
import React from "react";

const Highlight = () => {
    return (
        <section className="bg-white py-12">
            <div className="container mx-auto px-4 md:px-6 lg:px-8">
                <h2 className="mb-6 text-center text-2xl font-bold">
                    TOP INTERESTING
                </h2>
                <p className="mb-8 text-center text-gray-600">
                    Browse the collection of our best selling and top
                    interesting products.
                    <br />
                    You&apos;ll definitely find what you are looking for.
                </p>

                <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
                    {[
                        "POPULAR",
                        "ONSALE",
                        "FEATURED PRODUCTS",
                        "BEST SELLER",
                        "LATEST",
                    ].map((category, index) => (
                        <div key={index} className="text-center">
                            <button
                                className={`text-sm font-medium ${index === 0 ? "text-[#f26522]" : "text-gray-600"}`}
                            >
                                {category}
                            </button>
                        </div>
                    ))}
                </div>

                <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-5">
                    {[1, 2, 3, 4, 5].map((book) => (
                        <div key={book} className="group">
                            {book === 1 && (
                                <div className="absolute z-10 bg-[#f26522] px-2 py-1 text-xs text-white">
                                    SALE
                                </div>
                            )}
                            <div className="relative mb-3 overflow-hidden">
                                <Image
                                    src={`/images/s${book}.png`}
                                    alt={`Book ${book}`}
                                    width={200}
                                    height={300}
                                    className="h-auto w-full transition-transform duration-300 group-hover:scale-105"
                                />
                            </div>
                            <div className="mb-1 flex justify-center">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <Star
                                        key={star}
                                        size={14}
                                        className="fill-yellow-400 text-yellow-400"
                                    />
                                ))}
                            </div>
                            <h3 className="mb-1 text-center text-sm font-medium">
                                Book Title Here
                            </h3>
                            <p className="text-center font-medium text-[#f26522]">
                                $78.00{" "}
                                <span className="ml-1 text-xs text-gray-400 line-through">
                                    $80.00
                                </span>
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Highlight;
