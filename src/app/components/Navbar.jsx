"use client";
import React, { useState } from "react";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuItems = ["Search properties", "Project", "Gallery", "Company", "Contact us"];

  return (
    <nav className="bg-white fixed top-0 w-full z-[1000] shadow">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">

          {/* Logo */}
          <div className="flex-shrink-0">
            <img
              src="../images/builderaLogo.png"
              alt="Company Logo"
              className="h-7 w-auto"
            />
          </div>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex flex-1 justify-evenly">
            {menuItems.map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="no-underline text-[rgb(98,97,97)] font-bold text-base hover:text-green-600"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          {/* Right Side Desktop */}
          <div className="hidden lg:flex flex-1 justify-evenly items-center">
            <img src="../images/instagramLogo.png" alt="Instagram" className="h-6" />
            <img src="../images/telegramLogo.png" alt="Telegram" className="h-6" />
            <p className="text-green-600 font-bold whitespace-nowrap">
              +1 914 775 55 37
            </p>
            <button className="h-[2.7rem] px-4 bg-[rgb(27,196,27)] text-white font-bold text-[0.9rem]">
              Choose an apartment
            </button>
            <button className="h-[2.7rem] px-4 bg-white border border-[rgb(27,196,27)] text-[rgb(27,196,27)] font-bold text-[0.9rem] hover:bg-[rgb(27,196,27)] hover:text-white">
              Request a call
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:bg-gray-100"
            >
              {mobileMenuOpen ? (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden px-4 pt-4 pb-6 space-y-3 bg-white shadow-lg">
          {menuItems.map((item) => (
            <a
              key={item}
              href="#"
              className="block text-[rgb(98,97,97)] font-bold"
            >
              {item}
            </a>
          ))}

          <div className="flex gap-3 items-center pt-4">
            <img src="../images/instagramLogo.png" alt="Instagram" className="h-6" />
            <img src="../images/telegramLogo.png" alt="Telegram" className="h-6" />
            <p className="text-green-600 font-bold">+1 914 775 55 37</p>
          </div>

          <button className="w-full h-[2.7rem] px-4 bg-[rgb(27,196,27)] text-white font-bold text-[0.9rem] mt-3">
            Choose an apartment
          </button>
          <button className="w-full h-[2.7rem] px-4 bg-white border border-[rgb(27,196,27)] text-[rgb(27,196,27)] font-bold text-[0.9rem] hover:bg-[rgb(27,196,27)] hover:text-white">
            Request a call
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
