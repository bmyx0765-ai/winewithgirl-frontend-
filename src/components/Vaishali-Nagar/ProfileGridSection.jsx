"use client";

import Image from "next/image";
import {
  FaWhatsapp,
  FaPhoneAlt,
} from "react-icons/fa";

const profiles = [
  {
    name: "Priya Sharma",
    age: 24,
    price: "₹10,000",
    image: "/images/vaishali-nagar/profile1.jpg",
  },
  {
    name: "Ananya Singh",
    age: 23,
    price: "₹12,000",
    image: "/images/vaishali-nagar/profile2.jpg",
  },
  {
    name: "Riya Kapoor",
    age: 25,
    price: "₹15,000",
    image: "/images/vaishali-nagar/profile3.jpg",
  },
  {
    name: "Kajal Verma",
    age: 22,
    price: "₹9,000",
    image: "/images/vaishali-nagar/profile4.jpg",
  },
  {
    name: "Nisha Mehta",
    age: 26,
    price: "₹14,000",
    image: "/images/vaishali-nagar/profile5.jpg",
  },
  {
    name: "Simran",
    age: 24,
    price: "₹11,000",
    image: "/images/vaishali-nagar/profile6.jpg",
  },
  {
    name: "Pooja",
    age: 23,
    price: "₹13,000",
    image: "/images/vaishali-nagar/profile7.jpg",
  },
  {
    name: "Aarohi",
    age: 25,
    price: "₹16,000",
    image: "/images/vaishali-nagar/profile8.jpg",
  },
];

export default function ProfileGridSection() {
  return (
    <section className="relative overflow-hidden bg-black py-20">
      {/* Glow Effects */}
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-red-600/10 blur-[150px]" />
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-red-600/10 blur-[150px]" />

      <div className="container relative z-10 mx-auto max-w-7xl px-5 lg:px-10">
        {/* Heading */}
        <div className="mx-auto mb-14 max-w-4xl text-center">
          <span className="mb-4 inline-block rounded-full border border-red-500/20 bg-red-500/10 px-5 py-2 text-sm text-red-400">
            Premium Profiles
          </span>

          <h2 className="mb-5 text-4xl font-bold text-white md:text-5xl">
            Featured Profiles
          </h2>

          <p className="text-gray-400">
            Browse our featured profile gallery and explore available
            options across Vaishali Nagar Jaipur.
          </p>
        </div>

        {/* Premium Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {profiles.map((profile, index) => (
            <div
              key={index}
              className={`group overflow-hidden rounded-[28px] border border-red-500/10 bg-white/[0.03] backdrop-blur-xl transition-all duration-300 hover:border-red-500/40 hover:-translate-y-1
              ${
                index === 0 || index === 5
                  ? "lg:col-span-2"
                  : ""
              }`}
            >
              <div
                className={`relative overflow-hidden ${
                  index === 0 || index === 5
                    ? "h-[490px]"
                    : "h-[340px]"
                }`}
              >
                <Image
                  src={profile.image}
                  alt={profile.name}
                  fill
                  className="object-cover transition duration-700 "
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  {/* Top Tags */}
                  <div className="mb-3 flex items-center justify-between">
                    <span className="rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white">
                      Available
                    </span>

                    <span className="rounded-full bg-green-600 px-3 py-1 text-xs font-semibold text-white">
                      {profile.price}
                    </span>
                  </div>

                  {/* Name */}
                  <h3 className="text-xl font-bold text-white">
                    {profile.name}
                  </h3>

                  {/* Age */}
                  <p className="mb-4 text-sm text-gray-300">
                    Age {profile.age} • Vaishali Nagar
                  </p>

                  {/* Buttons */}
                  <div className="flex gap-2">
                    <a
                      href="https://wa.me/919999999999"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-1 items-center justify-center rounded-xl bg-green-600 py-2.5 text-white transition hover:bg-green-700"
                    >
                      <FaWhatsapp size={18} />
                    </a>

                    <a
                      href="tel:+919999999999"
                      className="flex flex-1 items-center justify-center rounded-xl bg-red-600 py-2.5 text-white transition hover:bg-red-700"
                    >
                      <FaPhoneAlt size={18} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}