"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaCheckCircle,
} from "react-icons/fa";

export default function VaishaliHeroSection() {
  return (
    <section className="relative">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/vaishali-nagar/hero.jpg"
          alt="Vaishali Nagar Jaipur"
          fill
          priority
          className="object-cover"
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Luxury Gradient Overlay */}
      {/* <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/80" /> */}

      {/* Glow Effects */}
      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-red-600/20 blur-[140px]" />
      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-red-600/20 blur-[140px]" />

      <div className="container relative z-10 mx-auto max-w-6xl px-5">
        <div className="flex min-h-[70vh] flex-col items-center justify-center py-14 text-center md:min-h-[75vh]">
          
          {/* Location Badge */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-5 py-2 text-xs font-medium text-red-400 backdrop-blur-xl md:text-sm">
            <FaMapMarkerAlt />
            Vaishali Nagar • Jaipur
          </div>

          {/* Heading */}
          <h1 className="max-w-5xl text-4xl font-black  text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Premium Escort Services
            <span className="mt-1 block bg-gradient-to-r from-red-500 via-red-400 to-red-600 bg-clip-text text-transparent">
              Near Vaishali Nagar
            </span>
          </h1>

          {/* Description */}
          <p className="mt-4 max-w-4xl text-base  text-gray-200 md:text-lg">
           Looking for a professional and discreet call girl service in Vaishali Nagar Jaipur? Whether you are staying near Queens Road, Amrapali Circle, Vaibhav Tower, Chitrakoot, Nirman Nagar, or Ajmer Road, we help you connect with friendly and well-mannered female companions for a comfortable and private experience.
          </p>

          {/* Features */}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {[
              "Privacy Focused",
              "Premium Experience",
              "24/7 Support",
              "Easy Coordination",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white backdrop-blur-xl"
              >
                <FaCheckCircle className="text-red-500" />
                {item}
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#profiles"
              className="rounded-full bg-gradient-to-r from-red-700 to-red-500 px-8 py-4 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(239,68,68,0.35)]"
            >
              View Profiles
            </Link>

            <Link
              href="tel:+919999999999"
              className="flex items-center justify-center gap-3 rounded-full border border-white/20 bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:border-red-500 hover:bg-red-500/10"
            >
              <FaPhoneAlt />
              Contact Now
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}