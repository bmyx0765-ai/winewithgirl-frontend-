
"use client";
import {
  Shield,
  Clock,
  Heart,
  Car,
  Users,
  Sparkles,
  MapPin,
  Calendar,
  Star,
} from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Well-mannered & Sophisticated Behavior",
  },
  {
    icon: Heart,
    title: "Emotional & Mental Connection",
  },
  {
    icon: Star,
    title: "Attractive Personality",
  },
  {
    icon: Clock,
    title: "24×7 Availability",
  },
  {
    icon: MapPin,
    title: "In-call & Out-call Services",
  },
  {
    icon: Shield,
    title: "Privacy & Confidentiality",
  },
  {
    icon: Car,
    title: "Pick-up & Drop Service",
  },
  {
    icon: Users,
    title: "Social Event Companion",
  },
  {
    icon: Calendar,
    title: "Special Occasion Bookings",
  },
  {
    icon: Heart,
    title: "Caring Travel Partner",
  },
];

export default function FeaturesQualitiesSection() {
    return (
        <section className="py-10 bg-gradient-to-b from-white to-pink-50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Heading */}
                <div className="text-center max-w-4xl mx-auto mb-16">
                    <span className="inline-block px-4 py-2 bg-pink-100 text-pink-600 rounded-full text-sm font-semibold uppercase tracking-wider">
                        Features & Qualities
                    </span>

                    <h2 className="mt-5 text-4xl md:text-5xl font-bold text-gray-900">
                        Features & Qualities of our Jaipur Call Girls
                    </h2>

                    <p className="mt-6 text-lg text-gray-600 leading-relaxed">
                        Every man has different desires and fantasies. They need cooperative and understanding girls for this purpose. We have different types of call girls, such as dominant, submissive, educated, mature, naughty, and sensible. Our portfolio has a variety of call girls who match the wild and intimate desires of men.
                        Here are the features and qualities of our call girls that they offer to clients:

                    </p>

                    <div className="w-24 h-1 bg-pink-600 mx-auto mt-6 rounded-full"></div>
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={index}
                                className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-pink-100"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-pink-100 flex items-center justify-center mb-5">
                                    <Icon size={28} className="text-pink-600" />
                                </div>

                                <h3 className="text-xl font-bold text-gray-900 mb-3">
                                    {feature.title}
                                </h3>

                               
                            </div>
                        );
                    })}
                </div>

                {/* Content Section */}
                <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100">
                    <div className="space-y-6 text-gray-700 leading-8 text-lg">

                        <p>
                           We have very well-behaved and mature call girls listed in our portfolio. These girls understand that men might feel uncomfortable during happy moments with the girls, because the services are paid for. Well, that’s where our girls are prominent, because they know how to begin casual conversations with clients, they are mature, and they know exactly how to make a man feel comfortable and open around them.
                        </p>

                        <p>
                            Our girls pay primary attention to making the client comfortable; otherwise, he won’t be able to enjoy fully. We open them in front of the girls, so that they can fulfill their darkest and naughtiest fantasies with chicks. 

                        </p>

                        <p>
                            Do not stress about your personal details being shared. Even the girls wouldn’t know who they are sitting and sleeping with. We follow complete secrecy, where clients' privacy and confidentiality is 100% taken care of.
                        </p>

                        <div className="flex items-center gap-3 mt-8 p-5 bg-pink-50 rounded-2xl">
                            <Shield className="text-pink-600" size={28} />

                            <div>
                                <h4 className="font-bold text-gray-900">
                                    Privacy & Confidentiality
                                </h4>

                                <p className="text-gray-600">
                                    Your privacy and personal information remain protected.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}

