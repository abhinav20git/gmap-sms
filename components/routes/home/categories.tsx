import { Star } from "lucide-react";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import React from "react";

const Categories = () => {
    return (
        <section className="bg-white py-12">
            <div className="mx-auto max-w-[85rem] px-4 md:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    <div>
                        <h3 className="mb-6 flex items-center text-xl font-bold">
                            <span>BOOK</span>
                            <ChevronRight
                                size={20}
                                className="ml-2 text-[#f26522]"
                            />
                        </h3>

                        <div className="space-y-4">
                            {[1, 2, 3, 4].map((book) => (
                                <div key={book} className="flex gap-4">
                                    <Image
                                        src={`/images/s${book}.png`}
                                        alt={`Book ${book}`}
                                        width={60}
                                        height={80}
                                        className="h-auto w-20"
                                    />
                                    <div>
                                        <div className="mb-1 flex">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <Star
                                                    key={star}
                                                    size={12}
                                                    className="fill-yellow-400 text-yellow-400"
                                                />
                                            ))}
                                        </div>
                                        <h4 className="text-sm font-medium">
                                            Book Title Here
                                        </h4>
                                        <p className="text-sm font-medium text-[#f26522]">
                                            $78.00
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-6 flex items-center text-xl font-bold">
                            <span>CHILDREN BOOKS</span>
                            <ChevronRight
                                size={20}
                                className="ml-2 text-[#f26522]"
                            />
                        </h3>

                        <div className="space-y-4">
                            {[1, 2, 3, 4].map((book) => (
                                <div key={book} className="flex gap-4">
                                    <Image
                                        src={`/images/g${book}.png`}
                                        alt={`Audio Book ${book}`}
                                        width={1000}
                                        height={1000}
                                        className="h-auto w-28 object-cover"
                                    />
                                    <div>
                                        <div className="mb-1 flex">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <Star
                                                    key={star}
                                                    size={12}
                                                    className="fill-yellow-400 text-yellow-400"
                                                />
                                            ))}
                                        </div>
                                        <h4 className="text-sm font-medium">
                                            Audio Book Title
                                        </h4>
                                        <p className="text-sm font-medium text-[#f26522]">
                                            $45.00
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-6 flex items-center text-xl font-bold">
                            <span>CHILDREN&apos;S BOOKS</span>
                            <ChevronRight
                                size={20}
                                className="ml-2 text-[#f26522]"
                            />
                        </h3>

                        <div className="space-y-4">
                            {[1, 2, 3].map((book) => (
                                <div key={book} className="flex gap-4">
                                    <Image
                                        src={`/images/s${book}.png`}
                                        alt={`Children's Book ${book}`}
                                        width={60}
                                        height={80}
                                        className="h-auto w-20"
                                    />
                                    <div>
                                        <div className="mb-1 flex">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <Star
                                                    key={star}
                                                    size={12}
                                                    className="fill-yellow-400 text-yellow-400"
                                                />
                                            ))}
                                        </div>
                                        <h4 className="text-sm font-medium">
                                            Children&apos;s Book Title
                                        </h4>
                                        <p className="text-sm font-medium text-[#f26522]">
                                            $35.00
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-4 rounded-md bg-orange-600/90 p-4 text-white">
                            <h4 className="mb-2 font-bold">
                                SIGN UP FOR THE NEWSLETTER
                            </h4>
                            <p className="mb-4 text-sm">
                                Sign up for our newsletter to get up-to-date
                                from us
                            </p>
                            <button className="w-full rounded-md bg-white px-4 py-2 text-sm font-medium text-[#f26522]">
                                SIGN UP
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Categories;
