import Footer from "@/components/shared/footer";
import Hero from "@/components/routes/home/hero";
// import Highlight from "@/components/routes/home/highlight";
import Banner from "@/components/routes/home/banner";
// import BestSelling from "@/components/routes/home/best-selling";
import Featured from "@/components/routes/home/featured";
// import Special from "@/components/routes/home/special";
import Categories from "@/components/routes/home/categories";
// import Blog from "@/components/routes/home/blog";
import Feedback from "@/components/routes/home/feedback";
import Navbar from "@/components/shared/navbar/header-1";

export default function Home() {
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <Hero />
            <Banner />
            <Featured />
            <Categories />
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
