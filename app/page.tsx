import Image from "next/image";
import Link from "next/link";
import { Star, ChevronRight } from "lucide-react";
import { SiteHeader } from "@/components/shared/navbar";
import { SiteFooter } from "@/components/shared/footer";
import { SiteHeader as Navbar } from "@/components/shared/navbar/header";
import { Button } from "@/components/ui/button";
import ScrollBaseAnimation from "@/components/motion/text-marquee";

export default function Home() {
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            {/* <SiteHeader /> */}

            {/* Hero Section */}
            <section className="bg-teal-500/40 py-20">
                <div className="mx-auto max-w-[85rem] px-4 md:px-6 lg:px-0">
                    <div className="flex flex-col items-center md:flex-row">
                        <div className="space-y-4 py-6 text-center md:w-1/2 md:py-10 md:text-left">
                            <h2 className="text-4xl font-light md:text-5xl">
                                Learn and grow with our books
                            </h2>
                            <h1 className="text-5xl font-bold md:text-6xl">
                                GMAP Publishers
                            </h1>
                            <p className="text-lg text-gray-700">
                                We are a team of experienced educators and
                                authors who are passionate about helping
                                children learn and grow.
                            </p>
                            <Button className="cursor-pointer rounded-full bg-orange-500/90 px-6 py-2 font-medium text-white uppercase hover:bg-orange-600/90">
                                Shop now
                            </Button>
                        </div>
                        <div className="relative md:w-1/2">
                            <Image
                                src="/images/g1.png"
                                alt="Books collection"
                                width={500}
                                height={400}
                                className="h-auto w-full"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Rest of the homepage content remains the same */}
            {/* Top Interesting Section */}
            <section className="bg-white py-12">
                <div className="container mx-auto px-4 md:px-6 lg:px-8">
                    <h2 className="mb-6 text-center text-2xl font-bold">
                        TOP INTERESTING
                    </h2>
                    <p className="mb-8 text-center text-gray-600">
                        Browse the collection of our best selling and top
                        interesting products.
                        <br />
                        You'll definitely find what you are looking for.
                    </p>

                    <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
                        {[
                            "POPULAR",
                            "ONSALE",
                            "FEATURED PRODUCTS",
                            "BEST SELLER",
                            "LATEST",
                        ].map((category, index) => (
                            <div key={index} className="text-center">
                                <button
                                    className={`text-sm font-medium ${index === 0 ? "text-[#f26522]" : "text-gray-600"}`}
                                >
                                    {category}
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-5">
                        {[1, 2, 3, 4, 5].map((book) => (
                            <div key={book} className="group">
                                {book === 1 && (
                                    <div className="absolute z-10 bg-[#f26522] px-2 py-1 text-xs text-white">
                                        SALE
                                    </div>
                                )}
                                <div className="relative mb-3 overflow-hidden">
                                    <Image
                                        src={`/images/s${book}.png`}
                                        alt={`Book ${book}`}
                                        width={200}
                                        height={300}
                                        className="h-auto w-full transition-transform duration-300 group-hover:scale-105"
                                    />
                                </div>
                                <div className="mb-1 flex justify-center">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star
                                            key={star}
                                            size={14}
                                            className="fill-yellow-400 text-yellow-400"
                                        />
                                    ))}
                                </div>
                                <h3 className="mb-1 text-center text-sm font-medium">
                                    Book Title Here
                                </h3>
                                <p className="text-center font-medium text-[#f26522]">
                                    $78.00{" "}
                                    <span className="ml-1 text-xs text-gray-400 line-through">
                                        $80.00
                                    </span>
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Banner */}
            <section className="bg-[#3d2b1f] py-6 text-white">
                <ScrollBaseAnimation
                    delay={500}
                    baseVelocity={-3}
                    clasname="font-normal tracking-wide text-orange-400 leading-[90%] text-3xl"
                >
                    Major Books & Spiritual Triumph (Sale) - SAVE UP TO 30% OFF
                </ScrollBaseAnimation>

                {/* <div className="container mx-auto px-4 md:px-6 lg:px-8">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <h3 className="mr-2 text-lg font-bold">
                                Major Books & Spiritual Triumph (Sale)
                            </h3>
                            <span className="font-bold text-[#f26522]">
                                SAVE UP TO 30% OFF
                            </span>
                        </div>
                        <ChevronRight size={24} />
                    </div>
                </div> */}
            </section>

            {/* Author Best Selling */}
            <section className="bg-gray-100 py-12">
                <div className="max-w-[85rem] mx-auto px-4 md:px-6 lg:px-8">
                    <h2 className="mb-10 text-center text-2xl font-bold">
                        AUTHOR BEST SELLING
                    </h2>

                    <div className="flex flex-col gap-8 md:flex-row">
                        <div className="md:w-1/3">
                            <div className="rounded-md bg-white p-6 shadow-sm">
                                <div className="mb-4 text-center">
                                    <h3 className="text-2xl font-bold text-[#f26522]">
                                        J. K. Rowling
                                    </h3>
                                    <p className="text-sm text-gray-600">
                                        CHILDREN'S BOOKS • ADVENTURE
                                    </p>
                                </div>

                                <p className="mb-4 text-sm text-gray-600">
                                    Considered one of the most widely read and
                                    beloved authors, Rowling is the creator of
                                    the Harry Potter fantasy series, one of the
                                    most popular book and film franchises in
                                    history. Her books have been translated into
                                    over 80 languages, and have sold more than
                                    500 million copies worldwide.
                                </p>

                                <div className="flex justify-center space-x-2">
                                    <button className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-200">
                                        <ChevronRight
                                            size={16}
                                            className="text-gray-600"
                                        />
                                    </button>
                                    <button className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f26522]">
                                        <ChevronRight
                                            size={16}
                                            className="text-white"
                                        />
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="md:w-2/3">
                            <Image
                                src="/images/g5.png"
                                alt="Author"
                                width={600}
                                height={400}
                                className="h-auto w-full rounded-md shadow-sm"
                            />
                        </div>
                    </div>

                    <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
                        {[1, 2, 3, 4].map((book) => (
                            <div key={book} className="group">
                                <div className="relative mb-3 overflow-hidden">
                                    <Image
                                        src={`/images/g${book}.png`}
                                        alt={`Book ${book}`}
                                        width={200}
                                        height={300}
                                        className="h-auto w-full transition-transform duration-300 group-hover:scale-105"
                                    />
                                </div>
                                <h3 className="mb-1 text-center text-sm font-medium">
                                    Book Title Here
                                </h3>
                                <p className="text-center font-medium text-[#f26522]">
                                    $78.00
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Books */}
            <section className="bg-white py-12">
                <div className="container mx-auto px-4 md:px-6 lg:px-8">
                    <h2 className="mb-10 text-center text-2xl font-bold">
                        FEATURED BOOKS
                    </h2>

                    <div className="grid grid-cols-2 gap-6 md:grid-cols-5">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((book) => (
                            <div key={book} className="group">
                                {book === 1 && (
                                    <div className="absolute z-10 bg-[#f26522] px-2 py-1 text-xs text-white">
                                        SALE
                                    </div>
                                )}
                                <div className="relative mb-3 overflow-hidden">
                                    <Image
                                        src={`/placeholder.svg?height=300&width=200&text=Book${book}`}
                                        alt={`Book ${book}`}
                                        width={200}
                                        height={300}
                                        className="h-auto w-full transition-transform duration-300 group-hover:scale-105"
                                    />
                                </div>
                                <div className="mb-1 flex justify-center">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star
                                            key={star}
                                            size={14}
                                            className="fill-yellow-400 text-yellow-400"
                                        />
                                    ))}
                                </div>
                                <h3 className="mb-1 text-center text-sm font-medium">
                                    Book Title Here
                                </h3>
                                <p className="text-center font-medium text-[#f26522]">
                                    $78.00{" "}
                                    <span className="ml-1 text-xs text-gray-400 line-through">
                                        $80.00
                                    </span>
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Special Books */}
            <section className="bg-[#a8dadc] py-12">
                <div className="container mx-auto px-4 md:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                        <div className="flex rounded-md bg-white p-6 shadow-sm">
                            <div className="w-1/3">
                                <Image
                                    src="/placeholder.svg?height=200&width=120&text=Book1"
                                    alt="Book"
                                    width={120}
                                    height={200}
                                    className="h-auto w-full"
                                />
                            </div>
                            <div className="flex w-2/3 flex-col justify-center pl-4">
                                <h3 className="mb-2 text-lg font-bold">
                                    Game of Thrones
                                </h3>
                                <p className="mb-2 text-sm text-gray-600">
                                    George R.R. Martin
                                </p>
                                <p className="font-medium text-[#f26522]">
                                    $78.00
                                </p>
                                <button className="hover:bg-opacity-90 mt-2 w-max rounded-md bg-[#f26522] px-4 py-1 text-sm text-white transition-all">
                                    Shop now
                                </button>
                            </div>
                        </div>

                        <div className="flex rounded-md bg-white p-6 shadow-sm">
                            <div className="w-1/3">
                                <Image
                                    src="/placeholder.svg?height=200&width=120&text=Book2"
                                    alt="Book"
                                    width={120}
                                    height={200}
                                    className="h-auto w-full"
                                />
                            </div>
                            <div className="flex w-2/3 flex-col justify-center pl-4">
                                <h3 className="mb-2 text-lg font-bold">
                                    Beyond the Cover
                                </h3>
                                <p className="mb-2 text-sm text-gray-600">
                                    Author Name
                                </p>
                                <p className="font-medium text-[#f26522]">
                                    $45.00
                                </p>
                                <button className="hover:bg-opacity-90 mt-2 w-max rounded-md bg-[#f26522] px-4 py-1 text-sm text-white transition-all">
                                    Shop now
                                </button>
                            </div>
                        </div>

                        <div className="flex rounded-md bg-white p-6 shadow-sm">
                            <div className="w-1/3">
                                <Image
                                    src="/placeholder.svg?height=200&width=120&text=Book3"
                                    alt="Book"
                                    width={120}
                                    height={200}
                                    className="h-auto w-full"
                                />
                            </div>
                            <div className="flex w-2/3 flex-col justify-center pl-4">
                                <h3 className="mb-2 text-lg font-bold">
                                    Earth's Secrets
                                </h3>
                                <p className="mb-2 text-sm text-gray-600">
                                    Author Name
                                </p>
                                <p className="font-medium text-[#f26522]">
                                    $67.00
                                </p>
                                <button className="hover:bg-opacity-90 mt-2 w-max rounded-md bg-[#f26522] px-4 py-1 text-sm text-white transition-all">
                                    Shop now
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Book Categories */}
            <section className="bg-white py-12">
                <div className="container mx-auto px-4 md:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                        <div>
                            <h3 className="mb-6 flex items-center text-xl font-bold">
                                <span>BOOK</span>
                                <ChevronRight
                                    size={20}
                                    className="ml-2 text-[#f26522]"
                                />
                            </h3>

                            <div className="space-y-4">
                                {[1, 2, 3, 4].map((book) => (
                                    <div key={book} className="flex gap-4">
                                        <Image
                                            src={`/placeholder.svg?height=80&width=60&text=Book${book}`}
                                            alt={`Book ${book}`}
                                            width={60}
                                            height={80}
                                            className="h-auto w-16"
                                        />
                                        <div>
                                            <div className="mb-1 flex">
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <Star
                                                        key={star}
                                                        size={12}
                                                        className="fill-yellow-400 text-yellow-400"
                                                    />
                                                ))}
                                            </div>
                                            <h4 className="text-sm font-medium">
                                                Book Title Here
                                            </h4>
                                            <p className="text-sm font-medium text-[#f26522]">
                                                $78.00
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 className="mb-6 flex items-center text-xl font-bold">
                                <span>AUDIO BOOKS</span>
                                <ChevronRight
                                    size={20}
                                    className="ml-2 text-[#f26522]"
                                />
                            </h3>

                            <div className="space-y-4">
                                {[1, 2, 3, 4].map((book) => (
                                    <div key={book} className="flex gap-4">
                                        <Image
                                            src={`/placeholder.svg?height=80&width=60&text=Audio${book}`}
                                            alt={`Audio Book ${book}`}
                                            width={60}
                                            height={80}
                                            className="h-auto w-16"
                                        />
                                        <div>
                                            <div className="mb-1 flex">
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <Star
                                                        key={star}
                                                        size={12}
                                                        className="fill-yellow-400 text-yellow-400"
                                                    />
                                                ))}
                                            </div>
                                            <h4 className="text-sm font-medium">
                                                Audio Book Title
                                            </h4>
                                            <p className="text-sm font-medium text-[#f26522]">
                                                $45.00
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 className="mb-6 flex items-center text-xl font-bold">
                                <span>CHILDREN'S BOOKS</span>
                                <ChevronRight
                                    size={20}
                                    className="ml-2 text-[#f26522]"
                                />
                            </h3>

                            <div className="space-y-4">
                                {[1, 2, 3].map((book) => (
                                    <div key={book} className="flex gap-4">
                                        <Image
                                            src={`/placeholder.svg?height=80&width=60&text=Kids${book}`}
                                            alt={`Children's Book ${book}`}
                                            width={60}
                                            height={80}
                                            className="h-auto w-16"
                                        />
                                        <div>
                                            <div className="mb-1 flex">
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <Star
                                                        key={star}
                                                        size={12}
                                                        className="fill-yellow-400 text-yellow-400"
                                                    />
                                                ))}
                                            </div>
                                            <h4 className="text-sm font-medium">
                                                Children's Book Title
                                            </h4>
                                            <p className="text-sm font-medium text-[#f26522]">
                                                $35.00
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-4 rounded-md bg-[#f26522] p-4 text-white">
                                <h4 className="mb-2 font-bold">
                                    SIGN UP FOR THE NEWSLETTER
                                </h4>
                                <p className="mb-4 text-sm">
                                    Sign up for our newsletter to get up-to-date
                                    from us
                                </p>
                                <button className="w-full rounded-md bg-white px-4 py-2 text-sm font-medium text-[#f26522]">
                                    SIGN UP
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonial */}
            <section className="bg-[#3d2b1f] py-12 text-white">
                <div className="container mx-auto px-4 text-center md:px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl">
                        <div className="mb-6 font-serif text-4xl">"</div>
                        <p className="mb-6 text-lg">
                            At first, I thought books were boring. But when I
                            started reading your books, I realized that they're
                            actually fun and exciting. I really love the books
                            you sell. Thank you!
                        </p>
                        <div className="flex justify-center space-x-2">
                            <button className="h-3 w-3 rounded-full bg-gray-400"></button>
                            <button className="h-3 w-3 rounded-full bg-[#f26522]"></button>
                            <button className="h-3 w-3 rounded-full bg-gray-400"></button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Blog Section */}
            <section className="bg-white py-12">
                <div className="container mx-auto px-4 md:px-6 lg:px-8">
                    <h2 className="mb-10 text-center text-2xl font-bold">
                        LATEST FROM OUR BLOG
                    </h2>

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                        {[1, 2, 3].map((blog) => (
                            <div key={blog} className="group">
                                <div className="relative mb-4 overflow-hidden">
                                    <Image
                                        src={`/placeholder.svg?height=200&width=400&text=Blog${blog}`}
                                        alt={`Blog ${blog}`}
                                        width={400}
                                        height={200}
                                        className="h-auto w-full transition-transform duration-300 group-hover:scale-105"
                                    />
                                </div>
                                <h3 className="mb-2 text-lg font-bold">
                                    Non hendrerit adipiscing diam
                                </h3>
                                <p className="mb-3 text-sm text-gray-600">
                                    Lorem ipsum dolor sit amet, consectetur
                                    adipiscing elit. Sed do eiusmod tempor
                                    incididunt ut labore et dolore magna aliqua.
                                </p>
                                <Link
                                    href="/blog"
                                    className="text-sm font-medium text-[#f26522]"
                                >
                                    READ MORE
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <SiteFooter />
        </div>
    );
}
