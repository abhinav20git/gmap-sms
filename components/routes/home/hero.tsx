import { Button } from "@/components/ui/button";
import Image from "next/image";
import React from "react";

const Hero = () => {
    return (
        <section className="bg-teal-600/40 py-20">
            <div className="mx-auto xl:max-w-[85rem] px-4 md:px-6 lg:px-4">
                <div className="flex flex-col items-center md:flex-row">
                    <div className="space-y-4 py-6 text-center md:w-1/2 md:py-10 md:text-left">
                        <h2 className="text-4xl font-light md:text-5xl">
                            Learn and grow with our books
                        </h2>
                        <h1 className="text-5xl font-bold md:text-6xl">
                            GMAP Publishers
                        </h1>
                        <p className="text-lg text-gray-700">
                            We are a team of experienced educators and authors
                            who are passionate about helping children learn and
                            grow.
                        </p>
                        <Button className="cursor-pointer rounded-full bg-orange-500/90 px-6 py-2 font-medium text-white uppercase hover:bg-orange-600/90">
                            Shop now
                        </Button>
                    </div>
                    <div className="relative md:w-1/2">
                        <Image
                            src="/images/g1.png"
                            alt="Books collection"
                            width={500}
                            height={400}
                            className="h-auto w-full"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
