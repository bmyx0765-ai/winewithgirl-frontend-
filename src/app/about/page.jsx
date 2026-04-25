"use client";
import { useState } from "react";
import FaqComponent from "@/components/FaqComponent";

export default function AboutPage() {
    const [openIndex, setOpenIndex] = useState(null);
    const faqs = [
        {
            question: "How do I book an appointment?",
            answer: "You can book an appointment by selecting a profile and contacting us via the provided phone number or WhatsApp. We will guide you through the availability and timing."
        },
        {
            question: "Is my privacy guaranteed?",
            answer: "Absolutely. We maintain 100% discretion and privacy for all our clients. No personal information is ever shared with third parties."
        },
        {
            question: "Do you offer outcall and incall services?",
            answer: "Yes, we provide both incall and outcall services depending on the city and specific companion availability. Please confirm during booking."
        },
        {
            question: "What is expected from clients?",
            answer: "We expect clients to be respectful, clear about their requirements, and punctual with the agreed timings and locations."
        },
        {
            question: "Do you provide services for events or travel?",
            answer: "Yes, many of our companions are available for travel and social events. Pricing and terms for these are discussed separately based on the duration."
        }
    ];
    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };
    const infoData = [
        {
            id: 1,
            highlight: "How",
            title: "people usually start",
            description: "Most people begin by going through profiles and seeing what matches their preference. Photos, basic details and availability are usually enough to get a rough idea before taking the next step.",
            extra: "Options are available in cities like Mumbai so you can check what is closer to you.",
            isItalic: true
        },
        {
            id: 2,
            highlight: "What",
            title: "happens after you choose",
            description: "Once you pick a profile, you usually connect through call or WhatsApp. From there, it is mostly about confirming time and location.",
            extra: "There is no long process. Things move quickly if both sides are clear, which is why most people prefer a direct way of booking.",
            isItalic: false
        }
    ];

    const checklist = [
        "Photos and details look clear enough",
        "Communication feels simple and direct",
        "Option is available in their city",
        "Response is quick when they reach out"
    ];
    return (
        <>
            <main className="bg-white ">
                {/* SECTION 1: HERO OVERLAY */}
                <section className="relative h-[600px] w-full flex items-center justify-start overflow-hidden">
                    <div
                        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                        style={{ backgroundImage: `url('/your-about-hero.jpg')` }}
                    >
                        {/* Cinematic Overlay - Increased opacity for better text contrast */}
                        <div className="absolute inset-0 bg-black/60"></div>
                    </div>

                    {/* Hero Content - Aligned Left */}
                    <div className="relative z-10 text-left px-6 md:px-20 max-w-3xl">
                        <h1 className="text-4xl md:text-6xl font-semibold text-white mb-6 tracking-tight leading-tight">
                            How <span className="text-[#C40234]">escort services</span> in India work and what to expect
                        </h1>

                        <p className="text-white text-lg md:text-xl font-light mb-10 leading-relaxed">
                            If you are thinking about booking, this will give you a simple idea
                            of how things usually go. From checking profiles to connecting
                            and confirming, everything is explained in a way that is easy to follow.
                        </p>

                        {/* Call to Action Buttons - Left Aligned */}
                        <div className="flex flex-col sm:flex-row items-center justify-start gap-4">
                            <button className="w-full sm:w-auto bg-[#C40234] hover:bg-[#a3012a] text-white px-8 py-3 rounded-lg font-medium text-lg transition-all shadow-lg active:scale-95">
                                Find Companions
                            </button>

                            <button className="w-full sm:w-auto bg-[#D67B1B] hover:bg-[#b56816] text-white px-8 py-3 rounded-lg font-medium text-lg transition-all shadow-lg active:scale-95">
                                About us
                            </button>
                        </div>
                    </div>
                </section>

                {/* SECTION 2: PROCESS & INFO */}
                <section className="bg-white py-20 px-6 md:px-20 font-sans">
                    <div className="mx-auto space-y-16">

                        {/* 2. Dynamic Info Mapping */}
                        {infoData.map((item) => (
                            <div key={item.id} className="mb-16">
                                <h2 className="text-3xl md:text-4xl font-semibold text-black mb-4 tracking-tight">
                                    <span className="text-[#C40234] border-b-2 border-black pb-1">
                                        {item.highlight}
                                    </span>{" "}
                                    {item.title}
                                </h2>
                                <p className="text-gray-800 text-lg md:text-xl font-light leading-relaxed">
                                    {item.description}
                                </p>
                                {item.extra && (
                                    <p className={`text-gray-800 text-lg md:text-xl font-light mt-4 ${item.isItalic ? 'italic' : ''}`}>
                                        {item.extra}
                                    </p>
                                )}
                            </div>
                        ))}

                        {/* 3. Dynamic Checklist */}
                        <div>
                            <h2 className="text-3xl md:text-4xl font-semibold text-black mb-8 tracking-tight">
                                Things people <span className="text-[#C40234] border-b-2 border-black pb-1">keep in mind</span> before booking
                            </h2>

                            <ul className="space-y-4">
                                {checklist.map((text, index) => (
                                    <li key={index} className="flex items-start gap-4 text-gray-800 text-lg md:text-xl font-light">
                                        <span className="text-black font-bold mt-1">✓</span>
                                        <span>{text}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                    </div>
                </section>
                {/* SECTION 3: FAQ */}
                <FaqComponent title="Frequently Asked Questions" questions={faqs} />
            </main>
        </>
    );
}