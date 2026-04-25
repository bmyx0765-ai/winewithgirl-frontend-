import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import ProfileGallery from './ProfileGallery';
import ClientReviews from './ClientReviews';
import BookNow from '@/components/BookNow';
import SuggestedProfiles from './SuggestedProfiles';

const GalleryHero = () => {
  return (
    <section className="relative w-full h-[80vh] md:h-[60vh] overflow-hidden flex items-center">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.7) 30%, rgba(0,0,0,0) 70%), url('/path-to-your-model-image.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-16 w-full">
        <div className="max-w-md">
          {/* Profile Name */}
          <h1 
            className="text-white text-[42px] md:text-[56px] font-bold leading-tight"
            style={{ marginBottom: '8px' }}
          >
            Sanvi Shah
          </h1>

          {/* Stats Section */}
          <div className="text-white text-lg md:text-[20px] font-medium space-y-1" style={{ marginBottom: '32px' }}>
            <p>Age : &nbsp; 24 yrs</p>
            <p>Height : &nbsp; 5.5</p>
            <p className="flex items-center gap-2">
              Ratings : &nbsp; 5.0 
              <FontAwesomeIcon icon={faStar} className="text-yellow-400 text-sm" />
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 w-max">
            <button 
              className="bg-[#C80036] hover:bg-[#a0002b] text-white px-10 py-3 rounded-lg text-[18px] font-semibold transition-all shadow-lg active:scale-95"
            >
              Book Now
            </button>
            
            <button 
              className="bg-[#C80036] hover:bg-[#a0002b] text-white px-10 py-3 rounded-lg text-[18px] font-semibold transition-all shadow-lg active:scale-95"
            >
              +91 8765433216
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function GalleryPage() {
  return (
    <main>
      <GalleryHero />
      <ProfileGallery />
      <ClientReviews />
      <SuggestedProfiles />
      <BookNow />
    </main>
  );
}