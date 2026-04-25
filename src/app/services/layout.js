// app/services/layout.js
export const metadata = {
  title: "Services We Offer | Elite Companion Experiences",
  description: "Discover the range of elite companion services we provide across India. From personalized companionship to event hosting, explore our offerings designed for unforgettable experiences.",
  keywords: ["Elite companion services", "Personalized companionship", "Event hosting", "Premium escort services"],
  openGraph: {
    title: "Elite Companion Services in India",
    description: "",
    type: "website"
  },
};

export default function ServicesLayout({ children }) {
  return <>{children}</>;
}