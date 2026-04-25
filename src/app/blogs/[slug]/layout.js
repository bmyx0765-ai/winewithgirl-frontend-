export default function BlogLayout({ children }) {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Blog specific header ya navigation yahan aa sakti hai */}
      <nav className="bg-white border-b py-4 px-6 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto font-bold text-[#C80036]">
          Premium Blog Portal
        </div>
      </nav>
      
      <main>{children}</main>
      
      {/* Blog specific footer or newsletter section */}
      <section className="bg-black text-white py-12 px-6 mt-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">Subscribe to our newsletter</h2>
          <div className="flex gap-2 max-w-md mx-auto">
            <input type="email" className="flex-grow p-3 rounded-l-lg text-black outline-none" placeholder="Enter email" />
            <button className="bg-[#C80036] px-6 py-3 rounded-r-lg font-bold">Join</button>
          </div>
        </div>
      </section>
    </div>
  );
}