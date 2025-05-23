"use client";

import type React from "react";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SeriesSection {
    id: string;
    icon: React.ReactNode;
    title: string;
    content: React.ReactNode;
    color: string;
}

interface AnimatedSeriesSectionProps {
    sections: SeriesSection[];
}

export default function AnimatedSeriesSection({
    sections,
}: AnimatedSeriesSectionProps) {
    const [activeSection, setActiveSection] = useState(0);
    const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

    const scrollToSection = (index: number) => {
        setActiveSection(index);
        sectionRefs.current[index]?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    return (
        <div className="relative">
            {/* Animated side navigation */}
            <div className="fixed top-1/2 left-8 z-30 hidden -translate-y-1/2 transform lg:block">
                <div className="flex flex-col space-y-6">
                    {sections.map((section, index) => (
                        <motion.button
                            key={section.id}
                            onClick={() => scrollToSection(index)}
                            className={`flex items-center space-x-3 ${
                                activeSection === index
                                    ? "opacity-100"
                                    : "opacity-50"
                            } transition-opacity duration-300 hover:opacity-100`}
                            whileHover={{ x: 5 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <div
                                className={`flex h-12 w-12 items-center justify-center rounded-full ${
                                    activeSection === index
                                        ? "bg-" + section.color
                                        : "bg-gray-200"
                                }`}
                            >
                                {section.icon}
                            </div>
                            {activeSection === index && (
                                <motion.span
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="font-medium text-white"
                                >
                                    {section.title}
                                </motion.span>
                            )}
                        </motion.button>
                    ))}
                </div>
            </div>

            {/* Mobile navigation */}
            <div className="scrollbar-hide sticky top-0 z-30 overflow-x-auto bg-[#1A202C] py-4 lg:hidden">
                <div className="flex space-x-4 px-4">
                    {sections.map((section, index) => (
                        <button
                            key={section.id}
                            onClick={() => scrollToSection(index)}
                            className={`flex-shrink-0 rounded-full px-4 py-2 ${
                                activeSection === index
                                    ? "bg-" + section.color + " text-white"
                                    : "bg-gray-700 text-gray-300"
                            }`}
                        >
                            <span className="text-sm whitespace-nowrap">
                                {section.title}
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Content sections */}
            <div className="space-y-32 py-16">
                {sections.map((section, index) => {
                    const isEven = index % 2 === 0;

                    return (
                        <div
                            key={section.id}
                            ref={(el) => {
                            sectionRefs.current[index] = el;
}}
                            className="scroll-mt-24"
                        >
                            <SectionContent
                                section={section}
                                isEven={isEven}
                                index={index}
                                isActive={activeSection === index}
                                setActiveSection={setActiveSection}
                                 scrollToSection={scrollToSection}
                            />
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

interface SectionContentProps {
    section: SeriesSection;
    isEven: boolean;
    index: number;
    isActive: boolean;
    setActiveSection: (index: number) => void;
     scrollToSection: (index: number) => void
}

function SectionContent({
    section,
    isEven,
    index,
    isActive,
    setActiveSection,
    scrollToSection,
}: SectionContentProps) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { amount: 0.3, once: false });

    // When this section comes into view, update the active section
    if (isInView && !isActive) {
        setActiveSection(index);
    }

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.3 }}
            className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} items-center gap-12 justify-center`}
        >
            {/* Section indicator */}
           <div className="relative w-[450px] h-[450px]">
                <motion.div
                    initial={{
                        opacity: 0,
                        scale: 0.8,
                        rotate: isEven ? -5 : 5,
                    }}
                    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                    className={`aspect-square w-[450px] h-[450px] overflow-hidden rounded-2xl border-8 shadow-2xl border-${section.color}`}
                >
                    <div
                        className={`h-full w-full bg-${section.color} flex items-center justify-center p-12`}
                    >
                        <motion.div
                            initial={{ scale: 0.8 }}
                            whileInView={{ scale: 1 }}
                            transition={{
                                duration: 0.5,
                                delay: 0.4,
                                type: "spring",
                                stiffness: 200,
                            }}
                            viewport={{ once: true }}
                            className="text-white"
                        >
                            <div className="text-center">
                                <div className="mb-6 text-9xl">
                                    {section.icon}
                                </div>
                                <h3 className="text-3xl font-bold">
                                    {section.title}
                                </h3>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Decorative elements */}
                <motion.div
                    initial={{ opacity: 0, x: isEven ? -20 : 20, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                    viewport={{ once: true }}
                    className={`absolute ${isEven ? "-right-10" :"-left-10" } -bottom-10 z-10 flex h-24 w-24 items-center justify-center rounded-full bg-white shadow-xl`}

                >
                    <div
                        className={`h-16 w-16 rounded-full bg-${section.color} flex items-center justify-center`}
                    >
                        {section.icon}
                    </div>
                </motion.div>
            </div>

            {/* Content */}
            <motion.div
                initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="w-full lg:w-3/5"
            >
                <div className="relative rounded-xl bg-white p-8 shadow-xl">
                    {/* Corner accent */}
                    <div
                        className={`absolute top-0 ${isEven ? "right-0" : "left-0"} h-24 w-24 overflow-hidden`}
                    >
                        <div
                            className={`absolute top-0 ${isEven ? "right-0" : "left-0"} h-12 w-12 bg-${section.color} translate-x-1/2 -translate-y-1/2 rotate-45 transform`}
                        ></div>
                    </div>

                    {section.content}

                    {index < 3 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.8 }}
                            viewport={{ once: true }}
                            className="mt-8 flex justify-end"
                        >
                            <Button
                                onClick={() => scrollToSection(index + 1)}
                                className={`bg-${section.color} hover:bg-opacity-90`}
                            >
                                Next Section{" "}
                                <ChevronRight className="ml-2 h-4 w-4" />
                            </Button>
                        </motion.div>
                    )}
                </div>
            </motion.div>
        </motion.div>
    );
}
