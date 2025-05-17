"use client";

import Image from "next/image";
import {
    BookOpen,
    Download,
    ExternalLink,
    User,
    Award,
    BookText,
    GraduationCap,
    Monitor,
    ListChecks,
    Zap,
    FlaskConical,
    Smartphone,
    Activity,
    Type,
    FileText,
    Globe,
} from "lucide-react";
import EnhancedCategoryHero from "@/components/enhanced-category-hero";
import AnimatedBookGrid from "@/components/animated-book-grid";
import AnimatedSeriesSection from "@/components/animated-series-section";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

interface Book {
    id: number;
    title: string;
    grade: string;
    description: string;
    coverImage: string;
    price: string;
    category: string;
}

const videoSources: Record<string, string> = {
    "art-craft": "6QDvQouxwVA",
    computer: "vmhd2ezFpHE",
    marathi: "XHOmBV4js_E",
    kids: "XHOmBV4js_E",
    integrated: "XHOmBV4js_E",
    jigyasa: "XHOmBV4js_E",
};
export default function BooksCategoryPage() {
    const params = useParams();
    const category = params.category as string;
    const seriesSections = [
        {
            id: "author",
            icon: <User className="h-10 w-10 text-red-500" />,
            title: "About The Author",
            color: "red-500",
            content: (
                <div className="space-y-6 rounded-xl p-6 shadow-lg">
                    {category === "art-craft" && (
                        <div className="flex flex-col items-start gap-8 md:flex-row">
                            <div className="relative aspect-square w-full max-w-[300px] overflow-hidden rounded-xl border-4 border-red-500 shadow-md md:w-1/3">
                                <Image
                                    src="/images/p1.jpg"
                                    alt="Anjali Kamat"
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            <div className="space-y-4 text-gray-800 md:w-2/3">
                                <h2 className="text-3xl font-bold text-red-600 md:text-4xl">
                                    Anjali Kamat
                                </h2>
                                <h3 className="text-lg font-medium text-gray-600">
                                    Visual Arts and Montessori Teacher
                                </h3>

                                <p>
                                    Anjali Kamat is a multifaceted personality
                                    with ace skills in everything she aligns
                                    with. She has been an exceptional Visual
                                    Arts and Montessori Teacher.
                                </p>
                                <p>
                                    As a creative designer, she has worked on
                                    numerous academic books and learning
                                    materials that elevate the academic journey
                                    of students.
                                </p>

                                <div className="rounded-md border-l-4 border-red-400 bg-red-50 p-4 text-sm text-gray-700 italic">
                                    "Her progressive tenure at Sharada Mandir
                                    (Goa), DAV Public School, and Indus
                                    International School established her as one
                                    of the most admired mentors in the field."
                                </div>

                                <p>
                                    A Workshop Facilitator for WOW Waste to
                                    Wealth programs, she has traveled
                                    extensively, sharing her skills and
                                    knowledge both locally and internationally.
                                </p>
                            </div>
                        </div>
                    )}
                    {category === "computer" && (
                        <div className="flex flex-col items-start gap-8 md:flex-row">
                            <div className="relative aspect-square w-full max-w-[300px] overflow-hidden rounded-xl border-4 border-red-500 shadow-md md:w-1/3">
                                <Image
                                    src="/images/p1.jpg"
                                    alt="Anjali Kamat"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="space-y-4 text-gray-800 md:w-2/3">
                                <h2 className="text-3xl font-bold text-red-600 md:text-4xl">
                                    Paresha
                                </h2>
                                <h3 className="text-lg font-medium text-gray-600">
                                    Corporate Trainer and IT Educator
                                </h3>

                                <p>
                                    Paresha is a talented person who creates an
                                    energetic surrounding in her presence.
                                </p>
                                <p>
                                    Her dynamism in the workplace, training
                                    centers, and corporate workshops makes her
                                    an outstanding person.
                                </p>
                                <p>
                                    She has over 13 years of experience in her
                                    field and has taught more than 1000 students
                                    throughout her career.
                                </p>

                                <div className="rounded-md border-l-4 border-red-400 bg-red-50 p-4 text-sm text-gray-700 italic">
                                    "She voluntarily taught computer skills to
                                    mute and deaf children at the Maharashtra
                                    Fellowship for Deaf—a testament to her
                                    compassion and commitment."
                                </div>

                                <p>
                                    Paresha conducts training and online
                                    corporate workshops for students both across
                                    the country and overseas.
                                </p>
                                <p>
                                    She has led programming workshops in reputed
                                    engineering institutions such as Sinhagad
                                    College of Engineering and Cummins College
                                    of Engineering, Pune.
                                </p>
                                <p>
                                    She has also served as an examiner at
                                    Vishwakarma Institute of Technology, Pune,
                                    reviewing undergraduate engineering
                                    projects. In addition, she has completed
                                    content writing assignments for corporate
                                    clients.
                                </p>
                                <p>
                                    She was designated as a Subject Matter
                                    Expert at a private Computer Training
                                    Institute, where she facilitated technical
                                    workshops, full-time courses, and
                                    performance evaluations.
                                </p>
                                <p>
                                    Currently, she is the proprietor of Gyan Box
                                    IT Training and Services. She teaches
                                    custom-designed private courses and handles
                                    software and web design projects for clients
                                    nationwide. Her dedication to producing
                                    updated and high-quality technical content
                                    is highly applauded.
                                </p>
                            </div>
                        </div>
                    )}
                    {category === "marathi" && (
                        <>
                            <div className="mb-12 flex flex-col items-start gap-8 md:flex-row">
                                <div className="relative aspect-square w-full max-w-[300px] overflow-hidden rounded-xl border-4 border-red-500 shadow-md md:w-1/3">
                                    <Image
                                        src="/images/p1.jpg"
                                        alt="दीपिका मोरे"
                                        fill
                                        className="object-cover"
                                    />
                                </div>

                                <div className="space-y-4 text-gray-800 md:w-2/3">
                                    <h2 className="text-3xl font-bold text-red-600 md:text-4xl">
                                        दीपिका मोरे
                                    </h2>
                                    <h3 className="text-lg font-medium text-gray-600">
                                        मराठी विषय शिक्षिका
                                    </h3>
                                    <p>
                                        दीपिका मोरे या शिक्षण क्षेत्रात गेली दहा
                                        वर्षे सतत कार्यरत आहेत. मराठी विषयाचे
                                        बी.ए. केल्यानंतर काही नामांकित
                                        शाळांमध्ये मराठी विषयाचे अध्यापन केले
                                        आहे.
                                    </p>
                                    <p>
                                        कस्तुरी मराठी पाठ्यपुस्तकांच्या
                                        संकलनाच्या कामात त्यांचा मोलाचा वाटा
                                        आहे.
                                    </p>
                                    <p>
                                        मुलांच्या मानसशास्त्रीय आणि सर्वांगीण
                                        विकासाच्या दृष्टीने त्यांचे हरहुन्नरी
                                        व्यक्तिमत्त्व नेहमीच हिरिरीने कार्य
                                        करते.
                                    </p>
                                </div>
                            </div>
                            <div className="mb-12 flex flex-col items-start gap-8 md:flex-row-reverse">
                                <div className="relative aspect-square w-full max-w-[300px] overflow-hidden rounded-xl border-4 border-red-500 shadow-md md:w-1/3">
                                    <Image
                                        src="/images/p2.jpg"
                                        alt="डॉ. गौरी कदम"
                                        fill
                                        className="object-cover"
                                    />
                                </div>

                                <div className="space-y-4 text-gray-800 md:w-2/3">
                                    <h2 className="text-3xl font-bold text-red-600 md:text-4xl">
                                        डॉ. गौरी कदम (लकुडे)
                                    </h2>
                                    <h3 className="text-lg font-medium text-gray-600">
                                        सहाय्यक प्राध्यापक, मराठी
                                    </h3>
                                    <p>
                                        डॉ. गौरी कदम या शिक्षण क्षेत्रात गेली १५
                                        वर्षे कार्यरत आहेत. त्यांनी मराठी विषयात
                                        एम.ए., एम.फिल., एम.एस.फिल. आणि पीएच.डी.
                                        केली आहे.
                                    </p>
                                    <p>
                                        सध्या JSPM च्या पती शिवाजी आर्ट्स,
                                        कॉमर्स आणि सायन्स कॉलेज, पुणे येथे
                                        सहाय्यक प्राध्यापक म्हणून कार्यरत आहेत.
                                    </p>
                                    <p>
                                        यांना मराठी साहित्य, भाषिक बारकावे आणि
                                        सांस्कृतिक संदर्भांची सखोल माहिती आहे.
                                        त्यांनी भरजरी संशोधन कार्य केले असून,
                                        गंभीर विचार व मूल्यांतर्लक्ष योगदान
                                        देण्याची क्षमता आहे.
                                    </p>
                                    <p>
                                        कस्तुरी मराठी पुस्तक लेखनाकरता त्यांना
                                        राजमाता सुप्रिया राजे भोसले सूची गौरव
                                        पुरस्काराने सन्मानित करण्यात आले आहे.
                                    </p>
                                </div>
                            </div>
                            <div className="mb-12 flex flex-col items-start gap-8 md:flex-row">
                                <div className="relative aspect-square w-full max-w-[300px] overflow-hidden rounded-xl border-4 border-red-500 shadow-md md:w-1/3">
                                    <Image
                                        src="/images/p3.jpg"
                                        alt="मोनाली शिरडे"
                                        fill
                                        className="object-cover"
                                    />
                                </div>

                                <div className="space-y-4 text-gray-800 md:w-2/3">
                                    <h2 className="text-3xl font-bold text-red-600 md:text-4xl">
                                        मोनाली शिरडे
                                    </h2>
                                    <h3 className="text-lg font-medium text-gray-600">
                                        मध्याध्यापिका, मराठी
                                    </h3>
                                    <p>
                                        मोनाली शिरडे या शिक्षण क्षेत्रात गेली
                                        बारा वर्षे कार्यरत आहेत. त्यांनी डीएस
                                        स्कूल व हेराहेरा विद्यालयात
                                        मध्याध्यापिकेचे काम केले आहे.
                                    </p>
                                    <p>
                                        त्यांच्याकडे जड संकल्पना सहज समजावून
                                        सांगण्याची क्षमता आणि मराठी भाषेचे सखोल
                                        ज्ञान आहे.
                                    </p>
                                    <p>
                                        विद्यार्थ्यांना आनंद देणारी आकर्षक
                                        लेखनशैली हे त्यांचे वैशिष्ट्य आहे.
                                    </p>
                                </div>
                            </div>{" "}
                        </>
                    )}
                    {(category === "integrated" ||
                        category === "kids" ||
                        category === "jigyasa") && (
                        <div className="flex flex-col items-start gap-8 md:flex-row">
                            <div className="relative aspect-square w-full max-w-[300px] overflow-hidden rounded-xl border-4 border-red-500 shadow-md md:w-1/3">
                                <Image
                                    src="/images/p1.jpg"
                                    alt="Mrs Jayshree Venkatraman"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="space-y-4 text-gray-800 md:w-2/3">
                                <h2 className="text-3xl font-bold text-red-600 md:text-4xl">
                                    Mrs Jayshree Venkatraman
                                </h2>
                                <h3 className="text-lg font-medium text-gray-600">
                                    Veteran Educationist from Pune
                                </h3>

                                <p>
                                    She has contributed to the field of
                                    education for over 30 years.
                                </p>
                                <p>
                                    She has worked with varied Education Boards
                                    across varied roles.
                                </p>
                                <p>
                                    She is currently the Principal of SNBP
                                    International School in Pune.
                                </p>

                                <div className="rounded-md border-l-4 border-red-400 bg-red-50 p-4 text-sm text-gray-700 italic">
                                    "She was invited twice to UK and once to
                                    Dubai in recognition to her leadership role
                                    that she anchored in leading schools of the
                                    city."
                                </div>

                                <p>
                                    She has been invited twice by Times of India
                                    to be their Guest Editor for their NIE
                                    Newspaper.
                                </p>
                                <p>
                                    She has contributed to the course content of
                                    Education Management of the Hyderabad
                                    University.
                                </p>
                                <p>
                                    She holds a graduate degree in Science and
                                    Education and a post graduate degree in
                                    English and Management. She also holds a
                                    diploma in Hindustani Classical Music.
                                </p>
                                <p>
                                    She has been a passionate educator who
                                    constantly ruminates over her work through
                                    her poems.
                                </p>
                                <p>
                                    She dabbles in poetic verses which reflect
                                    her passion and commitment to school
                                    education.
                                </p>
                                <p>
                                    She is a great prator and a motivational
                                    speaker. The book, Ananda an integrated
                                    course book series " – A navigator to your
                                    own true self is a maiden attempt by her and
                                    she aspires to pen many more books in
                                    future.
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            ),
        },

        {
            id: "series",
            icon: <BookText className="h-10 w-10" />,
            title: "About The Series",
            color: "yellow-500",
            content: (() => {
                if (category === "art-craft") {
                    return (
                        <div className="space-y-6">
                            <h3 className="mb-4 text-2xl font-bold text-gray-900">
                                GMAP Art and Craft Series
                            </h3>
                            <p className="leading-relaxed text-gray-700">
                                The <strong>GMAP Art and Craft Series</strong>{" "}
                                is thoughtfully curated to nurture creativity,
                                cognitive development, and emotional expression
                                in children. Through imaginative activities and
                                hands-on experiences, the series encourages
                                learners to explore, reflect, and connect with
                                their world in a meaningful way.
                            </p>
                            <p className="leading-relaxed text-gray-700">
                                Designed for young artists of all skill levels,
                                this series offers enriching opportunities to
                                develop fine motor skills, visual literacy, and
                                problem-solving abilities—all while fostering
                                joy, self-confidence, and collaboration in the
                                learning environment.
                            </p>

                            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div className="rounded-lg border-l-4 border-[#EB5757] bg-white p-6 shadow-md transition hover:shadow-lg">
                                    <h4 className="mb-2 text-lg font-bold text-gray-800">
                                        Promotes Creativity
                                    </h4>
                                    <p className="text-gray-600">
                                        Art helps children think outside the box
                                        and encourages imaginative thinking.
                                        It's a vital tool for solving real-world
                                        problems and generating innovative
                                        ideas.
                                    </p>
                                </div>
                                <div className="rounded-lg border-l-4 border-[#F2C94C] bg-white p-6 shadow-md transition hover:shadow-lg">
                                    <h4 className="mb-2 text-lg font-bold text-gray-800">
                                        Encourages Neural Connections
                                    </h4>
                                    <p className="text-gray-600">
                                        Art activates multiple senses and
                                        engages children's brains, enhancing
                                        cognitive development through playful
                                        sensory experiences.
                                    </p>
                                </div>
                                <div className="rounded-lg border-l-4 border-[#2D3748] bg-white p-6 shadow-md transition hover:shadow-lg">
                                    <h4 className="mb-2 text-lg font-bold text-gray-800">
                                        Builds Fine Motor Skills
                                    </h4>
                                    <p className="text-gray-600">
                                        Through drawing, painting, cutting, and
                                        sculpting, children develop hand-eye
                                        coordination and dexterity while having
                                        fun.
                                    </p>
                                </div>
                                <div className="rounded-lg border-l-4 border-[#6FCF97] bg-white p-6 shadow-md transition hover:shadow-lg">
                                    <h4 className="mb-2 text-lg font-bold text-gray-800">
                                        Prepares for Writing
                                    </h4>
                                    <p className="text-gray-600">
                                        Early scribbling lays the groundwork for
                                        handwriting. Children learn shape and
                                        movement control through repeated
                                        creative practice.
                                    </p>
                                </div>
                                <div className="rounded-lg border-l-4 border-[#56CCF2] bg-white p-6 shadow-md transition hover:shadow-lg">
                                    <h4 className="mb-2 text-lg font-bold text-gray-800">
                                        Develops Problem-Solving Abilities
                                    </h4>
                                    <p className="text-gray-600">
                                        Open-ended art activities teach kids to
                                        make decisions, experiment, and think
                                        critically—all essential for innovation
                                        and adaptability.
                                    </p>
                                </div>
                                <div className="rounded-lg border-l-4 border-[#BB6BD9] bg-white p-6 shadow-md transition hover:shadow-lg">
                                    <h4 className="mb-2 text-lg font-bold text-gray-800">
                                        Fosters Self-Expression
                                    </h4>
                                    <p className="text-gray-600">
                                        Art gives children a safe outlet to
                                        express emotions and reflect on their
                                        experiences in a creative, non-verbal
                                        form.
                                    </p>
                                </div>
                                <div className="rounded-lg border-l-4 border-[#EB5757] bg-white p-6 shadow-md transition hover:shadow-lg">
                                    <h4 className="mb-2 text-lg font-bold text-gray-800">
                                        Builds Connections
                                    </h4>
                                    <p className="text-gray-600">
                                        Art creates shared experiences that
                                        bring people together, regardless of
                                        language or background. It helps kids
                                        collaborate and connect with others.
                                    </p>
                                </div>
                            </div>
                        </div>
                    );
                } else if (category === "computer") {
                    return (
                        <div className="space-y-6">
                            <h3 className="mb-4 text-2xl font-bold text-gray-900">
                                GENZEE Computer Series
                            </h3>
                            <p className="leading-relaxed text-gray-700">
                                The <strong>GENZEE Series</strong> is
                                thoughtfully designed with detailed pre-work
                                assessments and a deep understanding of young
                                minds. It aims to help students grow across
                                multiple dimensions—from digital literacy to
                                cognitive development—by blending real-life
                                applications with foundational learning.
                            </p>
                            <p className="leading-relaxed text-gray-700">
                                The curriculum emphasizes core concepts in
                                computer systems, digital etiquette, and
                                software usage. It also introduces students to
                                essential tools like website and app creation,
                                online utilities, and privacy management—making
                                learning both relevant and future-ready.
                            </p>
                            <p className="leading-relaxed text-gray-700">
                                The author's insights and expertise shine
                                through every book in the series, ensuring a
                                well-rounded and engaging educational journey
                                aligned with the NEP-2020 guidelines.
                            </p>

                            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                                <div className="rounded-lg border-l-4 border-[#56CCF2] bg-white p-6 shadow-md transition hover:shadow-lg">
                                    <h4 className="mb-2 text-lg font-bold text-gray-800">
                                        Enhances Digital Literacy
                                    </h4>
                                    <p className="text-gray-600">
                                        Students gain a strong foundation in
                                        navigating the digital world,
                                        understanding how to use devices smartly
                                        and responsibly.
                                    </p>
                                </div>
                                <div className="rounded-lg border-l-4 border-[#BB6BD9] bg-white p-6 shadow-md transition hover:shadow-lg">
                                    <h4 className="mb-2 text-lg font-bold text-gray-800">
                                        Encourages Logical Thinking
                                    </h4>
                                    <p className="text-gray-600">
                                        Activities and exercises are designed to
                                        develop logical reasoning and a
                                        problem-solving mindset through engaging
                                        challenges.
                                    </p>
                                </div>
                                <div className="rounded-lg border-l-4 border-[#6FCF97] bg-white p-6 shadow-md transition hover:shadow-lg">
                                    <h4 className="mb-2 text-lg font-bold text-gray-800">
                                        Real-Life Application
                                    </h4>
                                    <p className="text-gray-600">
                                        Concepts taught in the series are
                                        reinforced through real-world scenarios,
                                        helping students apply knowledge in
                                        practical settings.
                                    </p>
                                </div>
                                <div className="rounded-lg border-l-4 border-[#EB5757] bg-white p-6 shadow-md transition hover:shadow-lg">
                                    <h4 className="mb-2 text-lg font-bold text-gray-800">
                                        Cognitive Skill Development
                                    </h4>
                                    <p className="text-gray-600">
                                        GENZEE fosters overall brain development
                                        by integrating structured thinking,
                                        analysis, and decision-making into
                                        everyday lessons.
                                    </p>
                                </div>
                                <div className="rounded-lg border-l-4 border-[#F2C94C] bg-white p-6 shadow-md transition hover:shadow-lg">
                                    <h4 className="mb-2 text-lg font-bold text-gray-800">
                                        Future-Ready Learning
                                    </h4>
                                    <p className="text-gray-600">
                                        The series keeps students in sync with
                                        technological advancements, introducing
                                        them to modern tools and latest digital
                                        processes.
                                    </p>
                                </div>
                                <div className="rounded-lg border-l-4 border-[#2D9CDB] bg-white p-6 shadow-md transition hover:shadow-lg">
                                    <h4 className="mb-2 text-lg font-bold text-gray-800">
                                        NEP 2020 Aligned
                                    </h4>
                                    <p className="text-gray-600">
                                        The content is structured as per
                                        NEP-2020, ensuring holistic growth by
                                        balancing academic knowledge with
                                        practical competencies.
                                    </p>
                                </div>
                            </div>
                        </div>
                    );
                } else if (category === "marathi") {
                    return (
                        <div className="space-y-6">
                            <h3 className="mb-4 text-2xl font-bold text-gray-900">
                                GENZEE Computer Series
                            </h3>

                            {/* Marathi Content Section */}
                            <div className="rounded-xl bg-gray-50 p-6 shadow-inner ring-1 ring-gray-200">
                                <h3 className="mb-4 text-xl font-semibold text-red-600">
                                    कस्तुरी मराठी पाठ्यपुस्तकांची वैशिष्ट्ये
                                </h3>
                                <p className="leading-relaxed text-gray-800">
                                    महाराष्ट्र शासनाने महाराष्ट्र राज्यातील सर्व
                                    माध्यमांच्या सर्व प्रकारच्या मंडळांच्या
                                    शाळांमध्ये कुंची पहिली ते दहावीच्या विषय
                                    अनिवार्य करण्याचा धारणात्मक निर्णय घेतला.
                                </p>
                                <p className="mt-4 leading-relaxed text-gray-800">
                                    यानुसार कुंची पहिली ते आठवीच्या कस्तुरी
                                    मराठी पाठ्यपुस्तकांमध्ये महत्त्वाच्या विविध
                                    साहित्य प्रकारांची ओळख करून दिली आहे.
                                    विद्यार्थ्यांना मराठी भाषेचे सौंदर्य, भाषेचे
                                    वैभव किंवा विविध अंगे हे लक्षात येईल.
                                </p>
                                <p className="mt-4 leading-relaxed text-gray-800">
                                    या पाठ्यपुस्तकांचा अभ्यास केल्यामुळे मुलांचे
                                    भाषेवर प्रभुत्व नक्कीच वाढणार आहे.
                                    पाठ्यपुस्तकातील उदक्रम व प्रकल्प यामुळे
                                    मुलांच्या मानसावर भर पडून भाषिक विकास अधिक
                                    भक्कम होईल.
                                </p>
                                <p className="mt-4 leading-relaxed text-gray-800">
                                    व्याकरण अभ्यासामध्ये भाषेचा प्रभावी व योग्य
                                    वापर करणे सहज शक्य होईल. पाठ व कविता यांचे
                                    अध्ययन व अध्यापन मनोरंजक व सोप्या पद्धतीने
                                    होण्यासाठी मार्गदर्शनपर सूचना शिक्षकांसाठी
                                    दिलेल्या आहेत.
                                </p>
                                <p className="mt-4 leading-relaxed text-gray-800">
                                    विद्यार्थ्यांचा सर्वांगीण विकास हेच आमच्या
                                    पुस्तकाचे मुख्य उद्दिष्ट आहे. याकरिता
                                    पुस्तकातील तज्ञ व वाचकांच्या सूचनांचे आम्ही
                                    स्वागत करतो.
                                </p>
                                <p className="mt-4 leading-relaxed font-medium text-gray-800">
                                    धन्यवाद!
                                </p>
                            </div>

                            {/* GENZEE Features Grid */}
                            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                                {/* Cards remain the same */}
                                {/* ... */}
                            </div>
                        </div>
                    );
                } else if (category === "integrated" || category === "kids") {
                    return (
                        <div className="rounded-xl bg-gray-50 p-6 shadow-inner ring-1 ring-gray-200">
                            <h3 className="mb-4 text-xl font-semibold text-red-600">
                                GENZEE Series Highlights
                            </h3>
                            <p className="leading-relaxed text-gray-800">
                                As the title of the series suggests, the
                                learning is aimed at generating a lot of joy and
                                excitement among the young learners. We realise
                                that the learning graph during this stage is
                                very steep and it is very essential to maintain
                                a good age-appropriate pace to retain the
                                interest and enthusiasm of the learners. Lot of
                                care has been taken to ensure that the learners
                                find the learning relevant and interesting.
                            </p>

                            <p className="mt-4 font-semibold text-gray-800">
                                This book comprises varied subjects as stated:
                            </p>

                            <ul className="mt-2 list-inside list-disc space-y-2 text-gray-800">
                                <li>
                                    <strong>English:</strong> The content is
                                    based on the landscape of Maharashtra to
                                    establish local flavour and relevance.
                                    Topics are presented in a lucid style in the
                                    form of prose and poems. Functional grammar
                                    and its uses remain key features. "Reading
                                    for Fun" is an added element for recreation
                                    and reflection.
                                </li>
                                <li>
                                    <strong>Pearl Stories:</strong> This section
                                    aims to equip children with basic safety
                                    skills. It includes case studies, points for
                                    discussion, and tips for both parents and
                                    teachers.
                                </li>
                                <li>
                                    <strong>Social Science & Science:</strong>{" "}
                                    Topics relevant to the theme are carefully
                                    selected with a moderate difficulty level,
                                    aligning with the sharp understanding of
                                    today's children. Colourful images are
                                    incorporated to make learning engaging.
                                </li>
                                <li>
                                    <strong>Mathematics:</strong> Concepts are
                                    introduced in sync with the book's theme.
                                    Several practice worksheets are included to
                                    reinforce learning.
                                </li>
                                <li>
                                    <strong>Art:</strong> Drawing skills and
                                    geometrical design are implemented to
                                    develop creative expression.
                                </li>
                            </ul>
                        </div>
                    );
                } else if (category === "jigyasa") {
                    return (
                        <div className="rounded-xl bg-gray-50 p-6 shadow-inner ring-1 ring-gray-200">
                            <h3 className="mb-4 text-xl font-semibold text-red-600">
                                GENZEE Series Highlights
                            </h3>
                            <p className="leading-relaxed text-gray-800">
                                THE JIGYASA Series for Grade 3rd – 5th comprises
                                four volumes. This Series of G-Maps has been
                                developed keeping in mind the New Normal of
                                digital learning along with the salient features
                                of NEP-2020. This series is aimed at the
                                Foundation Stage Learners i.e. from Nursery to
                                Class 5. As the title of the series suggests,
                                the learning is aimed at generating a lot of joy
                                and excitement among the young learners. We
                                realise that the learning graph during this
                                stage is very steep and it is very essential to
                                maintain a good age-appropriate pace to retain
                                the interest and enthusiasm of the learners. Lot
                                of care has been taken to ensure that the
                                learners find the learning relevant and
                                interesting.
                            </p>

                            <p className="mt-4 font-semibold text-gray-800">
                                This book comprises varied subjects as stated:
                            </p>

                            <ul className="mt-2 list-inside list-disc space-y-2 text-gray-800">
                                <li>
                                    <strong>English:</strong> The content is
                                    based on the landscape of Maharashtra to
                                    establish local flavour and relevance.
                                    Topics are presented in a lucid style in the
                                    form of prose and poems. Functional grammar
                                    and its uses remain key features. "Reading
                                    for Fun" is an added element for recreation
                                    and reflection.
                                </li>
                                <li>
                                    <strong>Pearl Stories:</strong> This section
                                    aims to equip children with basic safety
                                    skills. It includes case studies, points for
                                    discussion, and tips for both parents and
                                    teachers.
                                </li>
                                <li>
                                    <strong>Social Science & Science:</strong>{" "}
                                    Topics relevant to the theme are carefully
                                    selected with a moderate difficulty level,
                                    aligning with the sharp understanding of
                                    today's children. Colourful images are
                                    incorporated to make learning engaging.
                                </li>
                                <li>
                                    <strong>Mathematics:</strong> Concepts are
                                    introduced in sync with the book's theme.
                                    Several practice worksheets are included to
                                    reinforce learning.
                                </li>
                                <li>
                                    <strong>Art:</strong> Drawing skills and
                                    geometrical design are implemented to
                                    develop creative expression.
                                </li>
                            </ul>
                        </div>
                    );
                }
            })(),
        },
        {
            id: "features",
            icon: <Award className="h-10 w-10" />,
            title: "Salient Features",
            color: "blue-500",
            content: (() => {
                if (category === "art-craft") {
                    return (
                        <div className="space-y-6">
                            <h3 className="mb-4 text-2xl font-bold">
                                Salient Features
                            </h3>
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <BookOpen className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        Educators' Perspective
                                    </h4>
                                    <p className="text-gray-600">
                                        Educators tell us that art encourages
                                        fine motor skills, neural development,
                                        and problem-solving abilities and that
                                        it can be used effectively to teach and
                                        understand other key subjects such as
                                        reading, writing, math, and science.
                                    </p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <Award className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        Therapists' Insight
                                    </h4>
                                    <p className="text-gray-600">
                                        Therapists tell us that art is valuable
                                        because it allows children to process
                                        their world, to deal with sometimes
                                        scary emotions in a safe way, and
                                        because it gives them critical sensory
                                        input.
                                    </p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <User className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        Artists' View
                                    </h4>
                                    <p className="text-gray-600">
                                        Artists tell us that art is important
                                        for its own sake—as a source of beauty
                                        and expression, as well as simply for
                                        the process of creating.
                                    </p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <ExternalLink className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        The Bigger Picture
                                    </h4>
                                    <p className="text-gray-600">
                                        Art is naturally linked to creativity,
                                        an attribute that is increasingly being
                                        touted as one of the most important
                                        factors for the success of individuals,
                                        organizations, and cultures. The truth
                                        is that art is vital, if somewhat
                                        intangible, and that if children engage
                                        in hands-on art activities, they learn
                                        much better in all disciplines.
                                    </p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <GraduationCap className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        Children's Experience
                                    </h4>
                                    <p className="text-gray-600">
                                        Children tell us that art is fun, an
                                        activity they enjoy.
                                    </p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <BookText className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        Parents' Thoughts
                                    </h4>
                                    <p className="text-gray-600">
                                        Parents tell us that art is vital to
                                        their families because it keeps everyone
                                        engaged and happy and helps with the
                                        sometimes difficult transitions of the
                                        day.
                                    </p>
                                </div>
                            </div>
                        </div>
                    );
                } else if (category === "computer") {
                    return (
                        <div className="space-y-6">
                            <h3 className="mb-4 text-2xl font-bold">
                                Salient Features
                            </h3>
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <BookOpen className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        Inclusive Learning
                                    </h4>
                                    <p className="text-gray-600">
                                        Colorful illustrations and real-time
                                        screenshots make learning engaging and
                                        inclusive for all learners.
                                    </p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <GraduationCap className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        Teacher’s Guide
                                    </h4>
                                    <p className="text-gray-600">
                                        Comprehensive guides support efficient
                                        lesson planning and accurate knowledge
                                        delivery by educators.
                                    </p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <Activity className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        Real-Life Application
                                    </h4>
                                    <p className="text-gray-600">
                                        Thinking Time and HOTS questions
                                        encourage students to apply learned
                                        concepts to real-life situations.
                                    </p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <Smartphone className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        Latest Tech Integration
                                    </h4>
                                    <p className="text-gray-600">
                                        Covers modern digital concepts such as
                                        AI, Mobile Apps, and Google Tools from
                                        Grade 1 to Grade 8.
                                    </p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <FlaskConical className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        Lab Activities
                                    </h4>
                                    <p className="text-gray-600">
                                        Hands-on lab tasks help students
                                        understand each topic deeply and
                                        effectively.
                                    </p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <Zap className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        Interesting Facts
                                    </h4>
                                    <p className="text-gray-600">
                                        Fascinating facts spark curiosity and
                                        keep learners engaged by revealing the
                                        unknown.
                                    </p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <ListChecks className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        Interactive Chapter Starters
                                    </h4>
                                    <p className="text-gray-600">
                                        Initial activities in every chapter
                                        promote an engaging and interactive
                                        learning experience.
                                    </p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <Monitor className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        Digital Learning Platform
                                    </h4>
                                    <p className="text-gray-600">
                                        An additional digital platform supports
                                        flexible, self-paced learning and
                                        reinforces classroom content.
                                    </p>
                                </div>
                            </div>
                        </div>
                    );
                } else if (category === "marathi") {
                    return (
                        <div className="space-y-6">
                            <h3 className="mb-4 text-2xl font-bold">
                                प्रमुख वैशिष्ट्ये
                            </h3>
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <BookOpen className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        व्याकरण सराव
                                    </h4>
                                    <p className="text-gray-600">
                                        कस्तुरी मराठी भाषेचे पाठ्यपुस्तक
                                        सामान्यत: शिकण्यासाठी भक्कम पाया
                                        देण्यासाठी व्याकरणाचे नियम आणि उदाहरण भर
                                        देते.
                                    </p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <GraduationCap className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        शिक्षकांसाठी सपोर्ट
                                    </h4>
                                    <p className="text-gray-600">
                                        वेबसाईटवर शिक्षकांसाठी पाठ योजना (lesson
                                        plans) दिलेले आहेत.
                                    </p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <Activity className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        प्रगतीशील धडे
                                    </h4>
                                    <p className="text-gray-600">
                                        कस्तुरी मराठी पाठ्यपुस्तके सामान्यत:
                                        प्रगतीशील संरचनेचे अनुसरण करतात, प्रथम
                                        मूलभूत संकल्पनांचा परिचय करून देतात आणि
                                        हळूहळू अधिक जटिल विषयांकडे वळतात.
                                    </p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <Smartphone className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        डिजिटल सपोर्ट
                                    </h4>
                                    <p className="text-gray-600">
                                        भरपूर सराव होण्याकरता वेबसाईटवर
                                        वर्कशीट्स आहेत. वेबसाईटवर पाठांखालील
                                        प्रश्नांची उत्तरे उपलब्ध आहेत.
                                    </p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <FlaskConical className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        प्रकल्प श्रीम
                                    </h4>
                                    <p className="text-gray-600">
                                        कस्तुरी मराठी पुस्तक मालिकेत कविता व धडे
                                        वस्तुतः वेळा प्रकल्प श्रीममध्येही आयोजित
                                        केले आहेत, ज्यामुळे विद्यार्थ्यांना भाषा
                                        कौशल्य वास्तविक जीवनातील परिस्थितीशी
                                        जोडता येतात.
                                    </p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <Zap className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        शब्दसंग्रहाचा साठा
                                    </h4>
                                    <p className="text-gray-600">
                                        कस्तुरी मराठी पाठ्यपुस्तके शिक्षणाला
                                        बळकटी देण्यासाठी भरपूर सरावासह
                                        शब्दांमधील नवीन शब्दांचा परिचय करून
                                        शब्दसंग्रह विस्तृत करण्यावर लक्ष
                                        केंद्रित करतात.
                                    </p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <ListChecks className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        व्यावहारिकता
                                    </h4>
                                    <p className="text-gray-600">
                                        कस्तुरी मराठी पाठ्यपुस्तकांमध्ये वाचना
                                        वाचन आकलन, लेखन प्रेरणा आणि व्यावहारिक
                                        भाषा कौशल्य वाढवण्यासाठी संभाषणात्मक
                                        क्रियाकलाप यासारख्या व्यावहारिक
                                        व्यायामांचा समावेश करण्यात आला आहे.
                                    </p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <Monitor className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        सांस्कृतिक एकात्मता
                                    </h4>
                                    <p className="text-gray-600">
                                        ठळक वैशिष्ट्यांमध्ये मराठी संस्कृती,
                                        परंपरा आणि इतिहास यांचा समावेश होतो
                                        ज्यामुळे शिक्षणाचा अनुभव समृद्ध होतो.
                                    </p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <Globe className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        सांस्कृतिक विविधता
                                    </h4>
                                    <p className="text-gray-600">
                                        महाराष्ट्रातील विविधता दर्शवत चेता,
                                        कस्तुरी मराठी पाठ्यपुस्तके भारतीय
                                        प्रादेशिक भिन्नता दर्शवतात, ज्यामुळे
                                        शिकण्यायांना विविध भाषिक बारकावे लक्षात
                                        येतात.
                                    </p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <FileText className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        रचना
                                    </h4>
                                    <p className="text-gray-600">
                                        कस्तुरी मराठी पाठ्य पुस्तकाची रचना
                                        'राज्य मराठी विकास संस्था' यांच्या शासन
                                        निर्णयानुसार केली आहे.
                                    </p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <Type className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        स्क्रिप्ट आणि उच्चार
                                    </h4>
                                    <p className="text-gray-600">
                                        मराठी लिपी (देवनागरी) आणि उच्चारांसाठी
                                        एक सर्वसमावेशक मार्गदर्शक अचूक संवाद
                                        सुनिश्चित करण्यासाठी एक प्रमुख वैशिष्ट्य
                                        आहे.
                                    </p>
                                </div>
                            </div>
                        </div>
                    );
                } else {
                    return (
                        <div className="space-y-6">
                            <h3 className="mb-4 text-2xl font-bold">
                                Salient Features
                            </h3>
                            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <BookOpen className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        Comprehensive Content
                                    </h4>
                                    <p className="text-gray-600">
                                        Complete coverage of all language skills
                                        with clear explanations and ample
                                        examples.
                                    </p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <Award className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        Quality Illustrations
                                    </h4>
                                    <p className="text-gray-600">
                                        Colorful, engaging illustrations that
                                        enhance understanding and make learning
                                        enjoyable.
                                    </p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <User className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        Student-Centered Approach
                                    </h4>
                                    <p className="text-gray-600">
                                        Activities designed to encourage active
                                        participation and critical thinking.
                                    </p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <GraduationCap className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        Assessment Tools
                                    </h4>
                                    <p className="text-gray-600">
                                        Regular assessment opportunities with
                                        varied question formats to test
                                        understanding.
                                    </p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <BookText className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        Thematic Units
                                    </h4>
                                    <p className="text-gray-600">
                                        Content organized around themes that
                                        make learning contextual and meaningful.
                                    </p>
                                </div>
                                <div className="feature-card">
                                    <div className="feature-icon-wrapper">
                                        <ExternalLink className="feature-icon" />
                                    </div>
                                    <h4 className="mb-2 text-lg font-bold">
                                        Digital Resources
                                    </h4>
                                    <p className="text-gray-600">
                                        QR codes linking to additional online
                                        resources, videos, and interactive
                                        exercises.
                                    </p>
                                </div>
                            </div>
                        </div>
                    );
                }
            })(),
        },
        {
            id: "resources",
            icon: <GraduationCap className="h-10 w-10" />,
            title: "Teacher Resources",
            color: "green-500",
            content: (
                <div className="space-y-6">
                    <h3 className="mb-4 text-2xl font-bold">
                        Teacher Resources
                    </h3>
                    <p className="mb-6 text-gray-700">
                        GMAP Publication provides comprehensive resources to
                        support teachers in delivering effective English
                        language instruction. These resources are designed to
                        save preparation time, enhance classroom teaching, and
                        provide additional practice materials for students.
                    </p>

                    <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                        <div className="resource-card">
                            <h4 className="mb-2 text-lg font-bold">
                                Teacher's Guides
                            </h4>
                            <p className="mb-4 text-gray-600">
                                Detailed lesson plans, teaching strategies, and
                                answer keys for all exercises in the student
                                books.
                            </p>
                            {/* <Button className="resource-button">
                                <Download className="mr-2 h-4 w-4" />
                                Download Sample
                            </Button> */}
                        </div>
                        <div className="resource-card">
                            <h4 className="mb-2 text-lg font-bold">
                                Assessment Materials
                            </h4>
                            <p className="mb-4 text-gray-600">
                                Ready-to-use tests, quizzes, and evaluation
                                tools to assess student progress throughout the
                                year.
                            </p>
                            {/* <Button className="resource-button">
                                <Download className="mr-2 h-4 w-4" />
                                Download Sample
                            </Button> */}
                        </div>
                        <div className="resource-card">
                            <h4 className="mb-2 text-lg font-bold">
                                Digital Presentations
                            </h4>
                            <p className="mb-4 text-gray-600">
                                PowerPoint presentations and digital flashcards
                                to enhance classroom instruction and engagement.
                            </p>
                            {/* <Button className="resource-button">
                                <Download className="mr-2 h-4 w-4" />
                                Download Sample
                            </Button> */}
                        </div>
                        <div className="resource-card">
                            <h4 className="mb-2 text-lg font-bold">
                                Supplementary Worksheets
                            </h4>
                            <p className="mb-4 text-gray-600">
                                Additional practice worksheets and activities
                                for reinforcement, remediation, or enrichment.
                            </p>
                            {/* <Button className="resource-button">
                                <Download className="mr-2 h-4 w-4" />
                                Download Sample
                            </Button> */}
                        </div>
                    </div>

                    <div className="rounded-lg bg-[#2D3748] p-6 text-white shadow-lg">
                        <h4 className="mb-4 text-xl font-bold">
                            Teacher Support Portal
                        </h4>
                        <p className="mb-4">
                            Access our exclusive online portal for additional
                            resources, professional development materials, and a
                            community forum to connect with other educators.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Button className="bg-[#F2C94C] font-medium text-[#2D3748] hover:bg-[#E6B93C]">
                                Register for Access
                            </Button>
                            <Button
                                variant="outline"
                                className="border-white text-white hover:bg-white/20"
                            >
                                Learn More
                            </Button>
                        </div>
                    </div>
                </div>
            ),
        },
    ];

    const [books, setBooks] = useState<Book[]>([]);
    console.log(category);
    const videoSrc = videoSources[category] || "XHOmBV4js_E";
    useEffect(() => {
        const fetchBooks = async () => {
            try {
                console.log(category);
                const res = await fetch(`/api/books?category=${category}`);
                console.log("Response status:", res.status);
                const data = await res.json();
                console.log("Data received:", data);

                setBooks(data);
            } catch (error) {
                console.error("Failed to fetch books", error);
            }
        };

        fetchBooks();
    }, [category]);

    return (
        <div className="min-h-screen">
            {/* Enhanced Hero Section with Video - Cleaner, more immersive */}
            <EnhancedCategoryHero
                category={category}
                subtitle="GMAP Publication"
                videoSrc={videoSrc}
                description={""}
            />

            {/* Books Showcase with Animation */}
            <motion.section
                className="bg-gradient-to-b from-white to-gray-50 py-16"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        className="mx-auto mb-12 max-w-3xl text-center"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="mb-6 text-4xl font-bold">
                            Our{" "}
                            <span className="text-[#EB5757]">
                                {category
                                    ? category.charAt(0).toUpperCase() +
                                      category.slice(1)
                                    : ""}
                            </span>{" "}
                            Books Collection
                        </h2>
                        <div className="mx-auto mb-6 h-1 w-24 bg-[#F2C94C]"></div>
                        <p className="text-lg text-gray-600">
                            Explore our comprehensive collection of{" "}
                            {category
                                ? category.toString().charAt(0).toUpperCase() +
                                  category.toString().slice(1)
                                : ""}{" "}
                            textbooks designed to build strong foundations in
                            grammar, vocabulary, reading comprehension, and
                            writing skills.
                        </p>
                    </motion.div>

                    <AnimatedBookGrid
                        books={Array.isArray(books) ? books : []}
                    />
                </div>
            </motion.section>

            {/* About the Series Section - Redesigned with vertical navigation and animations */}
            <motion.section
                className="bg-[#1A202C] py-16"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        className="mx-auto mb-12 max-w-3xl text-center"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="mb-6 text-4xl font-bold text-white">
                            About the{" "}
                            <span className="text-[#F2C94C]">Series</span>
                        </h2>
                        <div className="mx-auto mb-6 h-1 w-24 bg-[#EB5757]"></div>
                        <p className="text-lg text-gray-300">
                            Learn more about our{" "}
                            {category
                                ? category.charAt(0).toUpperCase() +
                                  category.slice(1)
                                : ""}{" "}
                            Excellence Series, the authors, features, and
                            available resources.
                        </p>
                    </motion.div>

                    <AnimatedSeriesSection sections={seriesSections} />
                </div>
            </motion.section>

            {/* Call to Action */}
            <motion.section
                className="bg-gradient-to-br from-[#3D2C29] to-[#2D3748] py-16 text-white"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        className="mx-auto max-w-4xl text-center"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="mb-6 text-3xl font-bold">
                            Ready to enhance{" "}
                            {category
                                ? category.charAt(0).toUpperCase() +
                                  category.slice(1)
                                : ""}{" "}
                            language learning?
                        </h2>
                        <p className="mb-8 text-xl">
                            Order our{" "}
                            {category
                                ? category.charAt(0).toUpperCase() +
                                  category.slice(1)
                                : ""}{" "}
                            Excellence Series today and give your students the
                            gift of language mastery.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Button className="h-auto bg-[#EB5757] px-8 py-6 text-lg text-white hover:bg-[#D64545]">
                                    Order Now
                                </Button>
                            </motion.div>
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Button
                                    variant="outline"
                                    className="h-auto border-[#F2C94C] px-8 py-6 text-lg text-[#F2C94C] hover:bg-[#F2C94C] hover:text-white"
                                >
                                    Request Sample
                                </Button>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </motion.section>
        </div>
    );
}
