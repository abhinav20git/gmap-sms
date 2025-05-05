import Image from "next/image";
import React from "react";

const Special = () => {
    return (
        <section className="bg-teal-500/40 py-20">
            <div className="mx-auto max-w-[85rem] px-4 md:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    <div className="flex rounded-md bg-white p-6 shadow-sm">
                        <div className="w-1/2">
                            <Image
                                src="/images/s1.png"
                                alt="Book"
                                width={120}
                                height={200}
                                className="h-auto w-full"
                            />
                        </div>
                        <div className="flex w-2/3 flex-col justify-center pl-4">
                            <h3 className="mb-2 text-lg font-semibold">
                                Game of Thrones
                            </h3>
                            <p className="mb-2 text-sm text-gray-600">
                                George R.R. Martin
                            </p>
                            <p className="font-medium text-[#f26522]">$78.00</p>
                            <button className="hover:bg-opacity-90 mt-2 w-max rounded-md bg-[#f26522] px-4 py-1 text-sm text-white transition-all">
                                Shop now
                            </button>
                        </div>
                    </div>

                    <div className="flex rounded-md bg-white p-6 shadow-sm">
                        <div className="w-1/2">
                            <Image
                                src="/images/s2.png"
                                alt="Book"
                                width={120}
                                height={200}
                                className="h-auto w-full"
                            />
                        </div>
                        <div className="flex w-2/3 flex-col justify-center pl-4">
                            <h3 className="mb-2 text-lg font-semibold">
                                Beyond the Cover
                            </h3>
                            <p className="mb-2 text-sm text-gray-600">
                                Author Name
                            </p>
                            <p className="font-medium text-[#f26522]">$45.00</p>
                            <button className="hover:bg-opacity-90 mt-2 w-max rounded-md bg-[#f26522] px-4 py-1 text-sm text-white transition-all">
                                Shop now
                            </button>
                        </div>
                    </div>

                    <div className="flex rounded-md bg-white p-6 shadow-sm">
                        <div className="w-1/2">
                            <Image
                                src="/images/s3.png"
                                alt="Book"
                                width={120}
                                height={200}
                                className="h-auto w-full"
                            />
                        </div>
                        <div className="flex w-2/3 flex-col justify-center pl-4">
                            <h3 className="mb-2 text-lg font-semibold">
                                Earth&apos;s Secrets
                            </h3>
                            <p className="mb-2 text-sm text-gray-600">
                                Author Name
                            </p>
                            <p className="font-medium text-[#f26522]">$67.00</p>
                            <button className="hover:bg-opacity-90 mt-2 w-max rounded-md bg-[#f26522] px-4 py-1 text-sm text-white transition-all">
                                Shop now
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Special;
