"use client";
import { useEffect } from "react";
import Lenis from "lenis";

import Footer from "@/components/shared/footer";
import Hero from "@/components/routes/home/hero";
// import Highlight from "@/components/routes/home/highlight";
// import BestSelling from "@/components/routes/home/best-selling";
import Featured from "@/components/routes/home/featured";
// import Special from "@/components/routes/home/special";
import Categories from "@/components/routes/home/categories";
// import Blog from "@/components/routes/home/blog";
import Feedback from "@/components/routes/home/feedback";
import Navbar from "@/components/shared/navbar/header-1";
import Grid from "@/components/routes/home/grid";
import CategorySection from "@/components/routes/home/cat";
import Cn from "@/components/routes/home/cn";
export default function Home() {
    useEffect(() => {
        const lenis = new Lenis();

        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);
    }, []);

    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <Hero />
            <Grid />
            <Cn />
            <Featured />
            <Categories />
            <CategorySection />
            <Feedback />
            <Footer />
            {/* <Highlight />
            <BestSelling />
            <Special />
            
            
            <Blog />
            <SiteFooter /> */}
        </div>
    );
}
