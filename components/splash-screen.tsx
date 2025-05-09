"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { TextScramble } from "@/components/motion/text-scramble";
export function SplashScreen() {
    const [progress, setProgress] = useState(0);
    const [matrixText, setMatrixText] = useState("");
    const [isComplete, setIsComplete] = useState(false);

    useEffect(() => {
        const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#@%";
        const matrixInterval = setInterval(() => {
            const randomText = Array(8)
                .fill(0)
                .map(() =>
                    characters.charAt(
                        Math.floor(Math.random() * characters.length),
                    ),
                )
                .join("");
            setMatrixText(randomText);
        }, 50);

        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    clearInterval(matrixInterval);
                    setTimeout(() => setIsComplete(true), 500);
                    return 100;
                }
                return prev + 1;
            });
        }, 30);

        return () => {
            clearInterval(interval);
            clearInterval(matrixInterval);
        };
    }, []);

    return ( // da
        <div
            className={cn(
                "fixed inset-0 z-[60] flex flex-col items-center justify-center bg-black transition-opacity duration-500",
                isComplete ? "pointer-events-none opacity-0" : "opacity-100",
            )}
        >
            <div className="relative mb-0 h-48 w-48">
                <Image
                    src="/images/gmap-logo.png"
                    alt="SDFM 2520"
                    fill
                    className="object-contain"
                    priority
                />
            </div>

            <TextScramble
                duration={2}
                className="font-mono text-xl text-white uppercase"
            >
                Welcome to GMAP Publications
            </TextScramble>

            <div className="my-4 h-6 font-mono text-white">{`LOADING_SYSTEM: ${matrixText}`}</div>

            <div className="bg-dark-400 h-1 w-64 overflow-hidden rounded-full">
                <div
                    className="h-full bg-white transition-all duration-100 ease-out"
                    style={{ width: `${progress}%` }}
                />
            </div>

            <div className="mt-2 font-mono text-sm text-white">{`${progress}%`}</div>
        </div>
    );
}
