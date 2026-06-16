
"use client";

import {
    Plane,
    PartyPopper,
    Briefcase,
    Sparkles,
    MapPinned,
    Users,
} from "lucide-react";

const services = [
    {
        icon: Plane,
        title: "Travel Companionship ",
        description:
            "If you are travelling and land in Jaipur alone, then we would suggest you book an independent call girl who’ll accompany you throughout your Jaipur trip. We have plenty of girls who belong to Jaipur itself. If you book local girls for travel, they will give you super exciting and adventurous company, along with giving you pleasure at night.",
    },
    {
        icon: PartyPopper,
        title: "Social Events and Party Partners",
        description:
            "Many times it happens that you want to go, do parties, and enjoy some social events, then you can also book call girls. These girls are young, or you can consider them college call girls who bring excitement, adventures, and naughty vibes. They are very energetic in bed as well, which makes them perfect for your full crazy partyholic time with satisfying sexual pleasures.",
    },
    {
        icon: Users,
        title: "Book Girls for your Bachelor Party",
        description:
            "You can book the call girls for your bachelor’s party as well. We have beautiful Indian girls and also smart Russian girls as well. These girls will add more fun and adventures to your bachelor’s party, along with giving sexual satisfaction between you and your boy squad. We guarantee that this bachelor’s party with call girls in Jaipur from wine with girls will give you an unforgettable, pleasurable time.",
    },
    {
        icon: Briefcase,
        title: "Girls for Business Trips",
        description:
            "If you have any business event or gathering, where you want to look different from all, it’s advisable to take a high-profile VIP call girl along with you. When people see such beautiful, smart, and educated girls with you, they’ll definitely approach you for talks. That’s how you can build your own value, and even possibly close some profitable deals depending upon how you convert. But the beautiful, sexy girls with you can attract people to you.",
    },
    {
        icon: Sparkles,
        title: "Spa & Massage Bookings ",
        description:
            "It’s hard to manage the long working hours, then home, children, wives, GFs, and other personal chaos all alone. Your mind and body get exhausted by this. We have professional call girls for spa & massages that end with happy endings. The girls will provide you with a relaxing and rejuvenating massage to calm down every nerve in your body. Once you are back to your energetic mode, by the time you will end service with a very intimate sexual happy ending",
    },
    {
        icon: MapPinned,
        title: "BDSM Call Girls",
        description:
            "If you are interested in making your nights wild and painful, then we have call girls for you. Yes, our portfolio has girls who played the roles of submissives to many clients before, where they performed BDSM and other wild activities to fulfill the dark fantasies of men. If you want girls for BDSM, then you can book hot females from us as well. We have hot and sexy girls ready to perform whatever dark fantasies you are wishing for.",
    },
];

export default function FunServicesSection() {
    return (
        <section className="py-20 bg-gradient-to-b from-white to-pink-50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Heading */}
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <span className="inline-block px-4 py-2 bg-pink-100 text-pink-600 rounded-full text-sm font-semibold uppercase tracking-wider">
                        Fun Services
                    </span>

                    <h2 className="mt-5 text-4xl md:text-5xl font-bold text-gray-900">
                        Types of Fun Services Our Call Girls Offer
                    </h2>

                    <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                        Every man seeks to call girls for sexual pleasures. Some want to spend quality time, some want to take girls out on dinner dates, and some want to invite them over for a bachelorette. Even more, there are many men who seek moments of desirable quality as well.
                    </p>

                    <p className="mt-6 text-lg text-gray-600 leading-relaxed"> Needs of men can be different, but we got you covered, fulfilling all your wishes. We have a wide portfolio range, where more than 100 girls are posted. There are profiles and their descriptions given to help clients find their suitable partner for the purpose.
                        If you want to know what the fun services by call girls are, then read below:</p>

                    <div className="w-24 h-1 bg-pink-600 mx-auto mt-6 rounded-full"></div>
                </div>

                {/* Service Cards */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => {
                        const Icon = service.icon;

                        return (
                            <div
                                key={index}
                                className="bg-white rounded-3xl p-8 border border-pink-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-pink-100 flex items-center justify-center mb-6">
                                    <Icon size={30} className="text-pink-600" />
                                </div>

                                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                                    {service.title}
                                </h3>

                                <p className="text-gray-600 leading-8">
                                    {service.description}
                                </p>
                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}
