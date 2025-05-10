import type { Metadata } from "next";
import "./globals.css";
// import { SplashScreen } from "@/components/splash-screen";

export const metadata: Metadata = {
    title: "GMAP Publications",
    description: "Gmap Publication specializes in fostering Divergent Thinking, a creative process that generates multiple innovative ideas to solve problems.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`antialiased`}>
                {/* <SplashScreen/> */}
                {children}
            </body>
        </html>
    );
}
