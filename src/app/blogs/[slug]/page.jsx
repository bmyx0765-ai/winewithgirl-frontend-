import React from 'react';
import { blogData } from '@/data/blogs';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = blogData.find(b => b.slug === slug);
  return {
    title: `${blog?.title || 'Blog'} | Premium Services`,
  };
}

const BlogDetailPage = async ({ params }) => {
  const { slug } = await params;
  const blog = blogData.find(b => b.slug === slug);

  if (!blog) {
    notFound();
  }

  // Filter other blogs for the suggestion section
  const otherBlogs = blogData.filter(b => b.slug !== slug).slice(0, 3);

  return (
    <main className="bg-white min-h-screen font-sans">
      
      {/* 1. Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <img 
          src={blog.image} 
          alt={blog.title} 
          className="absolute inset-0 w-full h-full object-cover brightness-50"
        />
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h1 className="text-white text-[32px] md:text-[48px] font-bold mb-4 leading-tight">
            {blog.title}
          </h1>
          <p className="text-gray-200 text-lg">
            You can check the details here and get a basic idea before you make any plans.
          </p>
        </div>
      </section>

      {/* 2. Content Section */}
      <section className="max-w-6xl mx-auto py-20 px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start mb-16">
          <div className="rounded-xl overflow-hidden shadow-xl">
            <img 
              src={blog.image} 
              alt="Detail view" 
              className="w-full h-auto object-cover"
            />
          </div>
          <div className="text-gray-800 space-y-6">
            <h2 className="text-[#C80036] text-[28px] md:text-[36px] font-bold">
              {blog.title}
            </h2>
            <div className="text-lg leading-relaxed text-gray-700 whitespace-pre-line">
              {blog.content}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Suggestions Section */}
      <section className="bg-gray-50 py-20 px-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-center text-3xl font-bold text-black mb-12">
            Other Blogs You <span className="text-[#C80036]">May Like</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {otherBlogs.map((item) => (
              <Link href={`/blogs/${item.slug}`} key={item.id}>
                <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all border border-gray-100 group">
                  <div className="h-48 overflow-hidden">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="p-5">
                    <h3 className="text-[#C80036] font-bold text-lg mb-2 group-hover:underline">{item.title}</h3>
                    <p className="text-gray-600 text-sm line-clamp-2">{item.excerpt}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="flex justify-center">
            <Link href="/blogs">
              <button className="bg-[#C80036] text-white px-8 py-3 rounded-lg flex items-center gap-3 font-semibold hover:bg-[#a0002b] transition-all">
                View all <FontAwesomeIcon icon={faArrowRight} />
              </button>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
};

export default BlogDetailPage;