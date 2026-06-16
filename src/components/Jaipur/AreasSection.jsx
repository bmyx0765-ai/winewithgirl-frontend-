"use client";

import Link from "next/link";

const jaipurAreas = [
  "Malviya Nagar",
  "Vaishali Nagar",
  "Mansarovar",
  "Jagatpura",
  "Tonk Road",
  "C-Scheme",
  "Raja Park",
  "Bani Park",
  "Vidhyadhar Nagar",
  "Jhotwara",
  "Sodala",
  "Shyam Nagar",
  "Ajmer Road",
  "Sanganer",
  "Sitapura",
  "Pratap Nagar",
  "Civil Lines",
  "Adarsh Nagar",
  "Jawahar Nagar",
  "MI Road",
  "Kalwar Road",
  "Sirsi Road",
  "Gopalpura",
  "Mahesh Nagar",
  "Durgapura",
  "Patrakar Colony",
  "Muhana",
  "Lal Kothi",
  "Transport Nagar",
  "Amer Road",
];

const createSlug = (text) => {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
};

export default function AreasSection() {
  return (
    <section className="relative overflow-hidden bg-black py-20">
      {/* Glow Effects */}
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-red-600/10 blur-[150px]" />
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-red-600/10 blur-[150px]" />

      <div className="container relative z-10 mx-auto px-5 lg:px-10">
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-4xl text-center">
          <span className="mb-4 inline-block rounded-full border border-red-500/20 bg-red-500/10 px-5 py-2 text-sm text-red-400">
            Jaipur Locations
          </span>

          <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
            Popular Areas in Jaipur
          </h2>

          <p className="text-lg leading-8 text-gray-400">
            Explore profiles and services across popular Jaipur locations.
            Find your preferred area and browse available options.
          </p>
        </div>

        {/* Areas Grid */}
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {jaipurAreas.map((area) => {
            const slug = createSlug(area);

            return (
              <Link
                key={slug}
                href={`/location/jaipur/${slug}`}
                className="group flex h-20 items-center justify-center rounded-2xl border border-red-500/10 bg-white/[0.03] p-5 text-center backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-red-500/40 hover:bg-red-500/5"
              >
                <span className="font-medium text-white transition-colors duration-300 group-hover:text-red-400">
                  {area}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Bottom Content */}
        <div className="mx-auto mt-20 max-w-5xl rounded-[30px] border border-red-500/10 bg-white/[0.03] p-8 text-center backdrop-blur-xl">
          <h3 className="mb-4 text-3xl font-bold text-white">
            Coverage Across Jaipur
          </h3>

          <p className="leading-8 text-gray-400">
            Services are available across major residential areas,
            commercial hubs, business districts, and popular neighborhoods
            throughout Jaipur. Browse location-specific pages to explore
            more information about each area.
          </p>
        </div>
      </div>
    </section>
  );
}