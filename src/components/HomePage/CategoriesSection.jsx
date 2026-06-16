
"use client";

const categories = [
    {
        title: "College Call Girls",
        description:
            "Many men in their mid 40s want to have fun with young, energetic, and adventurous call girls. Their spice and spark in sexual life is gone, and their emotional stability is also being suppressed every day. We have wild and naughty young hot chicks who can bring back your young version in just a night. These girls are educated and smart, which makes them ideal to spend some good moments, and end the time with very dynamic sexual pleasures. ",
    },
    {
        title: "Housewife Call Girls",
        description:
            "Young adult boys who crave intimacy want to have their intimate moments with a female who is experienced and wild in bed. Housewives call girls who match their desires and give them a very erotic night. These females are looking for wild and hot sex in their lives when their partners are busy at work. We have found sexy bhabhis and added them to our portfolio so that they can enjoy their wild fantasies with young adult guys.",
    },
    {
        title: "VIP Call Girls",
        description:
            "We have a collection of VIP call girls in Jaipur as well, who entertain men with intimate moments with sophistication. These girls are educated and belong to well-to-do backgrounds. Their desires are dark, which they cannot share and fulfill in their real life. They have enrolled here to fulfill their wishes as well. You can meet our educated, smart, and very beautiful VIP call girls, who’ll offer you a very behaved, comfortable, and quality night with soul-satisfying intimacy. ",
    },
    {
        title: "Affordable Cheap Call Girls",
        description:
            "Capable of booking a ₹20k+ call girl is not easy for everyone. However, men who seek sexual pleasures but cannot book an expensive call girl, that’s where our affordable call girls in Jaipur step in. These girls are pretty and behave well. They will give you a minimum of 2 passionate shots with quality time spent. You book them, and they will come to your doorstep at no cost. These girls are good at conversations with you, like a very friendly partner. You can share your wild fantasies with them, and they know what needs to be done afterwards. ",
    },
    {
        title: "Airhostess Call Girls ",
        description:
            "Airhostesses are known for their sexy curving figures and smart personalities. Every man who boards a flight wishes that the airhostess would interact with them. Even though they think of these girls at night, craving them. We have airhostess call girls in town, who are also into this profession. They do it for fun. You can book them, and can have a very charismatic time that fulfills your fantasies too. ",
    },
    {
        title: "Independent Call Girls",
        description:
            "If you are hesitating to book call girls in Jaipur from the website, then you can directly talk and fix your date with the girl. We have independent call girls in Jaipur, who deal with the clients alone. You can have their direct contacts from us, and talk to them about what your wishes and expectations are. These chicks are bold, adventurous, and hyperactive. They will understand your emotions and even find it exciting as well. You can fix your plan with her directly without our interruption. ",
    },
    {
        title: "Model Call Girls",
        description:
            "Models have the perfect body shape, for which they follow a very strict regime and diet plan. Every inch of their bodies is precisely carved. Men wish to have some quality time with such hot ladies. We have renowned model call girls, who are famous and also urged to manage their sexual preferences through our call girls agency in Jaipur. If you want to meet our model escorts, then contact us over WhatsApp or call. We will send you the pictures with their profile description, which you can match with your preferences and fix your date and time.",
    },
    {
        title: "Spa & Massage Call Girls",
        description:
            "Do you need a hot climax at night? Well, our spa & massage call girls are ideal for that. These girls are very talented and are professional masseuses. They will give you a rejuvenating and erotic massage to relax every nerve in your body. Once you feel revived again, you can end the time on a very sensually activated and intimate sex time, which you’ll enjoy every inch of your skin. These females are trained in a process that begins with comforting erotic massaging to end it over very dynamic intimate time. ",
    },
    {
        title: "Mature Call Girls",
        description:
            "If you are emotionally and sexually exhausted in life, then meet our mature call girls at winewithgirls. We have a separate category of girls called “Mature Call Girls”, who cater to comfortable and passionate evenings for the clients. They are smart, intelligent, and very understanding, to whom you can talk about your emotions. They understand your genuine situation and grant you a night you deserve. Your identity is discreet to the females also, so be comfortable and spend a very sensual and passionate night without worrying about your secrets. ",
    },
    {
        title: "Russian Call Girls",
        description:
            "Do you fantasize about seeing foreign girls around? If you are obsessed with those tall, fair, bold, and sophisticated girls, then check out the Russian Call Girls in Jaipur at our website. You can take more options on WhatsApp as well. We have beautiful and charming foreign and Russian girls of your dreams, with whom you can spend quality time now, including sexual intercourse. It’s a promise to send the exact girl you select, because we have what we claim. Our collection has stunning foreign call girls in Jaipur. ",
    },
    {
        title: "Party Call Girls",
        description:
            "Do you need to call girls to attend some social events, parties, or to book for your bachelorette party? Well, we have fun and sexy call girls for a bachelorette party. You can book the sizzling hot and attractive call girls for any event. They can be a friendly companion to enjoy with you at any party. Or they can bring an electrifying vibe to your party to give you and your boys fun.",
    },
];

export default function CategoriesSection() {
    return (
        <section className="py-16 bg-white">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                <div className="text-center mb-14 max-w-4xl mx-auto">
                    <span className="inline-block px-4 py-1 bg-pink-100 text-pink-600 rounded-full font-semibold text-sm uppercase tracking-wider">
                        Types of Call Girls in Jaipur
                    </span>

                    <h2 className="mt-5 text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
                        Types of Call Girls in Jaipur for Intimate Moments 
                    </h2>

                    <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                        Every man has different desires and sexual fantasies. Not every girl can
                        do what all clients want. Therefore, we have a versatile portfolio of
                        girls who are attractive and smart to spend quality time with.Every man has different desires and sexual fantasies. Not every girl can do what all clients want. Therefore, we have a versatile portfolio of girls who are attractive and smart to spend quality time with. Every girl we have caters to men’s intimate desires with complete matched emotional and intellectual compatibility. 
                    </p>

                    <div className="w-24 h-1 bg-pink-600 mx-auto mt-6 rounded-full"></div>
                </div>

                <div className="space-y-6">
                    {categories.map((item, index) => (
                        <div
                            key={index}
                            className="group bg-white border border-gray-200 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300"
                        >
                            <div className="flex items-start gap-5">

                                <div className="w-1 self-stretch bg-pink-600 rounded-full"></div>

                                <div className="flex-1">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-pink-600 transition-colors">
                                        {item.title}
                                    </h3>

                                    <p className="text-gray-600 leading-8 text-lg">
                                        {item.description}
                                    </p>
                                </div>

                            </div>
                        </div>
                    ))}
                </div>

            </div>

            
{/* Rate Card Section */}
<section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  <div className="text-center mb-10">


    <h2 className="mt-7 text-3xl md:text-4xl font-bold text-gray-900">
      Jaipur Call Girls Rate Card
    </h2>

    <p className="mt-4 text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
      Do you want to know the cost of calling girls in Jaipur? Here we have
      listed some categories and their estimated booking prices that might
      help you decide which option is suitable for you.
    </p>

    <div className="w-24 h-1 bg-[#c8003a] mx-auto mt-6 rounded-full"></div>
  </div>

  <div className="overflow-x-auto">
    <table className="w-full bg-white rounded-3xl overflow-hidden shadow-lg">
      <thead>
        <tr className="bg-[#c8003a] text-white">
          <th className="px-6 py-4 text-left font-semibold">
            Call Girls
          </th>
          <th className="px-6 py-4 text-left font-semibold">
            Rates (Rupees)
          </th>
        </tr>
      </thead>

      <tbody>
        {[
          ["Independent Call Girls", "–"],
          ["Model Call Girls", "–"],
          ["Russian Call Girls", "–"],
          ["Young Call Girls", "–"],
          ["Spa & Massage Call Girls", "–"],
          ["Housewife Call Girls", "–"],
          ["VIP Call Girls", "–"],
        ].map(([category, rate], index) => (
          <tr
            key={index}
            className="border-b border-gray-100 hover:bg-[#c91649] transition-colors"
          >
            <td className="px-6 py-5 font-medium text-gray-900">
              {category}
            </td>

            <td className="px-6 py-5 text-gray-600">
              {rate}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</section>


        </section>
    );
}

