"use client";

import Image from "next/image";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faTimes,
  faChevronDown,
  faChevronRight,
  faPhone,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";

const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Services", path: "/services", dropdown: true },
  { name: "Gallery", path: "/gallery" },
  { name: "Charges", path: "/charges" },
  { name: "Blogs", path: "/blogs" },
  { name: "Location", path: "/location" },
  { name: "Contact Us", path: "/contact" },
];

const SERVICES_DROPDOWN = [
  {
    name: "Service 1",
    path: "/services/service1",
  },
  {
    name: "Service 2",
    path: "/services/service2",
  },
  {
    name: "Service 3",
    path: "/services/service3",
  },
];

export default function Header() {
  const pathname = usePathname();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isEmailOpen, setIsEmailOpen] = useState(false);

  const emailRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        emailRef.current &&
        !emailRef.current.contains(event.target)
      ) {
        setIsEmailOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen
      ? "hidden"
      : "unset";
  }, [isMenuOpen]);

  return (
    <>
      {/* HEADER */}
      <header className="sticky top-0 z-[999] bg-black text-white border-b border-neutral-900 ">
        <div className="max-w-7xl mx-auto h-[80px] flex items-center justify-between px-6 xl:px-14 relative">

          {/* LOGO */}
          <Link
            href="/"
            className="flex-shrink-0 z-20"
          >
            <div className="relative w-[140px] h-[50px]">
              <Image
                src="/logo.png"
                alt="Logo"
                fill
                priority
                className="object-contain"
              />
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden lg:block absolute left-1/2 -translate-x-1/2">
            <ul className="flex items-center gap-12">

              {NAV_LINKS.map((link) => {
                const isActive =
                  link.path === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.path);

                return (
                  <li
                    key={link.path}
                    className="relative group"
                  >
                    <Link
                      href={link.path}
                      className={`flex items-center gap-1 text-[17px] font-medium whitespace-nowrap transition-all duration-300
                      ${
                        isActive
                          ? "text-white"
                          : "text-gray-300 hover:text-white"
                      }`}
                    >
                      {link.name}

                      {link.dropdown && (
                        <FontAwesomeIcon
                          icon={faChevronDown}
                          className="text-[11px]"
                        />
                      )}
                    </Link>

                    {/* Active Underline */}
                    <span
                      className={`absolute left-0 -bottom-[26px] h-[2px] bg-red-500 transition-all duration-300
                      ${
                        isActive
                          ? "w-full"
                          : "w-0 group-hover:w-full"
                      }`}
                    />

                    {/* Dropdown */}
                    {link.dropdown && (
                      <div className="absolute top-[42px] left-0 min-w-[220px] bg-black border border-neutral-800 rounded-md shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 overflow-hidden">
                        {SERVICES_DROPDOWN.map((item) => (
                          <Link
                            key={item.path}
                            href={item.path}
                            className="block px-5 py-3 text-sm text-gray-300 hover:bg-red-500 hover:text-black transition"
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
          <div className="hidden lg:flex items-center gap-8 z-20">

            <a
              href="tel:+916376925384"
              className="hover:scale-110 transition duration-300"
            >
              <FontAwesomeIcon
                icon={faPhone}
                className="text-red-500 text-lg"
              />
            </a>

            <div
              className="relative"
              ref={emailRef}
            >
              <button
                onClick={() =>
                  setIsEmailOpen(!isEmailOpen)
                }
                className="hover:scale-110 transition duration-300"
              >
                <FontAwesomeIcon
                  icon={faEnvelope}
                  className="text-red-500 text-lg"
                />
              </button>

              {isEmailOpen && (
                <div className="absolute right-0 top-12 w-[300px] bg-black border border-neutral-700 rounded-lg shadow-2xl overflow-hidden">
                  <a
                    href="mailto:naman.sharma@adenlogistics.co.in"
                    className="block px-4 py-3 text-sm hover:bg-red-500 hover:text-black transition"
                  >
                    naman.sharma@adenlogistics.co.in
                  </a>

                  <a
                    href="mailto:hr.aden@adenlogistics.co.in"
                    className="block px-4 py-3 text-sm hover:bg-red-500 hover:text-black transition"
                  >
                    hr.aden@adenlogistics.co.in
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* MOBILE MENU BUTTON */}
          <div className="lg:hidden z-20">
            <button
              onClick={() =>
                setIsMenuOpen(!isMenuOpen)
              }
            >
              <FontAwesomeIcon
                icon={
                  isMenuOpen
                    ? faTimes
                    : faBars
                }
                size="lg"
              />
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      <div
        className={`fixed inset-0 z-[998] lg:hidden transition-all duration-300 ${
          isMenuOpen
            ? "visible"
            : "invisible"
        }`}
      >
        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-black/70 transition-opacity duration-300 ${
            isMenuOpen
              ? "opacity-100"
              : "opacity-0"
          }`}
          onClick={() =>
            setIsMenuOpen(false)
          }
        />

        {/* Drawer */}
        <div
          className={`absolute top-0 right-0 h-full w-[85%] max-w-[320px] bg-black border-l border-neutral-800 transform transition-transform duration-500 ${
            isMenuOpen
              ? "translate-x-0"
              : "translate-x-full"
          }`}
        >
          <div className="pt-24 px-6 flex flex-col h-full">

            <ul className="space-y-6 flex-1">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    onClick={() =>
                      setIsMenuOpen(false)
                    }
                    className="flex items-center justify-between text-lg text-gray-200 hover:text-red-500 transition"
                  >
                    {link.name}

                    <FontAwesomeIcon
                      icon={faChevronRight}
                      className="text-sm"
                    />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="border-t border-neutral-800 pt-6 pb-8">
              <div className="flex gap-6">

                <a href="tel:+916376925384">
                  <FontAwesomeIcon
                    icon={faPhone}
                    className="text-red-500 text-xl"
                  />
                </a>

                <a href="mailto:naman.sharma@adenlogistics.co.in">
                  <FontAwesomeIcon
                    icon={faEnvelope}
                    className="text-red-500 text-xl"
                  />
                </a>

              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}