import { ChevronRight } from "lucide-react";
import Image from "next/image";
import React from "react";

const BestSelling = () => {
    return (
        <section className="bg-gray-100 py-16">
            <div className="mx-auto max-w-[85rem] px-4 md:px-6 lg:px-8">
                <h2 className="mb-10 text-center text-2xl font-medium md:text-4xl">
                    AUTHOR BEST SELLING
                </h2>

                <div className="flex flex-col items-end gap-8 md:flex-row">
                    <div className="md:w-1/3">
                        <div className="rounded-md bg-white p-6 shadow-sm">
                            <div className="mb-4 text-center">
                                <h3 className="text-2xl font-bold text-[#f26522]">
                                    J. K. Rowling
                                </h3>
                                <p className="text-sm text-gray-600">
                                    CHILDREN&apos;S BOOKS • ADVENTURE
                                </p>
                            </div>

                            <p className="mb-4 text-sm text-gray-600">
                                Considered one of the most widely read and
                                beloved authors, Rowling is the creator of the
                                Harry Potter fantasy series, one of the most
                                popular book and film franchises in history. Her
                                books have been translated into over 80
                                languages, and have sold more than 500 million
                                copies worldwide.
                            </p>

                            <div className="flex justify-center space-x-2">
                                <button className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-200">
                                    <ChevronRight
                                        size={16}
                                        className="text-gray-600"
                                    />
                                </button>
                                <button className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f26522]">
                                    <ChevronRight
                                        size={16}
                                        className="text-white"
                                    />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white md:w-2/3">
                        <Image
                            src="/images/g5.png"
                            alt="Author"
                            width={600}
                            height={400}
                            className="h-auto w-full rounded-md shadow-sm"
                        />
                    </div>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
                    {[1, 2, 3, 4].map((book) => (
                        <div key={book} className="group">
                            <div className="relative mb-3 overflow-hidden">
                                <Image
                                    src={`/images/g${book}.png`}
                                    alt={`Book ${book}`}
                                    width={200}
                                    height={300}
                                    className="h-auto w-full transition-transform duration-300 group-hover:scale-105"
                                />
                            </div>
                            <h3 className="mb-1 text-center text-sm font-medium">
                                Book Title Here
                            </h3>
                            <p className="text-center font-medium text-[#f26522]">
                                $78.00
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default BestSelling;
