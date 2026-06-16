"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FaWhatsapp,
  FaStar,
  FaCheckCircle,
} from "react-icons/fa";

export default function HeroSection() {
  return (
   
<section className="relative overflow-hidden py-20">
  
  {/* Background Image */}
  <div className="absolute inset-0">
    <Image
      src="/images/about-bg.jpg"
      alt="Luxury Background"
      fill
      className="object-cover"
    />
  </div>

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/80" />

  {/* Gradient Overlay */}
  <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/80" />

  {/* Red Glow Effects */}
  <div className="absolute left-0 top-20 h-96 w-96 rounded-full bg-red-600/20 blur-[150px]" />
  <div className="absolute right-0 bottom-20 h-96 w-96 rounded-full bg-red-900/20 blur-[150px]" />

  {/* Content */}
  <div className="container relative z-10 mx-auto max-w-6xl px-5">
    
    <div className="grid gap-12 lg:grid-cols-2">

      {/* Left Content */}
      <div>
        <span className="mb-4 inline-block rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm text-red-400 backdrop-blur-xl">
          Premium Experience
        </span>

        <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
          Premium Call Girls in Jaipur
          <span className="block text-red-500">
            for Full Satisfaction
          </span>
        </h2>

        <p className="mb-6 leading-8 text-gray-300">
          If you need premium call girls in Jaipur, then check out the well-mannered and sexy chicks from GirlswithWine. This page will help you find the best girls who are very sophisticated and provide compassionate care to clients
        </p>

        <p className="leading-8 text-gray-300">
           First, we confirm with the clients their requirements, such as the type of girls they want, the time, date, and location. We promise to deliver a smooth and passion-filled night, where no stress is 100% assured
        </p>
      </div>

     {/* Right Image */}
<div className="relative overflow-hidden rounded-[32px] border border-red-500/20">
  <div className="relative h-[550px] w-full">
    <Image
      src="/images/about-girl.jpg"
      alt="Premium Jaipur Profile"
      fill
      className="object-cover transition duration-700 hover:scale-110"
    />
  </div>

  {/* Dark Gradient */}
  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

  {/* Content Overlay */}
  <div className="absolute bottom-0 left-0 right-0 p-8">
    <span className="mb-3 inline-block rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white">
      Premium Verified
    </span>

    <h3 className="mb-2 text-3xl font-bold text-white">
      Exclusive Jaipur Profiles
    </h3>

    <p className="mb-6 text-gray-300">
      Verified, professional and sophisticated companions
      available across Jaipur.
    </p>

    <div className="flex items-center gap-6">
      <div>
        <h4 className="text-2xl font-bold text-red-500">
          250+
        </h4>
        <p className="text-sm text-gray-300">
          Profiles
        </p>
      </div>

      <div>
        <h4 className="text-2xl font-bold text-red-500">
          35+
        </h4>
        <p className="text-sm text-gray-300">
          Locations
        </p>
      </div>

      <div>
        <h4 className="text-2xl font-bold text-red-500">
          24/7
        </h4>
        <p className="text-sm text-gray-300">
          Available
        </p>
      </div>
    </div>
  </div>
</div>

    </div>

    {/* Bottom Content Box */}
    <div className="mt-16 rounded-[30px] border border-red-500/20 bg-white/5 p-8 backdrop-blur-xl md:p-12">
      <p className="mb-6 leading-8 text-gray-300">
        You can directly contact us at the given number, and we will coordinate to understand what you need. Our drivers will drop off the girls at your location at the given time. Clients do not need to stress about anything.
      </p>

      <p className="mb-6 leading-8 text-gray-300">
        You visit the girls directly, and we promise that our girls are well-mannered and compassionate to provide a satisfying time with men
      </p>

      <p className="leading-8 text-gray-300">
        In case you are interested in booking the Jaipur call girls, then scroll to check out the profiles. We have the same pictures of our girls, and all the girls are verified. Your identity is completely secured and kept secret in our data. We will never reveal your identity under any circumstances to anyone.
      </p>
    </div>

  </div>
</section>


  );
}