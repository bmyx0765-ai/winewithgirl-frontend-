"use client";

import Image from "next/image";
import {
  FaMapMarkerAlt,
  FaCheckCircle,
} from "react-icons/fa";

const profiles = [
  {
    name: "Profile 01",
    image: "/images/vaishali-nagar/profile1.jpg",
  },
  {
    name: "Profile 02",
    image: "/images/vaishali-nagar/profile2.jpg",
  },
  {
    name: "Profile 03",
    image: "/images/vaishali-nagar/profile3.jpg",
  },
  {
    name: "Profile 04",
    image: "/images/vaishali-nagar/profile4.jpg",
  },
  
];

export default function VaishaliAboutSection() {
  return (
    <section className="relative overflow-hidden bg-black py-20">
      {/* Glow Effects */}
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-red-600/10 blur-[150px]" />
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-red-600/10 blur-[150px]" />

      <div className="container relative z-10 mx-auto max-w-7xl px-5 lg:px-10">

        {/* Desktop Layout */}
        <div className="grid gap-12 lg:grid-cols-2 items-start">
          
          {/* Left Content */}
          <div>
            

            <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
              Premium Services Across
              <span className="block text-red-500">
                Vaishali Nagar Jaipur
              </span>
            </h2>

            <p className="mb-6 leading-8 text-gray-300">
              Our call girl service in Vaishali Nagar Jaipur is designed for travelers, businessmen, tourists, and local clients who want quality time with independent escorts in a safe and discreet environment. From hotel meetups to private apartment visits, we offer personalized support based on your comfort, schedule, and preferences.
            </p>

            <p className="mb-6 leading-8 text-gray-300">
              Vaishali Nagar is one of Jaipur’s premium residential and commercial areas, surrounded by cafes, luxury hotels, shopping centers, lounges, and nightlife destinations. Whether you are staying near Elements Mall, Vaibhav Tower, or premium hotels on Ajmer Road, our service is available across all nearby locations.
            </p>

            <p className="leading-8 text-gray-300">
             We focus on privacy, respectful communication, smooth coordination, and premium companionship experiences for clients looking for VIP escorts in Vaishali Nagar Jaipur.

            </p>

          </div>

          {/* Desktop Premium Image Grid */}
          <div className="hidden lg:grid grid-cols-2 gap-5 self-start">
            {profiles.map((profile, index) => (
              <div
                key={index}
                className={`group overflow-hidden rounded-[28px] border border-red-500/20 bg-white/[0.03]
                `}
              >
                <div
                  className={`relative overflow-hidden ${
                    index === 0 ? "h-[280px]" : "h-[280px]"
                  }`}
                >
                  <Image
                    src={profile.image}
                    alt={profile.name}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                  <div className="absolute bottom-5 left-5">
                    <span className="rounded-full bg-red-600 px-4 py-2 text-xs font-semibold text-white">
                      Available
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Auto Slider */}
        <div className="mt-12 overflow-hidden lg:hidden">
          <div className="flex animate-scroll gap-4">
            {[...profiles, ...profiles].map((profile, index) => (
              <div
                key={index}
                className="relative h-[420px] min-w-[280px] overflow-hidden rounded-[28px] border border-red-500/20"
              >
                <Image
                  src={profile.image}
                  alt={profile.name}
                  fill
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                <div className="absolute bottom-5 left-5">
                  <span className="rounded-full bg-red-600 px-4 py-2 text-xs font-semibold text-white">
                    Available
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      <style jsx>{`
        .animate-scroll {
          animation: scroll 12s linear infinite;
        }

        @keyframes scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}