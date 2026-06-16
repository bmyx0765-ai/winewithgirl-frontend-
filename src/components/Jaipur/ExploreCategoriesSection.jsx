
"use client";

import Image from "next/image";

const categories = [
  {
    title: "Independent Call Girls",
    image: "/images/categories/independent.jpg",
    description:
      "Those who are looking for independent call girls service in Jaipur to get must check out our chicks profiles. These girls are hot and smart to provide a very sexy happening night to the men with simple booking process and direct communication. It’s very easy to manage bookings with the independent escorts in Jaipur; where just go the the picture page of independent chicks, and directly contact them through the given contacts.",
  },
  {
    title: "VIP Call Girls",
    image: "/images/categories/vip.jpg",
    description:
      "There are many clients, who do not want to compromise with the sophistication and smartness of any girl. We have well-mannered and very comfortable escorts, who offer very compassionate and intimated nights to clients. You will enjoy every minute, and end up with the most entertaining and intimate night of your life. If you are looking for premium experience, then nothing is better than than GirlswithWine chicks.",
  },
  {
    title: "College Girls",
    image: "/images/categories/college.jpg",
    description:
      "For clients who prefer youthful energy, easy conversations, and a lively personality, college-style call girls are a popular choice. They are ideal for casual outings, coffee meetings, city exploration, social events, and relaxed call girl experiences",
  },
  {
    title: "Air Hostess call girls",
    image: "/images/categories/airhostess.jpg",
    description:
      "Air hostess call girls are known for their polished personality, graceful communication, and confident public presence. They are suitable for travel call girl, luxury dinners, premium events, and clients who value elegance with a refined social presence",
  },
  {
    title: "Model call girls",
    image: "/images/categories/model.jpg",
    description:
      "Model call girls bring style, confidence, and a premium appearance to every meeting. They are perfect for parties, social gatherings, lifestyle events, and high-end call girl experiences where presentation matters.",
  },
  {
    title: "Celebrity-Style call girls",
    image: "/images/categories/celebrity.jpg",
    description:
      "For those who prefer a glamorous and exclusive experience, celebrity-style call girls offer a polished, sophisticated, and premium presence. They are best suited for luxury events, private celebrations, and elite lifestyle arrangements",
  },
  {
    title: "Housewife call girls",
    image: "/images/categories/housewife.jpg",
    description:
      "Housewife call girls are preferred by clients who value maturity, warmth, patience, and calm conversation. They offer a comfortable social experience for clients looking for relaxed call girl",
  },
  {
    title: "Couple Call Girls",
    image: "/images/categories/couple.jpg",
    description:
      "Couple call girl is suitable for social gatherings, events, travel plans, and private celebrations where clients want a balanced and engaging presence. These arrangements are handled discreetly and professionally",
  },
  {
    title: "Party Call Girls",
    image: "/images/categories/party.jpg",
    description:
      "Party call girls are confident, energetic, and comfortable in nightlife environments. Whether it is a club night, private party, hotel event, or celebration, they help create a more enjoyable and lively experience.",
  },
];

export default function ExploreCategoriesSection() {
  return (
    <section className="relative overflow-hidden bg-black py-12">
      {/* Background */}
      

      <div className="absolute inset-0 bg-black/80" />

      <div className="container relative z-10 mx-auto px-5 lg:px-10">
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-4xl text-center">
          <span className="mb-4 inline-block rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm font-medium text-red-400">
            Explore Categories
          </span>

          <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">
            Explore Premium Jaipur Call Girls 
          </h2>

          <p className="text-lg leading-8 text-gray-300">
            There are many different preferences for every man for a girl to spend some quality time. Everyone has their own fantasy and taste in girls. Therefore, GirlswithWine came with different types of call girls in Jaipur photos, where you can find your preferred call girl to spend loving, wild, and sexy nights. Check the options you can have from us, and book your fun call girl in Jaipur.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((item, index) => (
            <div
              key={index}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-red-500/20 bg-white/5 backdrop-blur-xl transition duration-300 hover:-translate-y-2"
            >
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                <h3 className="absolute bottom-5 left-5 right-5 text-2xl font-bold text-white">
                  {item.title}
                </h3>
              </div>

              <div className="flex flex-1 flex-col p-6">
  <p className="leading-7 text-gray-300">
    {item.description}
  </p>

  <div className="mt-auto pt-6">
    <button className="rounded-full bg-gradient-to-r from-red-700 to-red-500 px-6 py-3 font-semibold text-white transition hover:scale-105">
      View Profiles
    </button>
  </div>
</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
