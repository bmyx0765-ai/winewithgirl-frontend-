"use client";

import {
  FaHotel,
  FaMoon,
  FaMapMarkerAlt,
  FaBuilding,
  FaCheckCircle,
} from "react-icons/fa";

const hotelAreas = [
  "Queens Road",
  "Amrapali Circle",
  "Vaibhav Tower",
  "Chitrakoot",
  "Nirman Nagar",
  "Gandhi Path",
  "Ajmer Road",
  "Elements Mall Area",
];

const lateNightServices = [
  "Night Stays",
  "Private Hotel Meetings",
  "Lounge & Club Companionship",
  "Dinner Dates",
  "Weekend Relaxation",
  "Corporate Traveler Support",
];

const serviceAreas = [
  "Vaishali Nagar",
  "Amrapali Circle",
  "Queens Road",
  "Chitrakoot",
  "Nirman Nagar",
  "Gandhi Path",
  "Ajmer Road",
  "Elements Mall",
  "Shyam Nagar",
  "Sodala",
  "Civil Lines",
];

const visitLocations = [
  "Hotels",
  "Private Apartments",
  "Farmhouses",
  "Guest Houses",
  "Business Stays",
  "Luxury Accommodations",
];

export default function VaishaliLocationsSection() {
  return (
    <section className="relative overflow-hidden bg-black py-24">
      {/* Background Glow */}
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-red-600/10 blur-[150px]" />
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-red-600/10 blur-[150px]" />

      <div className="container relative z-10 mx-auto max-w-7xl px-5 lg:px-10">
        {/* Header */}
        <div className="mx-auto mb-20 max-w-4xl text-center">
          <span className="mb-4 inline-flex rounded-full border border-red-500/20 bg-red-500/10 px-5 py-2 text-sm font-medium text-red-400">
            Premium Locations
          </span>

          <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
            Best Hotels & Popular Areas
            <span className="block text-red-500">
              In Vaishali Nagar Jaipur
            </span>
          </h2>

          <p className="text-lg leading-8 text-gray-400">
            Explore premium locations, hotel-friendly areas, and nearby
            destinations around Vaishali Nagar known for comfort,
            convenience, nightlife, and modern lifestyle experiences.
          </p>
        </div>

        {/* Hotels Section */}
        <div className="mb-20 grid gap-8 lg:grid-cols-2">
          <div className="rounded-[32px] border border-red-500/10 bg-white/[0.03] p-8 backdrop-blur-xl">
            <div className="mb-6 flex items-center gap-3">
              <FaHotel className="text-3xl text-red-500" />
              <h3 className="text-3xl font-bold text-white">
                Best Hotels for Stay
              </h3>
            </div>

            <p className="mb-8 leading-8 text-gray-400">
              Vaishali Nagar is known for premium hotels, cafes,
              restaurants, nightlife destinations, and modern residential
              communities. Visitors often choose this area because of its
              connectivity and private accommodations.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              {hotelAreas.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <FaCheckCircle className="text-red-500" />
                  <span className="text-white">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Late Night Services */}
          <div className="rounded-[32px] border border-red-500/10 bg-white/[0.03] p-8 backdrop-blur-xl">
            <div className="mb-6 flex items-center gap-3">
              <FaMoon className="text-3xl text-red-500" />
              <h3 className="text-3xl font-bold text-white">
                Late Night Services
              </h3>
            </div>

            <p className="mb-8 leading-8 text-gray-400">
              Many visitors prefer evening and late-night arrangements
              after work schedules, travel plans, meetings, or social
              events. Flexible timings help create a comfortable
              experience.
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              {lateNightServices.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <FaCheckCircle className="text-red-500" />
                  <span className="text-white">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Service Areas */}
        <div className="mb-20 rounded-[35px] border border-red-500/10 bg-white/[0.03] p-8 md:p-12 backdrop-blur-xl">
          <div className="mb-10 text-center">
            <div className="mb-4 flex justify-center">
              <FaMapMarkerAlt className="text-4xl text-red-500" />
            </div>

            <h3 className="mb-4 text-4xl font-bold text-white">
              Service Availability Near
              <span className="block text-red-500">
                Amrapali Circle & Nearby Areas
              </span>
            </h3>

            <p className="mx-auto max-w-4xl text-gray-400">
              Coverage is available across major residential,
              commercial, and lifestyle destinations around Vaishali
              Nagar and surrounding areas.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {serviceAreas.map((area) => (
              <div
                key={area}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-center transition duration-300 hover:border-red-500/30"
              >
                <span className="font-medium text-white">
                  {area}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Premium Visits Section */}
        <div className="rounded-[35px] border border-red-500/10 bg-gradient-to-br from-white/[0.05] to-transparent p-8 md:p-12 backdrop-blur-xl">
          <div className="mb-12 text-center">
            <div className="mb-4 flex justify-center">
              <FaBuilding className="text-4xl text-red-500" />
            </div>

            <h3 className="mb-4 text-4xl font-bold text-white">
              Premium Apartment & Hotel Visits
            </h3>

            <p className="mx-auto max-w-4xl text-gray-400">
              Designed to maintain a comfortable, respectful, and
              premium experience across different accommodation types
              and stay locations.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visitLocations.map((item) => (
              <div
                key={item}
                className="rounded-3xl border border-red-500/10 bg-white/[0.03] p-6 text-center transition duration-300 hover:border-red-500/30"
              >
                <FaCheckCircle className="mx-auto mb-4 text-2xl text-red-500" />

                <h4 className="text-xl font-semibold text-white">
                  {item}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}