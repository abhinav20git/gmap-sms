import ScrollBaseAnimation from "@/components/motion/text-marquee";
import React from "react";

const Banner = () => {
    return (
        <section className="bg-[#3d2b1f] py-6 text-white">
            <ScrollBaseAnimation
                delay={500}
                baseVelocity={-3}
                clasname="font-normal tracking-wide text-orange-400 leading-[90%] text-3xl"
            >
                Major Books & Spiritual Triumph (Sale) - SAVE UP TO 30% OFF
            </ScrollBaseAnimation>
        </section>
    );
};

export default Banner;
