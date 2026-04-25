"use client";
import Image from "next/image";
import React, { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone, faEnvelope, faArrowRight } from '@fortawesome/free-solid-svg-icons';
import BookNow from "@/components/BookNow";

export default function ContactPage() {
  const [captcha, setCaptcha] = useState("8mpBc4");

  return (
    <main className="bg-white pt-16">

      {/* SEO HEADING */}
      <section className="text-center mb-12">
        <h1 className="text-3xl text-black md:text-4xl font-semibold tracking-wide underline underline-offset-8">
          CONTACT US
        </h1>
      </section>

      {/* MAIN CONTENT */}
      <section className="max-w-6xl mb-12 mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT IMAGE */}
        <div className="w-full h-[700px] relative rounded-2xl overflow-hidden">
          <Image
            src="/contact.jpg" // put image in public folder
            alt="Contact Image"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* RIGHT FORM */}
        <div className="bg-[#F5F5F5] rounded-2xl shadow-lg p-8 md:p-10">

          <form className="space-y-5">

            {/* NAME */}
            <input
              type="text"
              name="name"
              placeholder="Name"
              required
              className="w-full border text-[#868585] bg-white border-gray-300 rounded-md px-4 py-3 outline-none focus:border-red-500"
            />

            {/* MOBILE */}
            <input
              type="tel"
              name="phone"
              placeholder="Mobile number"
              required
              className="w-full border text-[#868585] bg-white border-gray-300 rounded-md px-4 py-3 outline-none focus:border-red-500"
            />

            {/* EMAIL */}
            <input
              type="email"
              name="email"
              placeholder="Email Id"
              required
              className="w-full border text-[#868585] bg-white border-gray-300 rounded-md px-4 py-3 outline-none focus:border-red-500"
            />

            {/* SUBJECT */}
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              className="w-full border text-[#868585] bg-white border-gray-300 rounded-md px-4 py-3 outline-none focus:border-red-500"
            />

            {/* MESSAGE */}
            <textarea
              name="message"
              placeholder="Message"
              rows="4"
              required
              className="w-full border text-[#868585] bg-white border-gray-300 rounded-md px-4 py-3 outline-none focus:border-red-500 resize-none"
            ></textarea>

            {/* CAPTCHA */}
            <div className="text-sm font-medium text-gray-700">
              {captcha}
            </div>

            <input
              type="text"
              placeholder="Enter CAPTCHA"
              required
              className="w-full border text-[#868585] bg-white border-gray-300 rounded-md px-4 py-3 outline-none focus:border-red-500"
            />

            <button
              type="button"
              onClick={() => setCaptcha(Math.random().toString(36).substring(2, 8))}
              className="text-xs text-gray-500 hover:text-red-500"
            >
              Refresh CAPTCHA
            </button>

            {/* SUBMIT */}
            <button
              type="submit"
              className="w-full bg-[#C40234] hover:bg-red-700 text-white py-3 rounded-md font-medium transition duration-300"
            >
              Submit
            </button>

          </form>
        </div>
      </section>
      
      {/* BOOK NOW SECTION */}
      <BookNow />
    </main>
  );
}