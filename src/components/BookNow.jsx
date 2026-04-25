import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone, faEnvelope, faArrowRight } from '@fortawesome/free-solid-svg-icons';

const BookNow = () => {
  return (
    <section className="bg-[#F8E9EB] py-20 px-6 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* TOP HEADER SECTION */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-semibold text-black uppercase tracking-tight inline-block border-b-2 border-black pb-1 mb-8">
            Ready to meet your perfect companion?
          </h2>
          <p className="text-gray-800 text-lg md:text-xl font-light">
            Contact us now to book an unforgettable experience with one of our elite, 
            verified escorts. Your privacy is 100% guaranteed.
          </p>
        </div>

        {/* BOTTOM ACTION SECTION */}
        <div className="w-full flex flex-col md:flex-row items-center justify-between mt-4 gap-8">
          
          {/* BUTTON */}
          <div className="flex-1 flex justify-start">
            <button className="bg-[#C40233] hover:bg-[#a3022a] text-white px-10 py-4 rounded-xl flex items-center gap-4 transition-all duration-300 shadow-lg shadow-black/20 font-medium text-xl group">
              BOOK NOW 
              <FontAwesomeIcon 
                icon={faArrowRight} 
                className="text-lg transition-transform group-hover:translate-x-2" 
              />
            </button>
          </div>

          {/* CONTACT INFO */}
          <div className="flex flex-col gap-3 text-lg md:text-xl">
            <div className="flex items-center gap-4">
              <FontAwesomeIcon 
                icon={faPhone} 
                className="text-[#0018CC] rotate-90" 
              />
              <a 
                href="tel:+910000000000" 
                className="text-black font-normal hover:text-[#C40233] transition-colors"
              >
                +91-0000000000
              </a>
            </div>

            <div className="flex items-center gap-4">
              <FontAwesomeIcon 
                icon={faEnvelope} 
                className="text-[#0018CC]" 
              />
              <a 
                href="mailto:contact@escortagency.com" 
                className="text-black font-normal underline underline-offset-2 hover:text-[#C40233] transition-colors"
              >
                contact@escortagency.com
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BookNow;