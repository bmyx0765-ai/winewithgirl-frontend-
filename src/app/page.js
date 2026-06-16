"use client";
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faCrown, faBriefcase, faMoon, faArrowRight, faLightbulb, faGear, faUserGear } from '@fortawesome/free-solid-svg-icons';
import { faArrowRightLong } from '@fortawesome/free-solid-svg-icons';
import BookNow from '@/components/BookNow';
import FaqComponent from '@/components/FaqComponent';
import BlogSection from '@/components/BlogSection';
import BeautifulGirlsSection from '@/components/HomePage/BeautifulGirlsSection';
import CategoriesSection from '@/components/HomePage/CategoriesSection';
import FeaturesQualitiesSection from '@/components/HomePage/FeaturesQualitiesSection';
import FunServicesSection from '@/components/HomePage/FunServicesSection';
import BookingServiceSectionV2 from '@/components/HomePage/BookingServiceSectionV2';
import IntroServiceSection from '@/components/HomePage/IntroServiceSection';

const faqs = [
  {
    question: "What are the types of females does your call girl agency in Jaipur provide? ",
    answer: "We are an experienced and professional call girls service in Jaipur, which has served more than thousands of clients in the past. Knowing the preferences of clients, we have come up with a large female portfolio, where you have airhostesses, housewives, college girls, high-profile VIP escorts, mature girls, independent call girls, Russian call girls, etc. Every client we have served has complimented our girls and us for the services they have provided."
  },
  {
    question: "What are the rates for call girl service in Jaipur?",
    answer: "There are females available at different prices. For example, you can book a housewife call girl in 5000rs, also, a russian call girl booking will cost about 20000 in the beginning. Every girl has a different price based on their quality and features. You contact our call girls service agent and share your preferences. He will share a portfolio where the girls match your preferences with their separate prices."
  },
  {
    question: "Do you share photos of call girls before booking?",
    answer: "Yes, we have a wide portfolio of different types of cal girls. Once you tell us about your needs, we will share the portfolio where the details and pictures of the girls are already shown. We promise to send the girls the same as you’ve selected from the portfolio. "
  },
  {
    question: "Do you take care of the hygiene of call girls? ",
    answer: "Yes, we do care about the hygiene and health of the call girls. Our females undergo regular medical check-ups, where we ensure that they are perfectly healthy to make physical contact with men. "
  },
  {
    question: "Do you provide call girls in 5-star hotels?",
    answer: "We have contacts at different 5-star hotels and luxury resorts, where our hot women serve clients. If you want a safe, private, and confidential luxury setup with call girls, then tell our agent about it. He will arrange your meeting, set up the romantic aesthetics and vibe, which makes you feel warmer, more comfortable, and more satisfied. "
  }
];

const HomeHero = () => {
  const checkItems = [
    "100% Verified Profiles",
    "Privacy & Confidentiality",
    "Exclusive & Safe Experiences"
  ];

  return (
    <section className="relative h-[700px] w-full bg-[#0b0b0b] flex items-center overflow-hidden font-sans">

      {/* Background Image (RIGHT SIDE) */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-no-repeat bg-right bg-cover"
          style={{
            backgroundImage: `url('/your-about-hero.jpg')`,
          }}
        />

        {/* LEFT GRADIENT OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0b0b] via-[#0b0b0bcc] to-transparent" />
      </div>

      {/* CONTENT */}
      <div className="relative z-10 max-w-7xl px-10 md:px-20">
        <div className="max-w-2xl mx-auto">

          {/* HEADING */}
          <h1 className="text-4xl md:text-6xl font-semibold text-white  mb-6">
            Premium <span className="text-[#C40234]">Companion<br /> Services</span> in India
          </h1>

          {/* SUBTEXT */}
          <p className="mt-5 text-gray-300 text-[17px] md:text-[20px] opacity-90">
            Explore Verified & Discreet Companions in Top cities
          </p>

          {/* CHECKLIST */}
          <div className="mb-8 mt-8 space-y-2">
            {checkItems.map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <FontAwesomeIcon
                  icon={faCheck}
                  className="text-white text-[12px] opacity-80"
                />
                <span className="text-white text-[15px] md:text-[16px] font-light opacity-90">
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* Call to Action Buttons - Left Aligned */}
          <div className=" flex flex-col sm:flex-row items-center justify-start gap-4">
            <button className="w-full sm:w-auto bg-[#C40234] hover:bg-[#a3012a] text-white px-8 py-3 rounded-lg font-medium text-lg transition-all shadow-lg active:scale-95">
              Find Companions
            </button>

            <button className="w-full sm:w-auto bg-[#D67B1B] hover:bg-[#b56816] text-white px-8 py-3 rounded-lg font-medium text-lg transition-all shadow-lg active:scale-95">
              About us
            </button>
          </div>
        </div>
      </div>

      {/* BOTTOM FADE */}
      <div className="absolute bottom-0 w-full h-28 bg-gradient-to-t from-[#0b0b0b] to-transparent pointer-events-none" />
    </section>
  );
};

const SearchBar = () => {
  return (
    <div className="relative z-20 max-w-7xl mx-auto px-6">
      {/* Negative margin top isse section ke upar le jayega */}
      <div
        className="bg-white rounded-2xl p-6 md:p-10 shadow-[0_15px_50px_-15px_rgba(0,0,0,0.15)] flex flex-wrap md:flex-nowrap items-center gap-4 border border-gray-100"
        style={{ marginTop: '-60px' }} // Manual style safety agar Tailwind class issue kare
      >
        {/* Select City */}
        <div className="w-full md:flex-1">
          <select className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-700 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 appearance-none cursor-pointer bg-[url('https://cdn0.iconfinder.com/data/icons/ios-7-icons/50/down-512.png')] bg-[length:12px] bg-[right_15px_center] bg-no-repeat">
            <option>Select City</option>
            <option>Mumbai</option>
            <option>Delhi</option>
          </select>
        </div>

        {/* Select Type */}
        <div className="w-full md:flex-1">
          <select className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-700 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 appearance-none cursor-pointer bg-[url('https://cdn0.iconfinder.com/data/icons/ios-7-icons/50/down-512.png')] bg-[length:12px] bg-[right_15px_center] bg-no-repeat">
            <option>Select Type</option>
            <option>Premium</option>
            <option>VIP</option>
          </select>
        </div>

        {/* Price Range */}
        <div className="w-full md:flex-1">
          <select className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-gray-700 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 appearance-none cursor-pointer bg-[url('https://cdn0.iconfinder.com/data/icons/ios-7-icons/50/down-512.png')] bg-[length:12px] bg-[right_15px_center] bg-no-repeat">
            <option>Price Range</option>
            <option>High to Low</option>
            <option>Low to High</option>
          </select>
        </div>

        {/* Search Button */}
        <button className="w-full md:w-auto bg-[#0019B8] hover:bg-[#0018a8] text-white font-semibold px-12 py-3 rounded-lg transition-all duration-300 shadow-lg active:scale-95">
          Search
        </button>
      </div>
    </div>
  );
};

const CompanionGrid = () => {

  // Dynamic Data Const
  const profiles = [
    {
      id: 1,
      name: "Mumbai VIP Companion",
      image: "/mumbai-girl.jpg", // Public folder mein image ka path
      features: ["Elegant", "Verified", "Premium"],
      price: "8000",
    },
    {
      id: 2,
      name: "Delhi Luxury Companion",
      image: "/delhi-girl.jpg",
      features: ["Discreet", "Classy", "Professional"],
      price: "7000",
    },
    {
      id: 3,
      name: "Bangalore elite Companion",
      image: "/bangalore-girl.jpg",
      features: ["Friendly", "Verified", "Exclusive"],
      price: "6500",
    },
    {
      id: 4,
      name: "Goa Beach Companion",
      image: "/goa-girl.jpg",
      features: ["Fun", "Travel", "Premium"],
      price: "9000",
    },
    // Image ke hisaab se 12 items render karne ke liye isi data ko repeat kar sakte hain
  ];

  // Image mein 3 rows aur 4 columns dikh rahe hain, 
  // toh hum isi array ko 3 baar map kar sakte hain ya pure 12 items dal sakte hain.
  const displayProfiles = [...profiles, ...profiles, ...profiles];

  return (
    <section className="bg-white py-16 px-6 font-sans">
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <h2 className="text-center text-3xl md:text-[32px] font-bold mb-12">
          <span className="text-[#C80036]">Featured</span> Companion Profiles
        </h2>

        {/* Grid Layout (4 columns on desktop, 2 on tablet, 1 on mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {displayProfiles.map((profile, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.1)] border border-gray-100 transition-transform hover:scale-[1.02]"
            >
              {/* Profile Image */}
              <div className="h-[220px] w-full relative">
                <img
                  src={profile.image}
                  alt={profile.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content Box */}
              <div className="p-5">
                <h3 className="text-[17px] font-bold text-gray-900 mb-3 tracking-tight">
                  {profile.name}
                </h3>

                {/* Features List */}
                <ul className="mb-4 space-y-1">
                  {profile.features.map((feature, i) => (
                    <li key={i} className="text-gray-600 text-[13px] flex items-center">
                      <span className="mr-2">•</span> {feature}
                    </li>
                  ))}
                </ul>

                {/* Price Section */}
                <div className="flex items-center justify-between mt-4 border-t pt-3 border-gray-300">
                  <p className="text-[#C80036] font-bold text-lg">
                    {profile.price}/- <span className="text-gray-500 text-[13px] font-normal">per night</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center py-10">
          <button
            className="
          flex items-center justify-center gap-10
          bg-[#C40234] hover:bg-[#a3012a] 
          text-white text-[22px] font-normal 
          px-10 py-3 
          rounded-[12px] 
          transition-all duration-300
          shadow-[0_10px_20px_rgba(0,0,0,0.2)] 
          active:shadow-inner active:scale-[0.98]
          min-w-[400px]
        "
          >
            <span className="tracking-wide">View more profiles</span>

            {/* Thin Arrow Icon */}
            <FontAwesomeIcon
              icon={faArrowRightLong}
              className="text-2xl font-light"
            />
          </button>
        </div>
      </div>
    </section>
  );
};

const ExclusiveServices = () => {
  const services = [
    {
      title: "VIP Companions",
      subtitle: "Elegant & Professional Partners",
      icon: faCrown,
    },
    {
      title: "Travel Companions",
      subtitle: "Perfect partners for your trips",
      icon: faBriefcase,
    },
    {
      title: "Dinner Dates",
      subtitle: "Sophisticated & memorable evenings",
      icon: faMoon,
    }
  ];
  return (
    <section className="bg-white py-16 font-sans">
      <div className="mx-auto text-center">

        {/* Section Heading */}
        <h2 className="text-[36px] md:text-[42px] font-bold text-black mb-2 tracking-tight">
          Our <span className="text-[#C80036]">Exclusive</span> Services
        </h2>
        <p className="text-gray-600 text-lg mb-12">
          Experience Luxury & Discretion
        </p>

        {/* Background Image Container */}
        <div
          className="relative w-full rounded-2xl overflow-visible min-h-[400px] flex items-center justify-center bg-cover bg-center"
          style={{
            backgroundImage: `url('/your-services-bg.jpg')`, // Replace with your image
            backgroundAttachment: 'fixed' // Optional: Parallax effect ke liye
          }}
        >
          {/* Dark Overlay for background image brightness control */}
          <div className="absolute inset-0 bg-black/30" />

          {/* Cards Grid */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 px-4 md:px-10 w-full translate-y-0">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-10 flex flex-col items-center shadow-2xl transition-all duration-300 hover:-translate-y-2 group relative"
              >
                {/* Top Right Arrow Button */}
                <div className="absolute top-4 right-4 bg-[#C80036] text-white w-10 h-10 rounded-full flex items-center justify-center cursor-pointer shadow-lg group-hover:bg-black transition-colors">
                  <FontAwesomeIcon icon={faArrowRight} className="text-sm" />
                </div>

                {/* Main Icon */}
                <div className="text-[#F6B93B] text-[70px] mb-8 drop-shadow-sm">
                  <FontAwesomeIcon icon={service.icon} />
                </div>

                {/* Text Content */}
                <h3 className="text-[#C80036] text-[24px] font-bold mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-[16px] font-medium">
                  {service.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const whyChooseData = [
    {
      title: "100% Safe & Discreet",
      desc: "Your privacy is our top priority. We ensure complete confidentiality at every step.",
      icon: faLightbulb
    },
    {
      title: "Top Rated Escorts",
      desc: "Verified profile, genuine photos & verified ratings - only the best companions to you.",
      icon: faGear
    },
    {
      title: "Available in your city",
      desc: "Instant bookings across major cities with local models ready to meet discreetly.",
      icon: faUserGear
    }
  ];
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-[32px] md:text-[40px] font-bold text-black mb-4">
          Why Choose our <span className="text-[#C80036]">Escort Services</span>
        </h2>
        <p className="text-gray-600 max-w-4xl mx-auto text-[16px] md:text-[17px] mb-16 leading-relaxed">
          We Understand what our clients looking for- discrution, quality and unforgettable companionship. Our team is dedicated in providing safe, elite and private escort experience that match your unique preferences.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {whyChooseData.map((item, index) => (
            <div key={index} className="flex flex-col items-center">
              {/* Yellow Circle Icon */}
              <div className="w-20 h-20 bg-[#F2C94C] rounded-full flex items-center justify-center mb-8 shadow-sm">
                <FontAwesomeIcon icon={item.icon} className="text-black text-2xl" />
              </div>
              <h3 className="text-[#C80036] text-[22px] font-bold mb-4">
                {item.title}
              </h3>
              <p className="text-gray-700 leading-relaxed text-[15px] md:text-[16px]">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CityMapSection = () => {
  const cities = [
    { id: "01", name: "Mumbai Escorts", color: "text-[#C80036]", pinColor: "bg-[#C80036]", pos: "top-[40%] left-[18%]" },
    { id: "02", name: "Chandigarh Escorts", color: "text-[#009DDC]", pinColor: "bg-[#009DDC]", pos: "top-[65%] left-[28%]" },
    { id: "03", name: "Delhi Escorts", color: "text-[#800040]", pinColor: "bg-[#800040]", pos: "top-[30%] left-[48%]" },
    { id: "04", name: "Nagpur Escorts", color: "text-[#8CC63F]", pinColor: "bg-[#8CC63F]", pos: "top-[58%] left-[52%]" },
    { id: "05", name: "Kota Escorts", color: "text-[#F7941D]", pinColor: "bg-[#F7941D]", pos: "top-[35%] left-[68%]" },
    { id: "06", name: "Surat Escorts", color: "text-[#0054A6]", pinColor: "bg-[#0054A6]", pos: "top-[68%] left-[82%]" },
  ];
  return (
    <section className="bg-white py-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto text-center">

        {/* Heading Section */}
        <h2 className="text-[32px] md:text-[42px] font-bold mb-4 tracking-tight">
          <span className="text-[#C80036]">ESCORTS</span> Available across top cities in India
        </h2>
        <p className="text-gray-600 max-w-4xl mx-auto text-[16px] mb-16 leading-relaxed">
          We provide discreet and premium companionship services across major cities in India.
          Choose your preferred location and find the right company for your time.
        </p>

        {/* Map Container */}
        <div className="relative w-full max-w-5xl mx-auto aspect-[16/9] md:aspect-[2/1]">
          {/* World Map Background (Light Blue/Grey) */}
          <img
            src="/world-map-vector.jpg"
            alt="Map"
            className="w-full h-full object-cover opacity-100"
          />
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonialData = [
    { id: 1, name: "Raghu Raj Meena", text: "Had a wonderful evening in Delhi - everything was smooth, respectful and as expected", bgColor: "bg-[#C80036]" },
    { id: 2, name: "Tapuu Shah", text: "Had a wonderful evening in Delhi - everything was smooth, respectful and as expected", bgColor: "bg-[#F2A154]" },
    { id: 3, name: "Dhruv Soni", text: "Had a wonderful evening in Delhi - everything was smooth, respectful and as expected", bgColor: "bg-[#0020C2]" },
    { id: 4, name: "Shashi Kant", text: "Had a wonderful evening in Delhi - everything was smooth, respectful and as expected", bgColor: "bg-[#D1741E]" },
    { id: 5, name: "Naman Soni", text: "Had a wonderful evening in Delhi - everything was smooth, respectful and as expected", bgColor: "bg-[#0020C2]" },
    { id: 6, name: "Aaditya Kumar", text: "Had a wonderful evening in Delhi - everything was smooth, respectful and as expected", bgColor: "bg-[#8B001A]" },
  ];
  return (
    <section className="bg-[#FDF2F4] py-20 px-6 font-sans">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-[32px] md:text-[40px] font-bold text-black mb-4">
            What <span className="text-[#C80036]">Clients say</span> across India
          </h2>
          <p className="text-gray-700 max-w-3xl mx-auto text-[15px] md:text-[16px] leading-relaxed opacity-90">
            Our Client from major cities across India, appreciate privacy, comfort and genuine companionship. Here's what they share about there experience
          </p>
        </div>

        {/* Dynamic Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {testimonialData.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl p-6 flex items-start gap-4 shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-gray-100"
            >
              {/* Dynamic Avatar (First Letter) */}
              <div className={`${item.bgColor} text-white w-14 h-14 rounded-full flex-shrink-0 flex items-center justify-center text-2xl font-bold shadow-md`}>
                {item.name.charAt(0)}
              </div>

              {/* Content */}
              <div>
                <h4 className="text-gray-900 font-bold text-lg mb-1">{item.name}</h4>
                <p className="text-gray-600 text-[14px] leading-relaxed italic">
                  "{item.text}"
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="flex justify-center">
          <button className="bg-[#C80036] hover:bg-[#a0002b] text-white px-8 py-2.5 rounded-lg flex items-center gap-3 transition-all active:scale-95 shadow-lg">
            <span className="text-[15px] font-medium">View All</span>
            <FontAwesomeIcon icon={faArrowRight} className="text-sm" />
          </button>
        </div>

      </div>
    </section>
  );
};



export default function Home() {
  return <>
    <HomeHero />;
    <SearchBar />
    <IntroServiceSection />
    <CompanionGrid />;
    <div className="w-full max-w-6xl mx-auto overflow-x-auto rounded-3xl border border-pink-100 shadow-lg ">
      <table className="w-full bg-white">
        <thead>
          <tr className="bg-gradient-to-r from-pink-600 to-pink-500 text-white">
            <th className="px-6 py-4 text-left font-semibold">Name</th>
            <th className="px-6 py-4 text-left font-semibold">Age</th>
            <th className="px-6 py-4 text-left font-semibold">Height</th>
            <th className="px-6 py-4 text-left font-semibold">Figure</th>
            <th className="px-6 py-4 text-left font-semibold">Location</th>
            <th className="px-6 py-4 text-left font-semibold">
              Starting Rate (2 hrs)
            </th>
            <th className="px-6 py-4 text-left font-semibold">Speciality</th>
          </tr>
        </thead>

        <tbody>
          {[
            {
              name: "Priya Sharma",
              age: 24,
              height: "5'6\"",
              figure: "34-28-34",
              location: "South Jaipur",
              rate: "₹10,000",
              speciality: "Massage & GFE",
            },
            {
              name: "Ananya Kaur",
              age: 26,
              height: "5'7\"",
              figure: "36-30-36",
              location: "Central Jaipur",
              rate: "₹12,000",
              speciality: "Dinner Dates & Overnight",
            },
            {
              name: "Neha Patel",
              age: 23,
              height: "5'5\"",
              figure: "34-26-34",
              location: "Airport Area",
              rate: "₹9,000",
              speciality: "Role Play & Fun",
            },
            {
              name: "Sophia Roy",
              age: 28,
              height: "5'8\"",
              figure: "35-29-35",
              location: "Luxury Hotels",
              rate: "₹15,000",
              speciality: "VIP & Celebrity Style",
            },
            {
              name: "Riya Malhotra",
              age: 25,
              height: "5'6\"",
              figure: "34-27-34",
              location: "West Jaipur",
              rate: "₹11,000",
              speciality: "Sensual Massage",
            },
          ].map((girl, index) => (
            <tr
              key={index}
              className="border-b border-gray-100 hover:bg-pink-50 transition-colors"
            >
              <td className="px-6 py-5 font-semibold text-gray-900">
                {girl.name}
              </td>

              <td className="px-6 py-5 text-gray-600">
                {girl.age}
              </td>

              <td className="px-6 py-5 text-gray-600">
                {girl.height}
              </td>

              <td className="px-6 py-5 text-gray-600">
                {girl.figure}
              </td>

              <td className="px-6 py-5 text-gray-600">
                {girl.location}
              </td>

              <td className="px-6 py-5">
                <span className="inline-flex px-3 py-1 rounded-full bg-pink-100 text-pink-600 font-semibold">
                  {girl.rate}
                </span>
              </td>

              <td className="px-6 py-5 text-gray-600">
                {girl.speciality}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <BeautifulGirlsSection />
    <CategoriesSection />
    <ExclusiveServices />
    <FeaturesQualitiesSection />
    <WhyChooseUs />
    <FunServicesSection />
    <CityMapSection />
    <BookingServiceSectionV2 />
    <Testimonials />
    <BlogSection />
    <BookNow />
    <FaqComponent title="Frequently Asked Questions (FAQs)" questions={faqs} />
  </>
}