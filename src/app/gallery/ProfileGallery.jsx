import React from 'react';

// Backend structure example
const profileData = {
  name: "Sanvi",
  gallery: [
    "/path-to-your-model-image.jpg", "/path-to-your-model-image.jpg", "/path-to-your-model-image.jpg",
    "/path-to-your-model-image.jpg", "/path-to-your-model-image.jpg", "/path-to-your-model-image.jpg",
    "/path-to-your-model-image.jpg", "/path-to-your-model-image.jpg", "/path-to-your-model-image.jpg",
    "/path-to-your-model-image.jpg"
  ],
  details: {
    nationality: "Indian Age (24)",
    placeOfService: "Outcall, Incall",
    hairColor: "Brunette",
    bodyType: "Curvy",
    language: "Bengali, Hindi, English",
    location: "Vanivihar"
  },
  pricing: [
    { time: "2 Hours", incall: "10000/-", outcall: "10000/-" },
    { time: "3 Hours", incall: "15000/-", outcall: "15000/-" },
    { time: "Full Night", incall: "35000/-", outcall: "35000/-" }
  ]
};

const ProfileGallery = () => {
  return (
    <section className="bg-white py-12 px-4 md:px-12 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
        
        {/* Left Side: Profile Gallery */}
        <div className="w-full lg:w-2/3">
          <div className="bg-black text-white px-6 py-3 font-bold text-lg mb-6">
            {profileData.name} Profile Gallery
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {profileData.gallery.map((img, index) => (
              <div key={index} className="aspect-[3/4] overflow-hidden rounded-sm shadow-sm group">
                <img 
                  src={img} 
                  alt={`Gallery ${index}`} 
                  className="w-full h-full object-cover transition-transform group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Details & Interaction */}
        <div className="w-full lg:w-1/3 space-y-8">
          
          {/* Profile Details */}
          <div>
            <div className="bg-black text-white px-6 py-3 font-bold text-lg mb-6">
              {profileData.name} Profile Details
            </div>
            <div className="space-y-4 text-[16px]">
              {Object.entries(profileData.details).map(([key, value]) => (
                <p key={key} className="text-gray-800">
                  <span className="text-[#C80036] font-bold capitalize">
                    {key.replace(/([A-Z])/g, ' $1')} : 
                  </span> {value}
                </p>
              ))}
            </div>
          </div>

          {/* Price List Table */}
          <div className="border border-gray-100 rounded-lg overflow-hidden shadow-sm">
            <div className="bg-black text-white px-6 py-3 font-bold text-lg">
              Price List
            </div>
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="p-4 text-[#C80036] font-bold">Time</th>
                  <th className="p-4 text-[#C80036] font-bold text-center">Incall</th>
                  <th className="p-4 text-[#C80036] font-bold text-center">Outcall</th>
                </tr>
              </thead>
              <tbody>
                {profileData.pricing.map((price, idx) => (
                  <tr key={idx} className="border-b border-gray-50 last:border-0 font-medium">
                    <td className="p-4 text-gray-700">{price.time}</td>
                    <td className="p-4 text-center">{price.incall}</td>
                    <td className="p-4 text-center">{price.outcall}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Review Form */}
          <div className="bg-white rounded-lg">
            <div className="bg-black text-white px-6 py-3 font-bold text-lg mb-6">
              Write a Review
            </div>
            <div className="space-y-4">
              <input type="text" placeholder="Name" className="w-full p-3 border border-gray-200 rounded-md outline-none focus:border-[#C80036]" />
              <textarea placeholder="Message" rows="3" className="w-full p-3 border border-gray-200 rounded-md outline-none focus:border-[#C80036]"></textarea>
              <input type="text" placeholder="Rating" className="w-full p-3 border border-gray-200 rounded-md outline-none focus:border-[#C80036]" />
              <button className="bg-[#C80036] text-white px-8 py-3 rounded-md font-bold hover:bg-[#a0002b] transition-all">
                Post Review
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProfileGallery;