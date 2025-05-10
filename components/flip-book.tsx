"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function FlipBook() {
    const bookRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const initFlipBook = () => {
            const elBook = bookRef.current;
            if (!elBook) return;

            // Set initial state (book closed)
            elBook.style.setProperty("--c", "0");

            // Open book after 1 second
            setTimeout(() => {
                elBook.style.setProperty("--c", "1");
            }, 1000);

            // Add click handlers to pages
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
                        <h1>GMAP Publication</h1>
                        <p>
                            Educational Excellence
                            <br />
                            Since 2000
                        </p>
                    </div>
                    <div className="back">
                        <h2>Quality Education</h2>
                        <p>
                            Providing comprehensive educational resources for
                            students from Kindergarten to Grade 12.
                        </p>
                    </div>
                </div>

                <div className="page">
                    <div className="front">
                        <h2>Mathematics</h2>
                        <p>
                            Our mathematics textbooks are designed to build
                            strong foundations and develop problem-solving
                            skills through engaging content and practical
                            examples.
                        </p>
                    </div>
                    <div className="back">
                        <Image
                            src="/images/i1.jpg"
                            alt="Mathematics"
                            width={600}
                            height={600}
                            className="page-image"
                        />
                    </div>
                </div>

                <div className="page">
                    <div className="front">
                        <h2>Science</h2>
                        <p>
                            Discover the wonders of science through our
                            comprehensive textbooks featuring experiments,
                            illustrations, and engaging content that makes
                            learning fun and effective.
                        </p>
                    </div>
                    <div className="back">
                        <p>
                            Our science books cover physics, chemistry, biology,
                            and environmental science with age-appropriate
                            content for each grade level.
                        </p>
                    </div>
                </div>

                <div className="page">
                    <div className="front">
                        <h2>Language Arts</h2>
                        <p>
                            Develop strong reading, writing, and communication
                            skills with our language arts curriculum that
                            includes literature, grammar, vocabulary, and
                            creative writing.
                        </p>
                    </div>
                    <div className="back">
                        <Image
                            src="/images/i2.jpg"
                            alt="Language Arts"
                            width={600}
                            height={600}
                            className="page-image"
                        />
                    </div>
                </div>

                <div className="page">
                    <div className="front">
                        <h2>Social Studies</h2>
                        <p>
                            Explore history, geography, civics, and cultures
                            through our engaging social studies textbooks that
                            help students understand the world around them.
                        </p>
                    </div>
                    <div className="back">
                        <p>
                            Our books are written by experienced educators and
                            subject matter experts to ensure accuracy,
                            relevance, and engaging content.
                        </p>
                    </div>
                </div>

                <div className="page">
                    <div className="front">
                        <Image
                            src="/images/i3.jpg"
                            alt="GMAP Books"
                            width={600}
                            height={600}
                            className="page-image"
                        />
                    </div>
                    <div className="back cover">
                        <h3>Contact Us</h3>
                        <p>
                            Email: gmappublication@gmail.com
                            <br />
                            Phone: +91 89237823423
                            <br />
                            Address: 734, Kasba Peth, Pune Maharashtra, 411011
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
