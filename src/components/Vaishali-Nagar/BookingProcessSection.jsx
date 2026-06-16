"use client";

import {
  FaGlobe,
  FaWhatsapp,
  FaUserCheck,
  FaClipboardCheck,
  FaSmile,
} from "react-icons/fa";

const bookingSteps = [
  {
    icon: <FaGlobe />,
    title: "Visit the Website",
    description:
      "Browse available service information and understand the options available in Vaishali Nagar Jaipur.",
  },
  {
    icon: <FaWhatsapp />,
    title: "Connect With Support Team",
    description:
      "Contact the support team through call or WhatsApp to discuss preferences, location, and timing.",
  },
  {
    icon: <FaUserCheck />,
    title: "Select Your Preferred Companion",
    description:
      "Based on your requirements, the team helps you choose a suitable companion.",
  },
  {
    icon: <FaClipboardCheck />,
    title: "Confirm the Booking",
    description:
      "After confirmation, service details, timing, and meeting arrangements are coordinated professionally.",
  },
  {
    icon: <FaSmile />,
    title: "Enjoy a Comfortable Experience",
    description:
      "The focus is to provide a smooth, discreet, and memorable experience.",
  },
];

const pricing = [
  {
    duration: "2 Hours",
    price: "₹8,000",
    support: "Included",
  },
  {
    duration: "4 Hours",
    price: "₹12,000",
    support: "Included",
  },
  {
    duration: "Full Night",
    price: "₹18,000",
    support: "Priority",
  },
  {
    duration: "Outstation",
    price: "Custom",
    support: "Dedicated",
  },
];

export default function BookingProcessSection() {
  return (
    <section className="relative overflow-hidden bg-black py-24">
      {/* Glow Effects */}
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-red-600/10 blur-[150px]" />
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-red-600/10 blur-[150px]" />

      <div className="container relative z-10 mx-auto max-w-7xl px-5 lg:px-10">
        {/* Heading */}
        <div className="mx-auto mb-20 max-w-4xl text-center">
          <span className="mb-4 inline-block rounded-full border border-red-500/20 bg-red-500/10 px-5 py-2 text-sm text-red-400">
            Simple Process
          </span>

          <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
            Booking Process
          </h2>

          <p className="text-lg leading-8 text-gray-400">
            Follow a simple step-by-step process for a smooth and
            hassle-free booking experience.
          </p>
        </div>

        {/* Steps */}
        <div className="relative mb-24">
          <div className="hidden lg:block absolute left-0 right-0 top-14 h-[2px] bg-gradient-to-r from-red-600/20 via-red-500 to-red-600/20" />

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            {bookingSteps.map((step, index) => (
              <div
                key={index}
                className="relative rounded-[30px] border border-red-500/10 bg-white/[0.03] p-6 backdrop-blur-xl"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-600 text-xl text-white">
                  {step.icon}
                </div>

                <span className="mb-3 inline-block text-sm font-semibold text-red-400">
                  Step {index + 1}
                </span>

                <h3 className="mb-3 text-xl font-bold text-white">
                  {step.title}
                </h3>

                <p className="leading-7 text-gray-400">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing Table */}
        <div className="rounded-[35px] border border-red-500/10 bg-white/[0.03] p-6 md:p-10 backdrop-blur-xl">
          <div className="mb-10 text-center">
            <span className="mb-4 inline-block rounded-full border border-red-500/20 bg-red-500/10 px-5 py-2 text-sm text-red-400">
              Pricing Guide
            </span>

            <h3 className="text-3xl font-bold text-white md:text-4xl">
              Service Price Table
            </h3>
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-hidden rounded-3xl border border-red-500/10 md:block">
            <table className="w-full">
              <thead>
                <tr className="bg-red-600/10">
                  <th className="p-5 text-left text-white">
                    Duration
                  </th>
                  <th className="p-5 text-left text-white">
                    Starting Price
                  </th>
                  <th className="p-5 text-left text-white">
                    Support Level
                  </th>
                </tr>
              </thead>

              <tbody>
                {pricing.map((item, index) => (
                  <tr
                    key={index}
                    className="border-t border-red-500/10"
                  >
                    <td className="p-5 text-gray-300">
                      {item.duration}
                    </td>
                    <td className="p-5 font-semibold text-red-400">
                      {item.price}
                    </td>
                    <td className="p-5 text-gray-300">
                      {item.support}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="grid gap-4 md:hidden">
            {pricing.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl border border-red-500/10 bg-white/[0.03] p-5"
              >
                <div className="mb-2 text-lg font-bold text-white">
                  {item.duration}
                </div>

                <div className="mb-2 text-red-400 font-semibold">
                  {item.price}
                </div>

                <div className="text-gray-400">
                  {item.support}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center text-sm text-gray-500">
            * Prices shown above are sample pricing. Final pricing may
            vary based on availability, timing, location, and specific
            requirements.
          </p>
        </div>
      </div>
    </section>
  );
}