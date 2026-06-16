"use client";

import {
  FaCheckCircle,
  FaStar,
} from "react-icons/fa";

const services = [
  "Dinner Dates",
  "Hotel Visits",
  "Business Trip Companionship",
  "Social Outings",
  "Private Apartment Meetings",
  "Night Stay Arrangements",
  "Travel Companionship",
  "Weekend Leisure Time",
];

export default function IndependentGirlsSection() {
  return (
    <section className="relative overflow-hidden bg-black py-20">
      {/* Glow */}
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-red-600/10 blur-[150px]" />
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-red-600/10 blur-[150px]" />

      <div className="container relative z-10 mx-auto max-w-7xl px-5 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-2">

          {/* Left Content */}
          <div>
            <span className="mb-4 inline-flex rounded-full border border-red-500/20 bg-red-500/10 px-5 py-2 text-sm text-red-400">
              Premium Profiles
            </span>

            <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
              Independent Girls Available in
              <span className="block text-red-500">
                Vaishali Nagar
              </span>
            </h2>

            <p className="mb-6 leading-8 text-gray-300">
              We offer access to independent escorts in Vaishali Nagar who are confident, educated, polite, and experienced in maintaining a comfortable atmosphere. Every female companion is selected carefully to ensure professionalism, respectful communication, and client comfort.

            </p>

            <p className="mb-6 leading-8 text-gray-300">
              Every companion is selected carefully to ensure
              professionalism, respectful communication, and client
              comfort throughout the experience.
            </p>

            <p className="leading-8 text-gray-300">
              Whether you prefer a glamorous companion for an evening
              event or someone friendly for relaxed conversations and
              quality time, suitable options are available based on
              individual preferences.
            </p>
          </div>

          {/* Right Card */}
          <div className="rounded-[30px] border border-red-500/20 bg-white/[0.03] p-8 backdrop-blur-xl">
            <div className="mb-6 flex items-center gap-3">
              <FaStar className="text-red-500" />
              <h3 className="text-2xl font-bold text-white">
                Available Services
              </h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {services.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <FaCheckCircle className="text-red-500" />
                  <span className="text-gray-200">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Highlight */}
        <div className="mt-12 rounded-[30px] border border-red-500/20 bg-gradient-to-r from-red-950/30 to-black p-8 backdrop-blur-xl">
          <h3 className="mb-4 text-2xl font-bold text-white">
            Personalized Experience
          </h3>

          <p className="leading-8 text-gray-300">
            Clients looking for premium companionship experiences can
            explore different profile categories and connect through a
            smooth, private, and professionally coordinated process.
          </p>
        </div>
      </div>
    </section>
  );
}