// app/location/layout.js
export const metadata = {
  title: "Escorts in India by City | Elite Companion Services",
  description: "Explore elite verified companions across major cities in India. Pick your city for a premium, private, and unforgettable experience.",
  keywords: ["Escorts in India", "Premium Companions", "Verified Escorts", "City Wise Escorts"],
  openGraph: {
    title: "Escorts in India by City",
    description: "Premium companion services available across India.",
    type: "website",
    images: [
      {
        url: "/og-image.jpg", // Replace with your actual OG image
        width: 1200,
        height: 630,
      },
    ],
  },
};

export default function LocationLayout({ children }) {
  return <>{children}</>;
}