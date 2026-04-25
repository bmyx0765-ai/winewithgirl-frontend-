import Link from 'next/link';
import React from 'react';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCrown, faBriefcase, faMoon, faGlassMartiniAlt } from '@fortawesome/free-solid-svg-icons';
import BookNow from '@/components/BookNow';

const services = [
    {
        title: "VIP Companions",
        desc: "This works when you don't want to hurry things and prefer a setup where you can relax a bit and not keep checking time.",
        icon: faCrown,
        color: "#E48924" // Golden color from your image
    },
    {
        title: "Travel Companions",
        desc: "If you already have a trip in mind, this can fit in easily. You can plan it around your schedule and the place you are heading to.",
        icon: faBriefcase,
        color: "#E48924"
    },
    {
        title: "Dinner Dates",
        desc: "A simple option for evenings when you just want to step out, spend some time and keep things easy.",
        icon: faMoon,
        color: "#E48924"
    },
    {
        title: "Party Companions",
        desc: "Useful for events or gatherings where going alone doesn't feel right and you'd rather have someone with you.",
        icon: faGlassMartiniAlt,
        color: "#E48924"
    },
    {
        title: "Weekend Plans",
        desc: "When you've got more time and don't want everything to feel rushed, this gives you a more relaxed way to plan things.",
        icon: faBriefcase,
        color: "#E48924"
    },
    {
        title: "Private Meetings",
        desc: "Best for situations where you want things kept simple and clear, without too much back and forth.",
        icon: faCrown,
        color: "#E48924"
    }
];

const HeroSection = () => {
    return (
        <section className="relative h-screen w-full flex items-center justify-start overflow-hidden">
            {/* Background Image with Overlay */}
            <div
                className="absolute inset-0 z-0"
                style={{
                    backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 100%), url('/your-services-hero.jpg')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            />

            {/* Content Container */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 h-[700px] w-full">
                <div className="max-w-2xl flex flex-col items-start justify-center h-full">
                    <h1 className="text-3xl md:text-5xl font-semibold text-white leading-tight mb-4">
                        Escort <span className="text-[#C40234]">Services</span> in India – <br />
                        What You Can Choose
                    </h1>

                    <p className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed max-w-xl">
                        Have a look at the options below and see what actually makes sense for you
                        before you decide to get in touch.
                    </p>

                    {/* Button Group */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="#cities"
                            className="w-full sm:w-auto bg-[#C40234] hover:bg-[#a3012a] text-white px-8 py-3 rounded-lg text-lg font-medium transition-all transform hover:scale-105"
                        >
                            Find Companions
                        </Link>

                        <Link
                            href="/about"
                            className="w-full sm:w-auto bg-[#D06F0E] hover:bg-[#a85e12] text-white px-8 py-3 rounded-lg text-lg font-medium transition-all transform hover:scale-105"
                        >
                            About us
                        </Link>
                    </div>
                </div>
            </div>

            {/* Optional: Bottom Gradient for smooth transition to next section */}
            <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-black to-transparent" />
        </section>
    );
};

const ServiceSection = () => {
    return (
        <section className="bg-white py-20 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="" style={{ marginBottom: '4rem' }}>
                    <h2 className="text-3xl md:text-[38px] font-semibold text-black leading-tight mb-4 tracking-tight">
                        <span className="text-[#C40234]">Different service</span> options you can go through
                    </h2>
                    <p className="text-gray-600 text-[16px] md:text-[17px] leading-relaxed max-w-5xl">
                        People usually come in with different plans, so it helps to understand the options first instead of rushing into anything. Once you go through these, it becomes easier to figure out what actually fits your situation.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white border border-gray-200 rounded-lg p-8 shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300"
                        >
                            <div className="flex items-center gap-4 mb-10">
                                {/* Font Awesome Icon styled to match image color and size */}
                                <div className="text-4xl" style={{ color: item.color }}>
                                    <FontAwesomeIcon icon={item.icon} />
                                </div>
                                <h3 className="text-[#C80036] text-[#C40234] text-2xl font-bold tracking-tight">
                                    {item.title}
                                </h3>
                            </div>
                            <p className="text-gray-700 text-[15px] leading-[1.6]">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const CTASection = () => {
    return (
        <section
            className="w-full flex flex-col items-center justify-center text-center px-6 py-20"
            style={{ backgroundColor: '#F8E9EB' }} // Exact light pinkish background from image
        >
            <div className="max-w-4xl mx-auto">
                {/* Main Heading */}
                <h2
                    className="text-3xl md:text-[36px] font-semibold text-black tracking-tight"
                    style={{ marginBottom: '24px' }} // Using style because of your mb- issue
                >
                    Take your time before you move ahead
                </h2>

                {/* Description Text */}
                <p
                    className="text-gray-800 text-lg md:text-[19px] leading-relaxed max-w-3xl mx-auto opacity-90"
                    style={{ marginBottom: '40px' }}
                >
                    After going through the options, if something feels right, you can check profiles <br className="hidden md:block" />
                    or connect directly and sort things out from there.
                </p>

                {/* Call to Action Buttons - Left Aligned */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button className="w-full sm:w-auto bg-[#C40234] hover:bg-[#a3012a] text-white px-8 py-3 rounded-lg font-medium text-lg transition-all shadow-lg active:scale-95">
                        View Profiles
                    </button>

                    <button className="w-full sm:w-auto bg-[#D67B1B] hover:bg-[#b56816] text-white px-8 py-3 rounded-lg font-medium text-lg transition-all shadow-lg active:scale-95">
                        Contact Now
                    </button>
                </div>
            </div>
        </section>
    );
};

export default function Page() {
    return (
        <main>
            <HeroSection />
            <ServiceSection />
            <CTASection />
            <BookNow />
            {/* Other sections would go here */}
        </main>
    );
}