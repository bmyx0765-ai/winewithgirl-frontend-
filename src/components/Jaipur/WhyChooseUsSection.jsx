
"use client";

import Image from "next/image";

const features = [
  {
    title: "Verified call girl Profiles",
    description:
      "Every profile is presented with care so clients can explore options confidently. Verification helps maintain quality and trust across the platform.",
  },
  {
    title: "Fast & Easy Booking",
    description:
      "The process is simple. Browse profiles, select a preferred call girl category, connect with the support team, and confirm availability.",
  },
  {
    title: "Complete Privacy",
    description:
      "Client information is handled with discretion. Personal details, communication, and booking preferences remain confidential.",
  },
  {
    title: "Luxury Experience",
    description:
      "Wine With Girl focuses on premium call girl experiences designed around comfort, elegance, and client preferences.",
  },
  {
    title: "24/7 Customer Support",
    description:
      "Support is available for profile guidance, availability checks, booking assistance, and location-based coordination.",
  },
  {
    title: "Hotel & Travel Friendly",
    description:
      "call girls can be arranged for hotels, travel plans, dinner outings, events, and city-based social experiences.",
  },
  {
    title: "Premium Independent call girls",
    description:
      "Clients can explore independent profiles based on age, city, category, personality, and availability.",
  },
  {
    title: "Safe & Professional Service",
    description:
      "Professional behavior, respectful communication, and discreet coordination are central to the platform experience",
  },
];

const services = [
  {
    title: "Dinner Date call girl",
    description:
      "Enjoy a relaxed dinner with a well-spoken and graceful call girl who knows how to make conversations natural and comfortable",
  },
  {
    title: "Travel call girl",
    description:
      "For business trips, weekend getaways, and city tours, travel call girls add ease, confidence, and enjoyment to the journey.",
  },
  {
    title: "Party Escorts",
    description:
      "Party call girls are ideal for club nights, celebrations, private events, and social gatherings where energy and confidence matter.",
  },
  {
    title: "Corporate Event call girl",
    description:
      "Professional call girls can attend business events, formal dinners, networking evenings, and premium gatherings.",
  },
  {
    title: "Weekend call girl",
    description:
      "Weekend call girl is suitable for clients looking to enjoy quality time, city experiences, shopping, dining, or social outings",
  },
  {
    title: "Night Booking",
    description:
      "Night call girl arrangements can be planned in advance based on availability, location, and client comfort",
  },
  {
    title: "Outstation call girl Service",
    description:
      "Clients can request call girls for outstation travel, subject to profile availability and prior coordination.",
  },
  {
    title: "Luxury call girl Experience",
    description:
      "For high-end clients, luxury call girl offers a more refined, premium, and personalized experience.",
  },
];

export default function WhyChooseUsSection() {
  return (
    <section className="relative overflow-hidden bg-black py-28">
      {/* Background */}
      

      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/95 to-black" />

      {/* Glow Effects */}
      <div className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-red-600/10 blur-[180px]" />
      <div className="absolute right-0 bottom-0 h-[500px] w-[500px] rounded-full bg-red-600/10 blur-[180px]" />

      <div className="container relative z-10 mx-auto max-w-7xl px-5 lg:px-10">
        {/* Header */}
        <div className="mx-auto mb-24 max-w-5xl text-center">
          <span className="mb-5 inline-flex rounded-full border border-red-500/20 bg-red-500/10 px-5 py-2 text-sm font-medium text-red-400">
            WHY CHOOSE US
          </span>

          <h2 className="mb-8 text-5xl font-black leading-tight text-white md:text-7xl">
            Why Clients Choose 
            <span className="block bg-gradient-to-r from-red-500 via-red-400 to-red-600 bg-clip-text text-transparent">
              Wine With Girls
            </span>
          </h2>

          <p className="mx-auto max-w-4xl text-lg leading-8 text-gray-400">
            Choosing the right call girl platform is about more than browsing profiles. Clients want privacy, trust, comfort, and a smooth experience from the first interaction to the final arrangement.
          </p>
        </div>

        {/* Zig Zag Features */}
        <div className="mb-32">
          <div className="flex flex-col gap-8">
            {features.map((item, index) => (
              <div
                key={index}
                className={`
                  group relative overflow-hidden
                  rounded-[32px]
                  border border-white/10
                  bg-gradient-to-br
                  from-white/5
                  to-transparent
                  p-8
                  backdrop-blur-xl
                  transition-all duration-500
                  hover:border-red-500/40
                  hover:-translate-y-2

                  ${
                    index % 2 === 0
                      ? "lg:mr-32"
                      : "lg:ml-32"
                  }
                `}
              >
                {/* Big Number */}
                <div className="absolute -right-8 -top-10 text-[140px] font-black text-white/[0.03]">
                  {String(index + 1).padStart(2, "0")}
                </div>

                {/* Glow */}
                <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-red-500/10 blur-3xl" />

                <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-start">
                  {/* Number Circle */}
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-red-500/20 bg-red-500/10 text-xl font-bold text-red-500">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="mb-4 text-3xl font-bold text-white">
                      {item.title}
                    </h3>

                    <p className="max-w-4xl leading-8 text-gray-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="mb-24 h-px w-full bg-gradient-to-r from-transparent via-red-500/30 to-transparent" />

        {/* Services Heading */}
        <div className="mb-20 text-center">
          <span className="mb-5 inline-flex rounded-full border border-red-500/20 bg-red-500/10 px-5 py-2 text-sm font-medium text-red-400">
            PREMIUM SERVICES
          </span>

          <h3 className="mb-6 text-4xl font-bold text-white md:text-5xl">
            Personalized call girl Services
          </h3>

          <p className="mx-auto max-w-4xl text-lg leading-8 text-gray-400">
            Wine With Girl offers premium call girl options for different lifestyle needs. Every arrangement is designed around comfort, privacy, and client preference
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <div
              key={index}
              className="
                group relative overflow-hidden
                rounded-[28px]
                border border-red-500/10
                bg-white/[0.03]
                p-7
                backdrop-blur-xl
                transition-all duration-500
                hover:border-red-500/40
                hover:bg-white/[0.05]
                hover:-translate-y-2
              "
            >
              <div className="mb-5 h-1 w-14 rounded-full bg-gradient-to-r from-red-600 to-red-400" />

              <span className="mb-3 block text-xs font-semibold uppercase tracking-[3px] text-red-400">
                Service {String(index + 1).padStart(2, "0")}
              </span>

              <h4 className="mb-4 text-2xl font-bold text-white">
                {service.title}
              </h4>

              <p className="leading-7 text-gray-400">
                {service.description}
              </p>

              <div className="absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-red-600/5 blur-2xl transition-all duration-500 group-hover:bg-red-600/10" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
