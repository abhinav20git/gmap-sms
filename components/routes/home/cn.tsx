import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const Cn = () => {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });
    const scale = useTransform(scrollYProgress, [0, 0.8], [3, 2]);

    return (
        <div ref={containerRef} className="flex justify-center items-center h-[50vh]">
            <motion.div style={{ scale }} className="text-4xl font-medium text-red-500 font-fran">
                GMAP PUBLICATIONS
            </motion.div>
        </div>
    );
};

export default Cn;
