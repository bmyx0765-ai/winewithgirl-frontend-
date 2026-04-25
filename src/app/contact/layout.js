export const metadata = {
  title: "Contact Us",
  description: "Contact us for inquiries, support, or service details. We are here to help you.",
  keywords: ["contact", "support", "business contact", "customer service"],

  openGraph: {
    title: "Contact Us",
    description: "Reach out to our team for any queries.",
    url: "https://yourdomain.com/contact",
    type: "website",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Contact Us",
    description: "Reach out to our team anytime.",
    images: ["/og.jpg"],
  },

  alternates: {
    canonical: "https://yourdomain.com/contact",
  },
};

export default function ContactLayout({ children }) {
  return (
    <>
      {children}
    </>
  );
}