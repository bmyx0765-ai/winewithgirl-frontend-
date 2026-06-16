"use client";

import { useState } from "react";
import {
  FaShieldAlt,
  FaLock,
  FaCheckCircle,
  FaQuestionCircle,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";

const privacyPoints = [
  "Client information remains confidential",
  "Booking details are never shared",
  "Conversations stay private",
  "Safe and respectful communication is maintained",
];

const guidelines = [
  "Advance booking is recommended",
  "Respectful behavior is expected",
  "Payment terms should be discussed clearly",
  "Any abusive or inappropriate behavior is not accepted",
  "Privacy and dignity of both parties should be maintained",
];

const faqs = [
  {
    question: "Is service available near Queens Road?",
    answer:
      "Yes, services are available near Queens Road, Vaibhav Tower, and nearby hotel locations.",
  },
  {
    question:
      "Can I book a hotel escort service in Vaishali Nagar?",
    answer:
      "Yes, hotel escort services in Vaishali Nagar Jaipur are available for premium hotels, business stays, and private accommodations.",
  },
  {
    question: "Is late night booking available?",
    answer:
      "Yes, late night and overnight companionship services are available based on availability.",
  },
  {
    question:
      "Are independent escorts available in Vaishali Nagar?",
    answer:
      "Yes, independent escorts in Vaishali Nagar Jaipur are available for private meetings, social outings, and companionship.",
  },
  {
    question: "Is my information kept private?",
    answer:
      "Yes, all booking details and personal information are handled confidentially.",
  },
];

function FAQItem({ faq, index, openIndex, setOpenIndex }) {
  const isOpen = openIndex === index;

  return (
    <div className="overflow-hidden rounded-3xl border border-red-500/10 bg-white/[0.03] backdrop-blur-xl">
      <button
        onClick={() =>
          setOpenIndex(isOpen ? null : index)
        }
        className="flex w-full items-center justify-between p-6 text-left"
      >
        <span className="text-lg font-semibold text-white">
          {faq.question}
        </span>

        {isOpen ? (
          <FaChevronUp className="text-red-500" />
        ) : (
          <FaChevronDown className="text-red-500" />
        )}
      </button>

      {isOpen && (
        <div className="border-t border-red-500/10 px-6 pb-6 pt-4">
          <p className="leading-7 text-gray-400">
            {faq.answer}
          </p>
        </div>
      )}
    </div>
  );
}

export default function PrivacyFaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="relative overflow-hidden bg-black py-24">
      {/* Glow Effects */}
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-red-600/10 blur-[150px]" />
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-red-600/10 blur-[150px]" />

      <div className="container relative z-10 mx-auto max-w-7xl px-5 lg:px-10">
        {/* Header */}
        <div className="mx-auto mb-20 max-w-4xl text-center">
          <span className="mb-4 inline-block rounded-full border border-red-500/20 bg-red-500/10 px-5 py-2 text-sm font-medium text-red-400">
            Privacy & Safety
          </span>

          <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
            Privacy, Safety &
            <span className="block text-red-500">
              Professional Standards
            </span>
          </h2>

          <p className="text-lg leading-8 text-gray-400">
            We value privacy, professionalism, and respectful
            behavior for both clients and companions.
          </p>
        </div>

        {/* Privacy + Guidelines */}
        <div className="mb-24 grid gap-8 lg:grid-cols-2">
          {/* Privacy */}
          <div className="rounded-[35px] border border-red-500/10 bg-white/[0.03] p-8 backdrop-blur-xl">
            <div className="mb-8 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-600 text-white">
                <FaLock />
              </div>

              <div>
                <h3 className="text-3xl font-bold text-white">
                  Our Privacy Commitment
                </h3>
              </div>
            </div>

            <div className="space-y-4">
              {privacyPoints.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <FaCheckCircle className="text-red-500" />
                  <span className="text-white">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Guidelines */}
          <div className="rounded-[35px] border border-red-500/10 bg-white/[0.03] p-8 backdrop-blur-xl">
            <div className="mb-8 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-600 text-white">
                <FaShieldAlt />
              </div>

              <div>
                <h3 className="text-3xl font-bold text-white">
                  Service Guidelines
                </h3>
              </div>
            </div>

            <div className="space-y-4">
              {guidelines.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <FaCheckCircle className="text-red-500" />
                  <span className="text-white">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Highlight Banner */}
        <div className="mb-24 rounded-[35px] border border-red-500/10 bg-gradient-to-r from-red-950/30 via-black to-red-950/30 p-8 md:p-12 text-center backdrop-blur-xl">
          <h3 className="mb-5 text-3xl font-bold text-white md:text-4xl">
            Safe & Professional Experience
          </h3>

          <p className="mx-auto max-w-4xl text-lg leading-8 text-gray-400">
            Our aim is to provide a safe, smooth, and professional
            experience through respectful communication, privacy,
            and quality service standards.
          </p>
        </div>

        {/* FAQ Section */}
        <div>
          <div className="mb-14 text-center">
            <div className="mb-4 flex justify-center">
              <FaQuestionCircle className="text-5xl text-red-500" />
            </div>

            <h3 className="mb-4 text-4xl font-bold text-white">
              Frequently Asked Questions
            </h3>

            <p className="text-gray-400">
              Find answers to common questions.
            </p>
          </div>

          <div className="mx-auto max-w-5xl space-y-4">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                faq={faq}
                index={index}
                openIndex={openIndex}
                setOpenIndex={setOpenIndex}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}