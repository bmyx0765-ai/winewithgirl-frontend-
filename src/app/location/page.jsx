// app/location/page.jsx
import Link from 'next/link';
import Image from 'next/image';
import BookNow from '@/components/BookNow';

const cities = [
    { name: 'Mumbai', image: '/images/mumbai.jpg', slug: 'mumbai' },
    { name: 'Delhi', image: '/images/delhi.jpg', slug: 'delhi' },
    { name: 'Goa', image: '/images/goa.jpg', slug: 'goa' },
    { name: 'Banglore', image: '/images/bangalore.jpg', slug: 'banglore' },
    { name: 'Chennai', image: '/images/chennai.jpg', slug: 'chennai' },
    { name: 'Jaipur', image: '/images/jaipur.jpg', slug: 'jaipur' },
];

export default function LocationPage() {
    return (
        <main>
            {/* HERO SECTION */}
            <section className="relative h-[60vh] min-h-[450px] w-full flex items-center justify-center overflow-hidden">

                {/* Background Image with Tint Overlay */}
                <div
                    className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: `url('/your-hero-image.jpg')`, // Path to your image
                    }}
                >
                    {/* This is the wine-colored cinematic overlay */}
                    <div className="absolute inset-0 bg-[#3a1014]/70 mix-blend-multiply"></div>
                    <div className="absolute inset-0 bg-black/40"></div>
                </div>

                {/* CONTENT */}
                <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                        Escorts in India by City
                    </h1>

                    <p className="text-gray-200 text-lg md:text-xl font-light mb-10 max-w-2xl mx-auto leading-relaxed">
                        Pick your city and see what options are available around you before you go ahead.
                    </p>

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
            </section>

            {/* choose city section  */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6">

                    {/* Header Content */}
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-semibold text-black mb-6">
                            Choose your city
                        </h2>
                        <p className="text-gray-700 text-lg md:text-xl font-light mx-auto">
                            Different cities have different options. You can check what is available
                            in your location and move ahead from there.
                        </p>
                    </div>

                    {/* City Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
                        {cities.map((city) => (
                            <Link
                                key={city.name}
                                href={`/location/${city.slug}`}
                                className="group cursor-pointer"
                            >
                                <div className="relative overflow-hidden aspect-[4/3] mb-4">
                                    <Image
                                        src={city.image}
                                        alt={`Elite companions in ${city.name}`}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                </div>
                                <h3 className="text-2xl font-medium text-black transition-colors duration-300 group-hover:text-[#C40233]">
                                    {city.name}
                                </h3>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
            {/* HOW IT WORKS SECTION */}
            <section className="bg-[#F8E9EB] py-20 px-6">
                <div className="max-w-4xl mx-auto text-center">

                    {/* Heading with color highlight */}
                    <h2 className="text-3xl md:text-5xl font-semibold text-black mb-8 tracking-tight">
                        How <span className="text-[#C40233]">city based listings</span> work
                    </h2>

                    {/* Description Paragraphs */}
                    <div className="space-y-6 text-gray-800 text-lg md:text-xl font-light leading-relaxed">
                        <p>
                            What you see in one city may not be the same in another. It mostly depends on
                            location and how many options are available there.
                        </p>

                        <p>
                            For example, you might find more choices in places like{" "}
                            <a
                                href="/location/mumbai"
                                className="text-black font-normal underline underline-offset-4 hover:text-[#C40233] transition-colors"
                            >
                                escorts in Mumbai
                            </a>,
                            while other cities can feel a bit limited depending on demand.
                        </p>

                        <p>
                            The easiest way is to open your city, check what is listed and then decide if it
                            works for you.
                        </p>
                    </div>

                </div>
            </section>
            {/* START WITH YOUR CITY SECTION */}
            <section className="bg-white py-24 px-6 text-center">
                <div className="max-w-4xl mx-auto">

                    {/* Heading */}
                    <h2 className="text-3xl md:text-5xl font-semibold text-black mb-6 tracking-tight">
                        Start with your city
                    </h2>

                    {/* Subtext */}
                    <p className="text-gray-800 text-lg md:text-xl font-light mb-12 max-w-3xl mx-auto">
                        Pick your location, go through the options and take it forward if something feels right.
                    </p>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <button className="w-full sm:w-auto bg-[#C40234] hover:bg-[#a3012a] text-white px-10 py-3.5 rounded-xl font-medium text-lg transition-all shadow-md active:scale-95">
                            View Profiles
                        </button>

                        <button className="w-full sm:w-auto bg-[#D06F0E] hover:bg-[#b56816] text-white px-10 py-3.5 rounded-xl font-medium text-lg transition-all shadow-md active:scale-95">
                            Contact Now
                        </button>
                    </div>

                </div>
            </section>
            {/* book now section  */}
            <BookNow />
        </main>
    );
}