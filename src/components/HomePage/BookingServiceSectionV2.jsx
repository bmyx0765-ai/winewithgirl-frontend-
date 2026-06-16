
"use client";

import {
    Hotel,
    MapPin,
    Phone,
    Shield,
    ChevronRight,
} from "lucide-react";

const sections = [
    {
        icon: Hotel,
        title: "In-Call & Out-Call Services",
        content:
            "The incall girls service is the one where the clients will come to the given place by the call girls agency in Jaipur. Don’t worry about the places we provide for your fun. We maintain full hygiene and quality assurance to give a pleasurable and well-maintained time to the clients with our girls. Our place is hygienic, sophisticated, and well-managed in good 4 & 5 star hotels. ",
    },
    {
        icon: Hotel,
        title: "Luxury Hotel Arrangements",
        content:
            "Outcall call girls services mean you can call the girls to your place. Whether you are in a hotel, at home, or anywhere you ask for. We will send the call girls at the right time and date, day/night, whenever you need. In case you want to book the call girls and want the call girls' service in 5-star hotels, then let us know. We have many 5-star hotels in our list, where you can arrange your private meetings with the females. ",
    },
    {
        icon: Phone,
        title: "Book Sexy Call Girls in 5-Star Hotels in Jaipur for the Night",
        content:
            "There are many high-profile VIP clients who come to Jaipur and stay in luxury resorts and 5-star hotels. Rather than staying alone doing nothing in the hotels, you can make your time very interesting and exciting.Book call girls in Jaipur 5-star hotels with complete private meetings. You tell us your requirements, and we will send the girls on time. In case you are an outsider and don’t know much about the city, people, ideal places, or arrangements, we are here to coordinate and arrange a perfect night for you.We have connections and arrangements in 5-star hotels and luxury resorts. If you are coming, let us know a day prior. Our call girls service agents will arrange a perfect date night for you that ends up in soul-satisfying, intimate moments with the hottest chicks in town.You can contact us via call or WhatsApp us to know which hotels they can take the services. We have a list of luxury hotels in Jaipur where you can arrange private meetings and discreet arrangements with the call girls without any disturbance",
    },
    {
        icon: MapPin,
        title: "How to Book Sexy Call Girls for Day/Night?",
        content:
            "If you want to book call girls in Jaipur, then you need to contact us. There is a very simple process through which you can call or WhatsApp us.We have mentioned our call girls agency in Jaipur contact number, and also call girls' WhatsApp numbers. You can call us or chat with us anytime. We are available 24&7. Most importantly, you can take out girls as well 24*7, or day/night. We prioritise our clients’ availability and urgency. Therefore, we are open for our clients anytime throughout the year. We are available every day of the year. You need to tell us the requirements, share your fantasies, what kind of experience you want, choice of girl, in-call or out-call, and time, date, and other preferences. Our agents will send you a dedicated portfolio that matches all your requirements.Select one girl from the portfolio, and inform the agent about the same. Later, the call girl's agent in Jaipur will coordinate and deliver the girl to your place on time.We guarantee that the night with our call girls in Jaipur is going to be unforgettable, and you’ll crave for these hot females again & again.",
    },
    {
        icon: Shield,
        title: "Book Call Girls At Your Suggested Place for Comfortable Evenings",
        content:
            "Some clients do not want to come to our place for the call girl service. They want the girls to come to their place. It’s their comfortable space, where they can feel free to open up in front of call girls.We understand their discomfort and hesitation, so we have started an out-call girls service in Jaipur. You can book a suite in a 5-star hotel and call females in hotels. This is safe from our end, too. We have tie-ups with many 5-star hotels, where we guarantee that you’ll enjoy without compromising your safety and privacy.On the other hand, you can also call the female escorts at your home as well. Give your address and time, and our agent will come and drop the girls at your home.",
    },
];

export default function BookingServiceSectionV2() {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-6xl mx-auto px-4">

                {/* Heading */}
                <div className="text-center max-w-4xl mx-auto mb-20">
                    <span className="px-5 py-2 rounded-full bg-pink-100 text-pink-600 font-semibold text-sm uppercase tracking-wider">
                        Service Information
                    </span>

                    <h2 className="mt-6 text-4xl md:text-6xl font-bold text-gray-900">
                        In-Call & Out-Call Girls Services are Available
                    </h2>

                    <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                        There are some clients who are not comfortable calling girls to their place. They would rather choose to reach the place provided by the call girls agency, and have fun there.
                        On the other hand, there are many clients who are not comfortable at the agency’s given place, so they call girls to their dedicated place.

                    </p>
                </div>

                {/* Timeline */}
                <div className="relative">

                    {/* Center Line */}
                    <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-1 bg-pink-100 -translate-x-1/2"></div>

                    <div className="space-y-14">
                        {sections.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={index}
                                    className={`flex flex-col items-center ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                                        }`}
                                >
                                    {/* Card */}
                                    <div className="w-full lg:w-5/12">
                                        <div className="bg-white border border-pink-100 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
                                            <div className="flex items-center gap-4 mb-5">
                                                <div className="w-14 h-14 rounded-2xl bg-pink-100 flex items-center justify-center">
                                                    <Icon
                                                        size={28}
                                                        className="text-pink-600"
                                                    />
                                                </div>

                                                <h3 className="text-2xl font-bold text-gray-900">
                                                    {item.title}
                                                </h3>
                                            </div>

                                            <p className="text-gray-600 leading-8">
                                                {item.content}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Center Dot */}
                                    <div className="hidden lg:flex w-2/12 justify-center">
                                        <div className="w-6 h-6 rounded-full bg-pink-600 border-4 border-pink-100"></div>
                                    </div>

                                    {/* Empty Side */}
                                    <div className="hidden lg:block lg:w-5/12"></div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Bottom CTA */}
                
<div className="mt-24 bg-gradient-to-r from-pink-600 via-pink-500 to-rose-500 rounded-[32px] p-8 md:p-12 text-center text-white shadow-2xl">

  <span className="inline-block px-5 py-2 rounded-full bg-white/20 text-white text-sm font-semibold mb-5">
    Privacy & Security
  </span>

  <h3 className="text-3xl md:text-5xl font-bold mb-8">
    Guaranteed Safety and Privacy for Clients
  </h3>

  <div className="max-w-5xl mx-auto space-y-6 text-pink-50 text-lg leading-8">

    <p>
      Most men do not book call girls due to the concern of being caught.
      They have a fear of identity disclosure, privacy breach, or legal
      safety measures. We understand that this dark fun you are looking
      for comes along with stress and fear.
    </p>

    <p>
      Wine with Girls is one place, where you do not need to worry about
      your privacy, personal information breaches, or safety concerns.
      We are a 100% secured place to fulfill your dark bedroom desires.
    </p>

    <p>
      Our call girls agency in Jaipur is one of the safest places for any
      man who wants to have sexual and erotic fun without letting anyone
      know. You fix your schedule and tell us prior 1–2 days when you
      need the service and where.
    </p>

    <p>
      Afterwards our agents will coordinate and plan everything for you
      in 5-star hotels, resorts, and even arrange drop-off services at
      your preferred location.
    </p>

  </div>

  <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
    <button className="inline-flex items-center justify-center gap-2 bg-white text-pink-600 px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
      Contact Now
      <ChevronRight size={20} />
    </button>

    <button className="px-8 py-4 rounded-full border-2 border-white text-white font-semibold hover:bg-white hover:text-pink-600 transition-all duration-300">
      WhatsApp Us
    </button>
  </div>
</div>


            </div>
        </section>
    );
}
