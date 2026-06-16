"use client";

import Image from "next/image";
import { FaStar } from "react-icons/fa";
import { motion } from "framer-motion";

const profiles = [
  { id: 1, name: "Priya Sharma", age: 24, height: "5'6", location: "Jaipur", rating: 4.9, reviews: 125, price: "18,500", image: "/images/girls/girl1.jpg" },
  { id: 2, name: "Ananya Singh", age: 23, height: "5'5", location: "Vaishali Nagar", rating: 4.8, reviews: 98, price: "20,000", image: "/images/girls/girl2.jpg" },
  { id: 3, name: "Riya Kapoor", age: 25, height: "5'7", location: "Mansarovar", rating: 4.9, reviews: 135, price: "22,000", image: "/images/girls/girl3.jpg" },
  { id: 4, name: "Kriti Jain", age: 22, height: "5'4", location: "Malviya Nagar", rating: 5.0, reviews: 180, price: "25,000", image: "/images/girls/girl4.jpg" },
  { id: 5, name: "Meera Verma", age: 24, height: "5'6", location: "Jagatpura", rating: 4.8, reviews: 110, price: "19,500", image: "/images/girls/girl5.jpg" },
  { id: 6, name: "Simran Arora", age: 23, height: "5'7", location: "C-Scheme", rating: 4.9, reviews: 145, price: "21,500", image: "/images/girls/girl6.jpg" },
  { id: 7, name: "Naina Gupta", age: 26, height: "5'8", location: "Raja Park", rating: 4.7, reviews: 90, price: "17,500", image: "/images/girls/girl7.jpg" },
  { id: 8, name: "Pooja Malhotra", age: 24, height: "5'5", location: "Tonk Road", rating: 4.9, reviews: 165, price: "23,000", image: "/images/girls/girl8.jpg" },
];

export default function FeaturedProfilesSection() {
  return (
    <section className="bg-[#050505] py-24 px-6 lg:px-12">
      <div className="container mx-auto">
        {/* Header */}
        <div className="mb-20 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-red-500/20 bg-red-500/5 px-4 py-1.5 text-red-500"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-widest">Verified Premium</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl font-extrabold text-white md:text-6xl mb-6"
          >
            Explore Premium <br className="hidden md:block" />
            <span className="text-red-600">Jaipur</span> Companions
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="mx-auto max-w-xl text-gray-400 text-lg"
          >
            This page will help you find the best girls who are very sophisticated and provide compassionate care to clients.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-4">
          {profiles.map((profile, index) => (
            <motion.div
              key={profile.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0a0a0a] transition-all duration-500 hover:border-red-500/50 hover:shadow-[0_0_30px_rgba(220,38,38,0.15)]"
            >
              {/* Image Container */}
              <div className="relative h-[350px] w-full overflow-hidden">
                <Image
                  src={profile.image}
                  alt={profile.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                <div className="absolute left-4 top-4 rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white backdrop-blur-md border border-white/10">
                  {profile.location}
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-6 -mt-20 relative">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold text-white">{profile.name}</h3>
                  <div className="flex items-center gap-1 bg-yellow-500/10 px-2 py-1 rounded-lg text-yellow-500 text-sm font-bold">
                    <FaStar size={12} /> {profile.rating}
                  </div>
                </div>

                <div className="flex gap-4 text-gray-400 text-sm mb-6">
                  <span className="flex items-center gap-1">{profile.age} Yrs</span>
                  <span className="h-4 w-[1px] bg-white/10"></span>
                  <span>{profile.height}</span>
                </div>

                <div className="mt-auto mb-6 rounded-2xl border border-white/5 bg-white/5 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-400 uppercase tracking-wider">Starting From</span>
                    <span className="text-lg font-bold text-red-500">₹{profile.price}</span>
                  </div>
                  <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-red-600 w-1/2"></div>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="mt-auto flex gap-3">
                  <a href={`https://wa.me/YOUR_PHONE_NUMBER`} target="_blank" className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3 font-bold text-white transition-transform active:scale-95 hover:bg-[#20bd5a]">
                    WhatsApp
                  </a>
                  <a href="tel:+91XXXXXXXXXX" className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-500 py-3 font-bold text-red-500 transition-transform active:scale-95 hover:bg-red-500 hover:text-white">
                    Call
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}