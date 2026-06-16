
"use client";

import {
    FaHotel,
    FaPlane,
    FaBuilding,
    FaGlassCheers,
    FaCrown,
} from "react-icons/fa";

const locations = [
    {
        icon: <FaPlane />,
        title: "Escorts Near Airport",
        description:
            "Ideal for business travelers, short stays, and quick city meetings.",
    },
    {
        icon: <FaHotel />,
        title: "Hotel Escorts",
        description:
            "Suitable for clients staying in premium hotels and looking for discreet call girl arrangements.",
    },
    {
        icon: <FaBuilding />,
        title: "Escorts Near Business Districts",
        description:
            "Perfect for corporate visitors, entrepreneurs, and professionals attending meetings or events",
    },
    {
        icon: <FaGlassCheers />,
        title: "Nightlife Area Escorts",
        description:
            "For parties, clubs, lounges, and nightlife experiences, clients can explore confident and social call girls",
    },
    {
        icon: <FaCrown />,
        title: "Premium Area Escorts",
        description:
            "Premium call girls are available for luxury hotels, elite locations, and high-end lifestyle experiences.",
    },
];

export default function LuxuryExperienceSection() {
    return (
        <section className="relative overflow-hidden bg-black py-28">
            {/* Glow Effects */}
            <div className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-red-600/10 blur-[180px]" />
            <div className="absolute right-0 bottom-0 h-[500px] w-[500px] rounded-full bg-red-600/10 blur-[180px]" />

            <div className="container relative z-10 mx-auto max-w-7xl px-5 lg:px-10">
                {/* Header */}
                <div className="mx-auto mb-20 max-w-5xl text-center">
                    <span className="mb-5 inline-flex rounded-full border border-red-500/20 bg-red-500/10 px-5 py-2 text-sm font-medium text-red-400">
                        LUXURY EXPERIENCE
                    </span>

                    <h2 className="mb-8 text-5xl font-black leading-tight text-white md:text-7xl">
                        Experience Luxury
                        <span className="block bg-gradient-to-r from-red-500 via-red-400 to-red-600 bg-clip-text text-transparent">
                            call girl Like Never Before
                        </span>
                    </h2>

                    <p className="mx-auto max-w-4xl text-lg leading-8 text-gray-400">
                        A premium call girl experience is about more than appearance. It is about confidence, conversation, presence, and comfort. Wine With Girl focuses on creating a lifestyle-driven call girl experience where clients can feel relaxed, respected, and valued.

                    </p>


                </div>

                {/* Main Content Layout */}
                <div className="grid items-center gap-12 lg:grid-cols-2">
                    {/* Left Side */}
                    <div className="space-y-8">
                        <div className="rounded-[32px] border border-red-500/10 bg-white/[0.03] p-8 backdrop-blur-xl">
                            <h3 className="mb-5 text-3xl font-bold text-white">
                                Personalized Premium Experience
                            </h3>

                            <p className="mb-5 leading-8 text-gray-400">
                                From luxury hotels and private dinners to travel plans and nightlife events, every arrangement is handled with discretion. Clients can share their preferences, choose suitable profiles, and enjoy personalized hospitality through a secure process.

                            </p>

                            <p className="leading-8 text-gray-400">
                                Whether someone is looking for a stylish call girl for an event, a graceful presence for dinner, or a confident partner for a party, Wine With Girl helps make every experience smooth and memorable.

                            </p>
                        </div>


                    </div>

                    {/* Right Side Stats Style */}
                    <div className="grid gap-6 sm:grid-cols-2">
                        <div className="rounded-[30px] border border-red-500/10 bg-white/[0.03] p-8">
                            <div className="mb-3 text-5xl font-black text-red-500">
                                24/7
                            </div>
                            <h4 className="mb-3 text-xl font-bold text-white">
                                Availability
                            </h4>
                            <p className="text-gray-400">
                                Flexible arrangements based on timing and preferences.
                            </p>
                        </div>

                        <div className="rounded-[30px] border border-red-500/10 bg-white/[0.03] p-8">
                            <div className="mb-3 text-5xl font-black text-red-500">
                                100%
                            </div>
                            <h4 className="mb-3 text-xl font-bold text-white">
                                Privacy
                            </h4>
                            <p className="text-gray-400">
                                Secure communication and confidential coordination.
                            </p>
                        </div>

                        <div className="rounded-[30px] border border-red-500/10 bg-white/[0.03] p-8">
                            <div className="mb-3 text-5xl font-black text-red-500">
                                VIP
                            </div>
                            <h4 className="mb-3 text-xl font-bold text-white">
                                Premium Quality
                            </h4>
                            <p className="text-gray-400">
                                Designed around luxury lifestyle expectations.
                            </p>
                        </div>

                        <div className="rounded-[30px] border border-red-500/10 bg-white/[0.03] p-8">
                            <div className="mb-3 text-5xl font-black text-red-500">
                                Elite
                            </div>
                            <h4 className="mb-3 text-xl font-bold text-white">
                                Experience
                            </h4>
                            <p className="text-gray-400">
                                Comfortable and personalized arrangements.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Divider */}
                <div className="my-24 h-px bg-gradient-to-r from-transparent via-red-500/30 to-transparent" />


                {/* Popular Locations */}
                <div className="mx-auto mb-20 max-w-5xl text-center">
                    <span className="mb-5 inline-flex rounded-full border border-red-500/20 bg-red-500/10 px-5 py-2 text-sm font-medium tracking-wider text-red-400">
                        POPULAR LOCATIONS
                    </span>

                    <h3 className="mb-6 text-4xl font-bold text-white md:text-5xl">
                        Popular Escort Locations
                    </h3>

                    <p className="mx-auto max-w-3xl text-lg leading-8 text-gray-400">
                        Wine With Girl helps clients explore companion options across
                        popular city zones and high-demand locations. Browse premium
                        profiles suitable for hotels, business districts, nightlife areas,
                        airports, and luxury destinations.
                    </p>

                    {/* Decorative Line */}
                    <div className="mx-auto mt-8 h-1 w-24 rounded-full bg-gradient-to-r from-red-600 via-red-400 to-red-600" />
                </div>



                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">
                    {locations.map((location, index) => (
                        <div
                            key={index}
                            className="group rounded-[30px] border border-red-500/10 bg-white/[0.03] p-8 text-center transition-all duration-500 hover:-translate-y-2 hover:border-red-500/40"
                        >
                            <div className="mb-6 flex justify-center text-4xl text-red-500">
                                {location.icon}
                            </div>

                            <h4 className="mb-4 text-xl font-bold text-white">
                                {location.title}
                            </h4>

                            <p className="leading-7 text-gray-400">
                                {location.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
