"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function FlipBook() {
    const bookRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const initFlipBook = () => {
            const elBook = bookRef.current;
            if (!elBook) return;

            elBook.style.setProperty("--c", "0");

            setTimeout(() => {
                elBook.style.setProperty("--c", "1");
            }, 1000);

            elBook.querySelectorAll(".page").forEach((page, idx) => {
                page.setAttribute("style", `--i: ${idx}`);
                page.addEventListener("click", (evt) => {
                    const target = evt.target as HTMLElement;
                    if (target.closest("a")) return;
                    const curr = target.closest(".back") ? idx : idx + 1;
                    elBook.style.setProperty("--c", curr.toString());
                });
            });
        };

        initFlipBook();
    }, []);

    return (
        <div className="book-container">
            <div ref={bookRef} className="book">
                <div className="page">
                    <div className="front cover">
                        <Image
                            src="/images/flipbook1.jpg"
                            alt="Cover Front"
                            width={600}
                            height={600}
                            className="page-image"
                        />
                    </div>
                    <div className="back">
                        <Image
                            src="/images/flipbook2.jpg"
                            alt="Cover Back"
                            width={600}
                            height={600}
                            className="page-image"
                        />
                    </div>
                </div>

                <div className="page">
                    <div className="front">
                        <Image
                            src="/images/flipbook3.jpg"
                            alt="Math Book Page"
                            width={600}
                            height={600}
                            className="page-image"
                        />
                    </div>
                    <div className="back">
                        <Image
                            src="/images/flipbook4.jpg"
                            alt="Language Arts Page"
                            width={600}
                            height={600}
                            className="page-image"
                        />
                    </div>
                </div>

                <div className="page">
                    <div className="front">
                        <Image
                            src="/images/flipbook5.jpg"
                            alt="Science Page"
                            width={600}
                            height={600}
                            className="page-image"
                        />
                    </div>
                    <div className="back">
                        <Image
                            src="/images/flipbook6.jpg"
                            alt="Social Studies Page"
                            width={600}
                            height={600}
                            className="page-image"
                        />
                    </div>
                </div>

                <div className="page">
                    <div className="front">
                        <Image
                            src="/images/flipbook7.jpg"
                            alt="More Content"
                            width={600}
                            height={600}
                            className="page-image"
                        />
                    </div>
                    <div className="back cover">
                        <Image
                            src="/images/flipbook8.jpg"
                            alt="Back Cover"
                            width={600}
                            height={600}
                            className="page-image"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
