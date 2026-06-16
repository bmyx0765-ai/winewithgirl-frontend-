"use client";

import {
  FaHotel,
  FaCheckCircle,
  FaUserTie,
  FaShieldAlt,
  FaBolt,
  FaPlane,
  FaHeart,
} from "react-icons/fa";

const hotelLocations = [
  "Hotels near Queens Road",
  "Ajmer Road Business Hotels",
  "Premium Stays near Amrapali Circle",
  "Apartments near Chitrakoot",
  "Boutique Hotels around Nirman Nagar",
  "Luxury Properties near Elements Mall",
];

const features = [
  {
    icon: <FaUserTie />,
    title: "Professional and Well-Mannered Companions",
    description:
      "We focus on offering a premium experience with escorts who understand professionalism, communication, and client comfort. Every companion is selected carefully to maintain quality standards.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Discreet and Private Experience",
    description:
      "Privacy is our highest priority. All conversations, booking details, and client information remain completely confidential.",
  },
  {
    icon: <FaBolt />,
    title: "Fast Booking Assistance",
    description:
      "Our support team is available to help clients quickly connect with available escorts in Vaishali Nagar Jaipur without unnecessary delays.",
  },
  {
    icon: <FaPlane />,
    title: "Friendly Support for Travelers",
    description:
      "Tourists and business travelers often look for trusted companionship while staying in Jaipur. We help create a relaxed and comfortable experience during your stay.",
  },
];

const preferences = [
  "Personality",
  "Language Preference",
  "Timing",
  "Location",
  "Meeting Type",
  "Hotel or Apartment Visit Requirements",
];

export default function HotelEscortSection() {
  return (
    <section className="relative overflow-hidden bg-black py-24">
      {/* Glow Effects */}
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-red-600/10 blur-[150px]" />
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-red-600/10 blur-[150px]" />

      <div className="container relative z-10 mx-auto max-w-7xl px-5 lg:px-10">
        {/* Header */}
        <div className="mx-auto mb-16 max-w-4xl text-center">
          <span className="mb-4 inline-block rounded-full border border-red-500/20 bg-red-500/10 px-5 py-2 text-sm text-red-400">
            Hotel Service Near Queens Road
          </span>

          <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
            Hotel Escort Service Near
            <span className="block text-red-500">
              Queens Road Jaipur
            </span>
          </h2>

          <p className="text-lg leading-8 text-gray-300">
           Our hotel escort service in Vaishali Nagar Jaipur is available near all major hotels and stay locations around Queens Road and nearby areas.
          </p>
        </div>

        {/* Top Section */}
        <div className="mb-20 grid gap-10 lg:grid-cols-2">
          {/* Left Content */}
          <div>
            <h3 className="mb-6 text-3xl font-bold text-white">
              Premium Hotel Coverage
            </h3>

            <p className="mb-6 leading-8 text-gray-300">
             The booking process is smooth, private, and handled professionally. Whether you are visiting Jaipur for work, business meetings, tourism, or personal relaxation, we help arrange a companion according to your comfort and availability.
            </p>

            <p className="leading-8 text-gray-300">
              Our escorts understand the importance of privacy and respectful behavior, ensuring a relaxed and stress-free experience throughout your meeting.
            </p>
          </div>

          {/* Hotel Locations */}
          <div className="rounded-[30px] border border-red-500/10 bg-white/[0.03] p-8 backdrop-blur-xl">
            <div className="mb-6 flex items-center gap-3">
              <FaHotel className="text-2xl text-red-500" />
              <h3 className="text-2xl font-bold text-white">
                Available Near
              </h3>
            </div>

            <div className="grid gap-4">
              {hotelLocations.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <FaCheckCircle className="text-red-500" />
                  <span className="text-gray-200">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Why Choose Section */}
        <div className="mb-20">
          <div className="mb-12 text-center">
            <h3 className="mb-4 text-4xl font-bold text-white">
              Why Clients Choose Our Vaishali Nagar Escort Service

            </h3>

            <p className="mx-auto max-w-3xl text-gray-400">
              Focused on comfort, professionalism, privacy, and
              personalized coordination.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {features.map((item, index) => (
              <div
                key={index}
                className="rounded-[28px] border border-red-500/10 bg-white/[0.03] p-8 backdrop-blur-xl transition duration-300 hover:border-red-500/30"
              >
                <div className="mb-5 text-3xl text-red-500">
                  {item.icon}
                </div>

                <h4 className="mb-4 text-xl font-bold text-white">
                  {item.title}
                </h4>

                <p className="leading-7 text-gray-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Personalized Selection */}
        <div className="rounded-[35px] border border-red-500/10 bg-gradient-to-br from-white/[0.04] to-transparent p-8 md:p-12 backdrop-blur-xl">
          <div className="mb-10 text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-5 py-2 text-sm text-red-400">
              <FaHeart />
              Personalized Selection
            </span>

            <h3 className="mb-4 text-3xl font-bold text-white md:text-4xl">
              Choose According To Your Preference
            </h3>

            <p className="mx-auto max-w-3xl text-gray-400">
              Different clients have different requirements. Selection
              can be based on preferences and availability.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {preferences.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5"
              >
                <FaCheckCircle className="text-red-500" />
                <span className="text-white">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}