export const metadata = {
  title: 'Gallery | Premium Companion Services',
  description: 'View our exclusive gallery of verified companions across India.',
}

export default function GalleryLayout({ children }) {
  return (
    <section className="bg-white min-h-screen">
      {children}
    </section>
  )
}