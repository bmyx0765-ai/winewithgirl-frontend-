"use client";
import React from 'react';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import { blogData } from '@/data/blogs';

const BlogSection = () => {
  return (
    <section className="bg-white py-20 px-6 font-sans relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-[32px] md:text-[40px] font-bold text-black">
            Latest from our <span className="text-[#C80036]">Blogs</span>
          </h2>
        </div>

        {/* Sliding Logic Container */}
        <div className="relative mb-16 px-4">
          <Swiper
            modules={[Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            navigation={{
              nextEl: '.swiper-button-next-custom',
              prevEl: '.swiper-button-prev-custom',
            }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="blog-swiper"
          >
            {blogData.map((blog) => (
              <SwiperSlide key={blog.id}>
                {/* Dynamic Link to individual blog */}
                <Link href={`/blogs/${blog.slug}`}>
                  <div className="bg-white rounded-lg overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-gray-100 group cursor-pointer h-full">
                    {/* Image Container */}
                    <div className="relative h-56 overflow-hidden">
                      <img 
                        src={blog.image} 
                        alt={blog.title} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>

                    {/* Content UI */}
                    <div className="p-6">
                      <h3 className="text-[#C80036] text-[20px] font-bold leading-tight mb-3 group-hover:underline">
                        {blog.title}
                      </h3>
                      <p className="text-gray-600 text-[15px] leading-relaxed">
                        {blog.excerpt}
                      </p>
                    </div>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Slider Navigation Controls */}
          <button className="swiper-button-prev-custom absolute left-[-20px] top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-[#C80036] border border-gray-100 hover:bg-[#C80036] hover:text-white transition-all active:scale-90">
            <FontAwesomeIcon icon={faChevronLeft} />
          </button>
          <button className="swiper-button-next-custom absolute right-[-20px] top-1/2 -translate-y-1/2 z-20 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center text-[#C80036] border border-gray-100 hover:bg-[#C80036] hover:text-white transition-all active:scale-90">
            <FontAwesomeIcon icon={faChevronRight} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;