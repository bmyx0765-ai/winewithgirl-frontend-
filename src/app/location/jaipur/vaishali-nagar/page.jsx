import BookingProcessSection from "@/components/Vaishali-Nagar/BookingProcessSection";
import HotelEscortSection from "@/components/Vaishali-Nagar/HotelEscortSection";
import IndependentGirlsSection from "@/components/Vaishali-Nagar/IndependentGirlsSection";
import PrivacyFaqSection from "@/components/Vaishali-Nagar/PrivacyFaqSection";
import ProfileGridSection from "@/components/Vaishali-Nagar/ProfileGridSection";
import VaishaliAboutSection from "@/components/Vaishali-Nagar/VaishaliAboutSection";
import VaishaliHeroSection from "@/components/Vaishali-Nagar/VaishaliHeroSection";
import VaishaliLocationsSection from "@/components/Vaishali-Nagar/VaishaliLocationsSection";

export const metadata = {
  title:
    "VIP Escorts & Call Girl Service in Vaishali Nagar Jaipur | Wine With Girls",

  description:
    "Book VIP Call Girl Service in Vaishali Nagar Jaipur. Independent escorts, premium hotel escorts near Queens Road, Amrapali Circle, Ajmer Road & Elements Mall. Discreet & professional service available 24x7.",

  keywords: [
    "Call Girl Service Vaishali Nagar Jaipur",
    "VIP Escorts Vaishali Nagar",
    "Independent Call Girls Vaishali Nagar",
    "Hotel Escorts Vaishali Nagar",
    "Queens Road Call Girls",
    "Amrapali Circle Escorts",
    "Vaishali Nagar Escort Service",
  ],

  alternates: {
    canonical:
      "https://winewithgirls.com/location/jaipur/vaishali-nagar/",
  },

  openGraph: {
    title:
      "VIP Escorts & Call Girl Service in Vaishali Nagar Jaipur | Wine With Girls",

    description:
      "Book VIP Call Girl Service in Vaishali Nagar Jaipur. Independent escorts, premium hotel escorts near Queens Road, Amrapali Circle, Ajmer Road & Elements Mall.",

    url:
      "https://winewithgirls.com/location/jaipur/vaishali-nagar/",

    siteName: "Wine With Girls",

    images: [
      {
        url: "https://winewithgirls.com/images/vaishali-nagar-call-girls.webp",
        width: 1200,
        height: 630,
      },
    ],

    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title:
      "VIP Escorts & Call Girl Service in Vaishali Nagar Jaipur | Wine With Girls",

    description:
      "Book VIP Call Girl Service in Vaishali Nagar Jaipur. Independent escorts, premium hotel escorts near Queens Road, Amrapali Circle, Ajmer Road & Elements Mall.",

    images: [
      "https://winewithgirls.com/images/vaishali-nagar-call-girls.webp",
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function Page() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is service available near Queens Road?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, services are available near Queens Road, Vaibhav Tower, and nearby hotel locations.",
        },
      },
      {
        "@type": "Question",
        name: "Can I book a hotel escort service in Vaishali Nagar?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, hotel escort services in Vaishali Nagar Jaipur are available for premium hotels, business stays, and private accommodations.",
        },
      },
      {
        "@type": "Question",
        name: "Is late night booking available?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, late night and overnight companionship services are available based on availability.",
        },
      },
      {
        "@type": "Question",
        name: "Are independent escorts available in Vaishali Nagar?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, independent escorts in Vaishali Nagar Jaipur are available for private meetings, social outings, and companionship.",
        },
      },
      {
        "@type": "Question",
        name: "Is my information kept private?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, all booking details and personal information are handled confidentially.",
        },
      },
    ],
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://winewithgirls.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Location",
        item: "https://winewithgirls.com/location/",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Jaipur",
        item: "https://winewithgirls.com/location/jaipur/",
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "Vaishali Nagar",
        item:
          "https://winewithgirls.com/location/jaipur/vaishali-nagar/",
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      <main>
        <VaishaliHeroSection />
        <VaishaliAboutSection />
        <IndependentGirlsSection />
        <ProfileGridSection />
        <HotelEscortSection />
        <VaishaliLocationsSection />
        <BookingProcessSection />
        <PrivacyFaqSection />
      </main>
    </>
  );
}