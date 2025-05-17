import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    /* config options here */
    images: {
        remotePatterns: [
            {
                hostname: "res.cloudinary.com",
            },
        ],
        domains: ['img.youtube.com'],
    },
};

export default nextConfig;
