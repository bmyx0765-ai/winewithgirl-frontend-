export const metadata = {
    title: "About Us",
    description: "Learn about our mission, values, and the team behind our elite companion services. We are dedicated to providing premium experiences with utmost privacy and professionalism.",
    keywords: ["About Us", "Company Mission", "Our Team", "Elite Companion Services"],
    openGraph: {
        title: "About Us - Elite Companion Services",
        description: "Discover our story, values, and the team that makes it all possible.",
        url: "https://yourdomain.com/about",
        type: "website"
    },
}

export default function AboutLayout({ children }) {
    return (
        <>
            {children}
        </>
    )
}