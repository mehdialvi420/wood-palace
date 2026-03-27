"use client";

import { useState, useEffect, useRef } from "react";
import { Search, ShoppingBag, Menu, X, ChevronDown } from "lucide-react";

const NAV_LINKS = ["Shop", "Collections", "About", "Journal"];
const CATEGORIES = [
  "Living Room",
  "Bedroom",
  "Dining",
  "Office",
  "Outdoor",
  "Lighting",
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [cartCount] = useState(2);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-[#2C2C2C] text-[#E8E0D5] text-[11px] tracking-[0.12em] text-center py-2 px-4 font-serif">
        COMPLIMENTARY SHIPPING ON ORDERS OVER PKR 50,000
      </div>

      {/* Main Navbar */}
      <nav
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "bg-white/97 backdrop-blur-md border-b border-[#E5E0DA] shadow-sm"
            : "bg-white/85 backdrop-blur-sm border-b border-transparent"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-8 flex items-center h-[68px] gap-8">
          {/* Logo */}
          <div className="flex-none flex flex-col leading-none">
            <span className="font-serif text-xl font-semibold tracking-[0.18em] text-[#1A1A1A]">
              WOOD
            </span>
            <span className="font-serif text-xl font-light tracking-[0.38em] text-[#6B6358] -mt-0.5">
              PALACE
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="flex-1 hidden md:flex items-center justify-center gap-9">
            {NAV_LINKS.map((link) =>
              link === "Collections" ? (
                <div
                  key={link}
                  className="relative"
                  onMouseEnter={() => setCatOpen(true)}
                  onMouseLeave={() => setCatOpen(false)}
                >
                  <button className="flex items-center gap-1 text-[11px] tracking-[0.12em] text-[#2C2C2C] font-medium bg-transparent border-none cursor-pointer">
                    {link.toUpperCase()} <ChevronDown size={13} />
                  </button>
                  {catOpen && (
                    <div className="absolute top-[calc(100%+12px)] left-1/2 -translate-x-1/2 bg-white border border-[#E5E0DA] rounded shadow-lg py-2 min-w-[180px] z-50">
                      {CATEGORIES.map((c) => (
                        <div
                          key={c}
                          className="px-5 py-2.5 text-[11px] tracking-[0.1em] text-[#3A3530] cursor-pointer hover:bg-[#F7F4F0] transition-colors"
                        >
                          {c.toUpperCase()}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <a
                  key={link}
                  href="#"
                  className="text-[11px] tracking-[0.12em] text-[#2C2C2C] no-underline font-medium border-b border-transparent hover:border-[#2C2C2C] transition-all pb-0.5"
                >
                  {link.toUpperCase()}
                </a>
              ),
            )}
          </div>

          {/* Right Icons */}
          <div className="flex-none flex items-center gap-5">
            {searchOpen ? (
              <div className="flex items-center gap-2 border-b border-[#2C2C2C] pb-0.5">
                <input
                  ref={searchRef}
                  placeholder="Search pieces..."
                  className="border-none outline-none text-[12px] tracking-[0.08em] text-[#2C2C2C] bg-transparent w-40"
                />
                <button
                  onClick={() => setSearchOpen(false)}
                  className="bg-transparent border-none cursor-pointer text-[#6B6358]"
                >
                  <X size={18} />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className="bg-transparent border-none cursor-pointer text-[#2C2C2C]"
              >
                <Search size={18} strokeWidth={1.8} />
              </button>
            )}

            {/* Cart */}
            <button className="bg-transparent border-none cursor-pointer text-[#2C2C2C] relative">
              <ShoppingBag size={18} strokeWidth={1.8} />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#2C2C2C] text-white rounded-full w-4 h-4 text-[9px] flex items-center justify-center font-semibold">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden bg-transparent border-none cursor-pointer text-[#2C2C2C]"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden bg-white border-t border-[#E5E0DA] px-8 pb-6">
            {NAV_LINKS.map((link) => (
              <div
                key={link}
                className="py-3 text-[13px] tracking-[0.12em] text-[#2C2C2C] border-b border-[#F0EDE8] cursor-pointer"
              >
                {link.toUpperCase()}
              </div>
            ))}
          </div>
        )}
      </nav>
    </>
  );
}
