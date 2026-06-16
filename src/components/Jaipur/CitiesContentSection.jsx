
"use client";



const cities = [
  {
    name: "Delhi Escorts",
    description:
      "Delhi offers a strong demand for premium call girls for events, business dinners, travel plans, and nightlife experiences.",
   
  },
  {
    name: "Mumbai Escorts",
    description:
      "Mumbai call girls are known for their stylish personality, professional appearance, and comfort in luxury social settings.",
    
  },
  {
    name: "Jaipur Escorts",
    description:
      "Jaipur call girls are ideal for clients looking for elegant company across hotels, events, dinner dates, and private social plans.",
    
  },
  {
    name: "Bangalore Escorts",
    description:
      "Bangalore has a growing demand for modern, confident, and professional call girls for corporate events, travel, and social outings",
    
  },
  {
    name: "Hyderabad Escorts",
    description:
      "Hyderabad call girls are suitable for premium lifestyle meetings, hotel-friendly call girl, and event-based arrangements",
    
  },
  {
    name: "Pune Escorts",
    description:
      "Pune offers a mix of youthful, elegant, and professional call girls for casual meetings, events, and weekend plans",
    
  },
  {
    name: "Kolkata Escorts",
    description:
      "Kolkata call girls are appreciated for charm, warmth, communication, and cultured social presence.",
    
  },
  {
    name: "Ahmedabad Escorts",
    description:
      "Ahmedabad clients can explore verified call girls for travel, dinner dates, social events, and private arrangements.",
   
  },
  {
    name: "Chandigarh Escorts",
    description:
      "Chandigarh call girls are suitable for premium parties, luxury events, and relaxed social call girl.",
   
  },
  {
    name: "Goa Escorts",
    description:
      "Goa call girls are popular for travel support, beach parties, nightlife experiences, and luxury vacation call girl",
    
  },
];

export default function CitiesContentSection() {
  return (
    <section className="relative overflow-hidden bg-black py-24">
      {/* Red Glow */}
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-red-600/10 blur-[150px]" />
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-red-700/10 blur-[150px]" />

      <div className="container relative z-10 mx-auto max-w-6xl px-5 lg:px-10">
        {/* Heading */}
        <div className="mb-20 text-center">
          <span className="mb-4 inline-block rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm font-medium text-red-400">
            Available Across India
          </span>

          <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
            Escort Services Available Across India
          </h2>

          <p className="mx-auto max-w-4xl text-lg leading-8 text-gray-300">
           Wine With Girl is designed for clients looking for premium call girl services across major Indian cities. The platform helps users explore verified profiles, compare categories, and connect through a smooth and private process.

          </p>
        </div>

        {/* Content List */}
        <div className="space-y-12">
          {cities.map((city, index) => (
            <div
              key={index}
              className="border-l-4 border-red-600 pl-6"
            >
              
                <h3 className="mb-3 text-3xl font-bold text-white transition hover:text-red-500">
                  {city.name}
                </h3>
             

              <p className="max-w-5xl leading-8 text-gray-300">
                {city.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
