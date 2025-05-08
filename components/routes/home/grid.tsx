"use client";
import React from "react";
import Image from "next/image";
import { ContainerScroll } from "@/components/motion/container-scroll";
import Banner from "./banner";

export default function Grid() {
    return (
        <>
            <section className="pt-20 pb-32">
                <div>
                    <ContainerScroll
                        titleComponent={
                            <>
                                <h1 className="font-fran text-4xl font-medium text-black">
                                    Unleash the power of <br />
                                    <span className="mt-1 text-4xl leading-none font-medium md:text-[6rem]">
                                        Our Wide collection of books
                                    </span>
                                </h1>
                            </>
                        }
                    >
                        <div className="mx-auto grid w-full max-w-full grid-cols-4 items-center gap-4">
                            <div>
                                <Image
                                    src="/images/s1.png"
                                    alt="Image 1"
                                    width={1920}
                                    height={1080}
                                    className="w-full"
                                />
                            </div>
                            <div>
                                <Image
                                    src="/images/s2.png"
                                    alt="Image 1"
                                    width={1920}
                                    height={1080}
                                    className="w-full"
                                />
                                <Image
                                    src="/images/s3.png"
                                    alt="Image 1"
                                    width={1920}
                                    height={1080}
                                    className="w-full"
                                />
                            </div>
                            <div>
                                <Image
                                    src="/images/s4.png"
                                    alt="Image 1"
                                    width={1920}
                                    height={1080}
                                    className="w-full"
                                />
                            </div>
                            <div className="space-y-4">
                                <Image
                                    src="/images/s5.png"
                                    alt="Image 1"
                                    width={1920}
                                    height={1080}
                                    className="w-full"
                                />
                                <Image
                                    src="/images/s1.png"
                                    alt="Image 1"
                                    width={1920}
                                    height={1080}
                                    className="w-full"
                                />
                            </div>
                        </div>
                    </ContainerScroll>
                </div>
            </section>
            <Banner />
        </>
    );
}
