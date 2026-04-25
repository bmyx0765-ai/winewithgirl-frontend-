import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';

// Backend structure example for suggested profiles
const suggestedProfiles = [
  { id: 1, name: "Mehak", age: 25, type: "Petite", height: "5'2", rating: 5, bio: "Warm and easy-going personality for comfortable time in Vapi.", img: "/mehak.jpg" },
  { id: 2, name: "Muskan", age: 22, type: "Model", height: "5'2", rating: 5, bio: "Stylish and charming, ideal for premium outings in Vapi.", img: "/muskan.jpg" },
  { id: 3, name: "Aaisha", age: 24, type: "Slim", height: "5'5", rating: 5, bio: "Friendly, confident, and perfect for relaxed time in Vapi.", img: "/aaisha.jpg" },
  { id: 4, name: "Aaisha", age: 24, type: "Slim", height: "5'5", rating: 5, bio: "Friendly, confident, and perfect for relaxed time in Vapi.", img: "/aaisha.jpg" },
];

const SuggestedProfiles = () => {
  return (
    <section className="bg-white py-16 px-6 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <h2 className="text-center text-[32px] md:text-[40px] font-bold text-black mb-12">
          Other Profile You May Like
        </h2>

        {/* Dynamic Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {suggestedProfiles.map((profile) => (
            <div 
              key={profile.id} 
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.05)] flex flex-col h-full hover:shadow-lg transition-all"
            >
              {/* Profile Image */}
              <div className="h-64 overflow-hidden">
                <img 
                  src={profile.img} 
                  alt={profile.name} 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Card Content */}
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-[22px] font-bold text-gray-900 mb-1">
                  {profile.name}
                </h3>
                
                <p className="text-gray-600 font-semibold text-[15px] mb-2">
                  {profile.age} yrs || {profile.type} || {profile.height}
                </p>

                {/* Star Ratings */}
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(profile.rating)].map((_, i) => (
                    <FontAwesomeIcon 
                      key={i} 
                      icon={faStar} 
                      className="text-yellow-400 text-[13px]" 
                    />
                  ))}
                </div>

                <p className="text-gray-500 text-[13px] leading-relaxed mb-6 flex-grow">
                  {profile.bio}
                </p>

                {/* View Profile Button */}
                <button className="bg-[#C80036] text-white py-2.5 px-6 rounded-lg font-bold text-[15px] hover:bg-[#a0002b] transition-colors w-max shadow-md">
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SuggestedProfiles;