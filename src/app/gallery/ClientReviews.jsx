import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';

// Backend API se aane wala data structure
const reviewsData = [
  { id: 1, name: "Raghu Raj Meena", comment: "Very Nice Girl, polite & Respectful", rating: 4 },
  { id: 2, name: "Naman", comment: "Very Nice Girl, polite & Respectful", rating: 4 },
  { id: 3, name: "Shashi Kant", comment: "Very Nice Girl, polite & Respectful", rating: 4 },
  { id: 4, name: "Vijendra", comment: "Very Nice Girl, polite & Respectful", rating: 4 },
  { id: 5, name: "Devendra", comment: "Very Nice Girl, polite & Respectful", rating: 4 },
];

const ClientReviews = () => {
  return (
    <section className="bg-white py-12 px-4 md:px-12 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Main Black Header */}
        <div className="bg-black text-white px-6 py-4 font-bold text-xl mb-8 rounded-sm tracking-wide">
          Client’s Review
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviewsData.map((review) => (
            <div 
              key={review.id} 
              className="flex items-center gap-5 p-5 border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Profile Initial Circle */}
              <div className="w-16 h-16 bg-[#C80036] rounded-full flex-shrink-0 flex items-center justify-center text-white text-2xl font-bold shadow-sm">
                {review.name.charAt(0)}
              </div>

              {/* Review Content */}
              <div className="flex flex-col gap-1">
                <h4 className="text-gray-900 font-bold text-lg leading-tight">
                  {review.name}
                </h4>
                <p className="text-gray-600 text-[15px] font-medium italic">
                  {review.comment}
                </p>
                
                {/* Dynamic Star Ratings */}
                <div className="flex items-center gap-1 mt-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <FontAwesomeIcon 
                      key={i} 
                      icon={faStar} 
                      className="text-[#FFC107] text-sm" 
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ClientReviews;