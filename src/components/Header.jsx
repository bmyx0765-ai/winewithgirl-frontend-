"use client";
import Image from 'next/image';
import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes, faChevronDown, faChevronRight, faPhone, faEnvelope } from '@fortawesome/free-solid-svg-icons';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About us', path: '/about' },
  { name: 'Services', path: '/services', dropdown: true },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Charges', path: '/charges' },
  { name: 'Blogs', path: '/blogs' },
  { name: 'Location', path: '/location' },
  { name: 'Contact us', path: '/contact' },
];

const SERVICES_DROPDOWN = [
  { name: "Service 1", path: "/services/service1" },
  { name: "Service 2", path: "/services/service2" },
  { name: "Service 3", path: "/services/service3" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isEmailOpen, setIsEmailOpen] = useState(false);
  const pathname = usePathname();
  const emailRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (emailRef.current && !emailRef.current.contains(event.target)) {
        setIsEmailOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'unset';
  }, [isMenuOpen]);

  return (
    <>
      <header className="w-full bg-black text-white sticky top-0 z-[100]">
        <div className="mx-auto flex items-center justify-between px-10 py-4 relative">

          {/* Logo */}
          <Link href="/" className="z-10">
            <div className="relative h-10 w-[100px]">
              <Image src="/logo.png" alt="Logo" fill className="object-contain" />
            </div>
          </Link>

          {/* CENTER NAV */}
          <nav className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2">
            <ul className="flex items-center gap-8">

              {NAV_LINKS.map((link) => {
                const isActive =
                  link.path === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.path);

                return (
                  <li key={link.path} className="relative group">

                    {/* NAV LINK */}
                    <Link
                      href={link.path}
                      className={`flex items-center gap-1 text-sm transition duration-300
                        ${isActive ? 'text-white' : 'text-gray-300 hover:text-white'}
                      `}
                    >
                      {link.name}

                      {/* Services Dropdown Arrow */}
                      {link.dropdown && (
                        <FontAwesomeIcon icon={faChevronDown} className="text-xs mt-[2px]" />
                      )}
                    </Link>

                    {/* UNDERLINE */}
                    <span
                      className={`absolute left-0 -bottom-1 h-[2px] bg-red-500 transition-all duration-300
                      ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}
                    />

                    {/* DROPDOWN */}
                    {link.dropdown && (
                      <div className="absolute left-0 top-8 bg-black border border-gray-700 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                        {SERVICES_DROPDOWN.map((item) => (
                          <Link
                            key={item.path}
                            href={item.path}
                            className="block px-4 py-2 text-sm text-gray-300 hover:bg-red-500 hover:text-black whitespace-nowrap"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    )}

                  </li>
                );
              })}

            </ul>
          </nav>

          {/* RIGHT ICONS */}
          <div className="hidden lg:flex items-center gap-6">

            <a href="tel:+916376925384">
              <FontAwesomeIcon icon={faPhone} className="text-red-500 hover:scale-110 transition" />
            </a>

            <div className="relative" ref={emailRef}>
              <button onClick={() => setIsEmailOpen(!isEmailOpen)}>
                <FontAwesomeIcon icon={faEnvelope} className="text-red-500 hover:scale-110 transition" />
              </button>

              {isEmailOpen && (
                <div className="absolute right-0 mt-4 w-64 bg-black border border-gray-700 rounded-lg shadow-xl">
                  <a href="mailto:naman.sharma@adenlogistics.co.in" className="block px-4 py-2 text-sm hover:bg-red-500 hover:text-black">
                    naman.sharma@adenlogistics.co.in
                  </a>
                  <a href="mailto:hr.aden@adenlogistics.co.in" className="block px-4 py-2 text-sm hover:bg-red-500 hover:text-black">
                    hr.aden@adenlogistics.co.in
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* MOBILE TOGGLE */}
          <div className="lg:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen
                ? <FontAwesomeIcon icon={faTimes} size="lg" />
                : <FontAwesomeIcon icon={faBars} size="lg" />
              }
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE DRAWER */}
      <div className={`fixed inset-0 z-[90] lg:hidden ${isMenuOpen ? 'visible' : 'invisible'}`}>
        <div className="absolute inset-0 bg-black/60" onClick={() => setIsMenuOpen(false)} />

        <nav className={`absolute right-0 top-0 h-full w-[80%] max-w-[300px] bg-black text-white transform transition-transform duration-500 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="p-8 pt-20 flex flex-col h-full">

            <ul className="space-y-6 flex-1">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex justify-between items-center text-lg"
                  >
                    {link.name}
                    <FontAwesomeIcon icon={faChevronRight} />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex gap-6 pt-6 border-t border-gray-700">
              <FontAwesomeIcon icon={faPhone} className="text-red-500" />
              <FontAwesomeIcon icon={faEnvelope} className="text-red-500" />
            </div>

          </div>
        </nav>
      </div>
    </>
  );
};

export default Header;