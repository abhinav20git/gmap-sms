import ScrollBaseAnimation from "@/components/motion/text-marquee";
import { Cannabis } from "lucide-react";
import React from "react";

const Banner = () => {
    return (
        <section className="bg-[#3d2b1f] py-6 text-white">
            <ScrollBaseAnimation
                delay={500}
                baseVelocity={-3}
                clasname="font-normal tracking-wide text-white leading-[90%] text-2xl"
            >
                <div className="flex items-center gap-10">
                    <div>15,254 total books</div>
                    <Cannabis />
                    <div>1,258 authors</div>
                    <Cannabis />
                    <div>20,898 books sold</div>
                    <Cannabis />
                    <div>97% happy customer</div>
                    <Cannabis />
                </div>
            </ScrollBaseAnimation>
        </section>
    );
};

export default Banner;
