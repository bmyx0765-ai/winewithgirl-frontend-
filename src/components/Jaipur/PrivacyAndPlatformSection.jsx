
"use client";

import {
  FaShieldAlt,
  FaUserShield,
  FaLock,
  FaCheckCircle,
} from "react-icons/fa";

export default function PrivacyAndPlatformSection() {
  return (
    <section className="relative overflow-hidden bg-black py-28">
      {/* Glow Effects */}
      <div className="absolute left-0 top-0 h-[500px] w-[500px] rounded-full bg-red-600/10 blur-[180px]" />
      <div className="absolute right-0 bottom-0 h-[500px] w-[500px] rounded-full bg-red-600/10 blur-[180px]" />

      <div className="container relative z-10 mx-auto max-w-7xl px-5 lg:px-10">
        {/* Privacy Section */}
        <div className="mb-28 grid items-center gap-12 lg:grid-cols-2">
          {/* Left Content */}
          <div>
            <span className="mb-5 inline-flex rounded-full border border-red-500/20 bg-red-500/10 px-5 py-2 text-sm font-medium text-red-400">
              PRIVACY & SECURITY
            </span>

            <h2 className="mb-6 text-4xl font-black text-white md:text-6xl">
              Your Privacy Is
              <span className="block bg-gradient-to-r from-red-500 via-red-400 to-red-600 bg-clip-text text-transparent">
                Our Priority
              </span>
            </h2>

            <p className="mb-6 text-lg leading-8 text-gray-400">
              Privacy is one of the most important parts of a premium call girl platform. Wine With Girl follows a discreet communication process so clients can feel secure while browsing, connecting, and booking.

            </p>

            <p className="leading-8 text-gray-400">
              Client identity, personal preferences, location details, and communication history are treated with confidentiality. The platform also focuses on verified profiles and professional conduct to make the overall experience smoother and safer.
            </p>
          </div>

          {/* Right Cards */}
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-[30px] border border-red-500/10 bg-white/[0.03] p-8 backdrop-blur-xl">
              <FaShieldAlt className="mb-5 text-4xl text-red-500" />
              <h3 className="mb-3 text-xl font-bold text-white">
                Secure Process
              </h3>
              <p className="text-gray-400">
                Designed around privacy and discretion.
              </p>
            </div>

            <div className="rounded-[30px] border border-red-500/10 bg-white/[0.03] p-8 backdrop-blur-xl">
              <FaUserShield className="mb-5 text-4xl text-red-500" />
              <h3 className="mb-3 text-xl font-bold text-white">
                Confidential Information
              </h3>
              <p className="text-gray-400">
                Personal details remain protected.
              </p>
            </div>

            <div className="rounded-[30px] border border-red-500/10 bg-white/[0.03] p-8 backdrop-blur-xl">
              <FaLock className="mb-5 text-4xl text-red-500" />
              <h3 className="mb-3 text-xl font-bold text-white">
                Private Communication
              </h3>
              <p className="text-gray-400">
                Secure and professional coordination.
              </p>
            </div>

            <div className="rounded-[30px] border border-red-500/10 bg-white/[0.03] p-8 backdrop-blur-xl">
              <FaCheckCircle className="mb-5 text-4xl text-red-500" />
              <h3 className="mb-3 text-xl font-bold text-white">
                Verified Profiles
              </h3>
              <p className="text-gray-400">
                Quality-focused profile verification process.
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mb-24 h-px bg-gradient-to-r from-transparent via-red-500/30 to-transparent" />

        {/* Platform Section */}
        <div className="mx-auto mb-24 max-w-5xl text-center">
          <span className="mb-5 inline-flex rounded-full border border-red-500/20 bg-red-500/10 px-5 py-2 text-sm font-medium text-red-400">
            PREMIUM PLATFORM
          </span>

          <h2 className="mb-8 text-4xl font-black text-white md:text-6xl">
            India's Premium Escort &
            <span className="block bg-gradient-to-r from-red-500 via-red-400 to-red-600 bg-clip-text text-transparent">
              call girl Platform
            </span>
          </h2>

          <p className="mb-8 text-lg leading-8 text-gray-400">
            Wine With Girl is built for clients who value privacy, elegance, and professional call girl. The platform connects users with verified call girls for dinner dates, travel, parties, corporate events, nightlife plans, and luxury lifestyle experiences.
          </p>

          <p className="text-lg leading-8 text-gray-400">
           As demand grows for premium escort services in India, clients are looking for platforms that offer better transparency, safer communication, verified profiles, and smooth booking support. Wine With Girl brings these elements together through a refined call girl experience
          </p>
          <p className="text-lg leading-8 text-gray-400">
           From independent escort profiles to luxury call girl services, every section of the platform is designed to help users make confident choices. Whether the requirement is a hotel-friendly call girl, a VIP event partner, or a nightlife call girl, the goal is to deliver a discreet and comfortable experience
          </p>
        </div>

        {/* Features Strip */}
        <div className="mb-24 grid gap-6 md:grid-cols-4">
          {[
            "Verified Profiles",
            "Professional Support",
            "Private Communication",
            "Premium Experience",
          ].map((item, index) => (
            <div
              key={index}
              className="rounded-2xl border border-red-500/10 bg-white/[0.03] p-6 text-center backdrop-blur-xl"
            >
              <h3 className="font-semibold text-white">{item}</h3>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="rounded-[40px] border border-red-500/10 bg-gradient-to-r from-red-950/30 via-black/40 to-red-950/30 p-10 text-center backdrop-blur-xl md:p-16">
          <span className="mb-5 inline-flex rounded-full border border-red-500/20 bg-red-500/10 px-5 py-2 text-sm font-medium text-red-400">
            BOOK ANYTIME
          </span>

          <h2 className="mb-6 text-4xl font-black text-white md:text-6xl">
           Book Premium call girl Services
            <span className="block text-red-500">
              Anytime, Anywhere
            </span>
          </h2>

          <p className="mx-auto mb-10 max-w-3xl text-lg leading-8 text-gray-400">
            Explore verified profiles, choose your preferred category, and enjoy a private, premium, and professional call girl experience across Jaipur and major Indian cities.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <button className="rounded-full bg-gradient-to-r from-red-700 to-red-500 px-8 py-4 font-semibold text-white transition hover:scale-105">
              Explore Profiles
            </button>

            <button className="rounded-full border border-red-500/30 px-8 py-4 font-semibold text-white transition hover:border-red-500">
              Contact Support
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
