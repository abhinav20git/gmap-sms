import React from "react";

const Feedback = () => {
    return (
        <section className="bg-[#3d2b1f] py-12 text-white">
            <div className="container mx-auto px-4 text-center md:px-6 lg:px-8">
                <div className="mx-auto max-w-3xl">
                    <div className="mb-6 font-serif text-4xl">&quot;</div>
                    <p className="mb-6 text-lg">
                        At first, I thought books were boring. But when I
                        started reading your books, I realized that they&apos;re
                        actually fun and exciting. I really love the books you
                        sell. Thank you!
                    </p>
                    <div className="flex justify-center space-x-2">
                        <button className="h-3 w-3 rounded-full bg-gray-400"></button>
                        <button className="h-3 w-3 rounded-full bg-[#f26522]"></button>
                        <button className="h-3 w-3 rounded-full bg-gray-400"></button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Feedback;
