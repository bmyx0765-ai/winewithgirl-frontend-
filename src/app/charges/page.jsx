// app/charges/page.jsx
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import BookNow from '@/components/BookNow';

export default function ChargesPage() {
    const plans = [
        {
            name: "Standard",
            price: "₹5000",
            features: ["Easy to arrange", "Good for shorter time", "Simple setup"],
        },
        {
            name: "Premium",
            price: "₹8000",
            features: ["More comfortable", "Better for extra time", "Common choice"],
        },
        {
            name: "Elite",
            price: "₹12000",
            features: ["Relaxed timing", "More flexibility", "Suitable for longer plans"],
        },
    ];

    return (
        <main className="bg-white">

            {/* SECTION 1: HERO OVERLAY */}
            <section className="relative h-[550px] w-full flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-top bg-no-repeat"
                    style={{ backgroundImage: `url('/your-charges-hero.jpg')` }}
                >
                    {/* Dark Cinematic Tint */}
                    <div className="absolute inset-0 bg-black/10"></div>
                </div>

                {/* Hero Text */}
                <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
                    <h1 className="text-xl md:text-5xl font-semibold text-white mb-2 tracking-tight leading-tight">
                        Escort Prices in India - What You Can Expect
                    </h1>
                    <p className="text-gray-200 text-lg md:text-xl font-light">
                        You can check the prices here and get a basic idea before you make any plans.
                    </p>
                </div>
            </section>


            {/* SECTION 2: FLOATING PRICING CARDS */}
            <section className="relative z-30 px-6 pb-20">
                <div className="max-w-7xl mx-auto -mt-32 md:-mt-40">
                    {/* ^ Negative margin is key for the overlap effect */}

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {plans.map((plan, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-[25px] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.15)] flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-3"
                            >
                                <h3 className="text-2xl font-semibold text-black mb-3">{plan.name}</h3>

                                <div className="flex flex-col items-center mb-8">
                                    <span className="text-[#C40234] text-5xl font-bold">{plan.price}</span>
                                    <span className="text-gray-500 text-sm mt-1 uppercase tracking-widest font-medium">
                                        Per night
                                    </span>
                                </div>

                                {/* Features List */}
                                <ul className="space-y-5 mb-12 w-full">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-center justify-center gap-3 text-gray-800 text-[17px]">
                                            <FontAwesomeIcon icon={faCheck} className="text-black text-sm" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                {/* Button */}
                                <button className="w-full bg-[#C40234] hover:bg-[#a3012a] text-white py-4 rounded-xl font-bold text-lg transition-all active:scale-95 shadow-lg shadow-red-900/10">
                                    Check availability
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            {/* HOW PRICES WORK SECTION */}
            <section className="bg-[#F8E9EB] py-20 px-6">
                <div className="max-w-4xl mx-auto text-center">

                    {/* Heading with 'Prices' highlighted in red */}
                    <h2 className="text-2xl md:text-4xl font-semibold text-black mb-10 tracking-tight">
                        How <span className="text-[#C40233]">Prices</span> usually work
                    </h2>

                    {/* Content Paragraphs */}
                    <div className="space-y-2 text-gray-800 text-lg md:text-xl font-light leading-relaxed">
                        <p>
                            Prices are not exactly the same every time. They change depending on the city
                            and how much time you want.
                        </p>

                        <p>
                            If the plan is short the cost is usually lower. If it takes more time then the price
                            goes higher. Some cities also cost more than others.
                        </p>

                        <p>
                            It is always better to check things properly before you confirm anything. That
                            way everything stays clear and there are no last minute issues.
                        </p>
                    </div>

                </div>
            </section>
            {/* CHECK FIRST SECTION */}
            <section className="bg-white py-24 px-6 text-center">
                <div className="max-w-4xl mx-auto">

                    {/* Main Heading */}
                    <h2 className="text-3xl md:text-5xl font-semibold text-black mb-6 tracking-tight">
                        Check first then decide
                    </h2>

                    {/* Description Text */}
                    <p className="text-gray-800 text-lg md:text-xl font-light mb-12 max-w-3xl mx-auto leading-relaxed">
                        If something looks right you can go ahead and check profiles or contact directly
                    </p>

                    {/* Call to Action Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <button className="w-full sm:w-auto bg-[#C40234] hover:bg-[#a3012a] text-white px-10 py-4 rounded-xl font-medium text-lg transition-all shadow-lg active:scale-95">
                            View Profiles
                        </button>

                        <button className="w-full sm:w-auto bg-[#D06F0E] hover:bg-[#b56816] text-white px-10 py-4 rounded-xl font-medium text-lg transition-all shadow-lg active:scale-95">
                            Contact Now
                        </button>
                    </div>

                </div>
            </section>
            <BookNow />
        </main>
    );
}