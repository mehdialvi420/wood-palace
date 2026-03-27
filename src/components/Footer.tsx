"use client";

import { useState } from "react";
import { ArrowRight, Instagram } from "lucide-react";

const FOOTER_LINKS: Record<string, string[]> = {
  Company: ["About Us", "Our Story", "Sustainability", "Press"],
  Support: ["FAQ", "Shipping & Returns", "Care Guide", "Track Order"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Settings"],
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (email.includes("@")) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-[#1A1A1A] text-[#C4BAB0]">
      {/* Newsletter Band */}
      <div className="bg-[#242424] border-b border-[#2E2E2E] py-14 px-8">
        <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-8 flex-wrap">
          <div>
            <p className="font-serif text-[22px] text-[#F5F0EA] font-light mb-1.5">
              Join the Inner Circle
            </p>
            <p className="text-[12px] tracking-[0.08em] text-[#8A8078] leading-relaxed">
              Early access to new collections, design insights & exclusive
              offers.
            </p>
          </div>

          {subscribed ? (
            <div className="flex items-center gap-2.5 text-[#A89880] text-[13px] tracking-[0.1em]">
              <span className="text-xl">✓</span> Thank you for joining
            </div>
          ) : (
            <div className="flex max-w-[420px] flex-1 min-w-[280px]">
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
                placeholder="Your email address"
                className="flex-1 bg-transparent border border-[#3A3530] border-r-0 px-4 py-3 text-[12px] text-[#F5F0EA] outline-none tracking-[0.06em] placeholder:text-[#4A4540]"
              />
              <button
                onClick={handleSubscribe}
                className="bg-[#A89880] border-none px-5 py-3 cursor-pointer text-[#1A1A1A] flex items-center hover:bg-[#C4BAB0] transition-colors"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-[1280px] mx-auto px-8 pt-16 pb-10 grid grid-cols-2 md:grid-cols-5 gap-12">
        {/* Brand Column */}
        <div className="col-span-2 md:col-span-1">
          <div className="mb-5">
            <div className="font-serif text-[18px] tracking-[0.18em] text-[#F5F0EA] font-semibold">
              WOOD
            </div>
            <div className="font-serif text-[18px] tracking-[0.38em] text-[#8A8078] font-light">
              PALACE
            </div>
          </div>
          <p className="text-[12px] leading-[1.9] text-[#6B6358] max-w-[220px]">
            Crafting heirloom-quality furniture in Lahore since 2018. Every
            piece tells a story of artisanal mastery.
          </p>
          <div className="flex gap-3.5 mt-6">
            <button className="bg-[#2C2C2C] border-none w-9 h-9 rounded-full flex items-center justify-center cursor-pointer text-[#8A8078] hover:bg-[#3A3530] transition-colors">
              <Instagram size={16} strokeWidth={1.6} />
            </button>
            {/* Pinterest */}
            <button className="bg-[#2C2C2C] border-none w-9 h-9 rounded-full flex items-center justify-center cursor-pointer text-[#8A8078] hover:bg-[#3A3530] transition-colors">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.236 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.598-.299-1.482c0-1.388.806-2.428 1.808-2.428.852 0 1.265.64 1.265 1.408 0 .858-.546 2.14-.828 3.33-.236.995.499 1.806 1.476 1.806 1.772 0 3.136-1.867 3.136-4.562 0-2.387-1.715-4.055-4.163-4.055-2.833 0-4.497 2.124-4.497 4.32 0 .856.33 1.772.74 2.272a.3.3 0 01.069.286c-.075.313-.243.995-.277 1.134-.044.183-.146.222-.337.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.966-.527-2.292-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Link Columns */}
        {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
          <div key={heading}>
            <h4 className="text-[10px] tracking-[0.22em] text-[#F5F0EA] font-semibold mb-5">
              {heading.toUpperCase()}
            </h4>
            {links.map((link) => (
              <a
                key={link}
                href="#"
                className="block text-[12px] text-[#6B6358] no-underline mb-2.5 tracking-[0.06em] hover:text-[#C4BAB0] transition-colors"
              >
                {link}
              </a>
            ))}
          </div>
        ))}

        {/* Visit Us */}
        <div>
          <h4 className="text-[10px] tracking-[0.22em] text-[#F5F0EA] font-semibold mb-5">
            VISIT US
          </h4>
          <p className="text-[12px] text-[#6B6358] leading-[2] tracking-[0.04em]">
            12-B, Main Boulevard
            <br />
            Gulberg III, Lahore
            <br />
            Punjab, Pakistan
          </p>
          <p className="text-[12px] text-[#6B6358] mt-4 leading-[2]">
            Mon – Sat: 10am – 8pm
            <br />
            Sunday: 12pm – 6pm
          </p>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#2E2E2E] py-5 px-8 max-w-[1280px] mx-auto flex justify-between items-center flex-wrap gap-3">
        <p className="text-[11px] text-[#4A4540] tracking-[0.08em]">
          © 2025 Wood Palace. All rights reserved.
        </p>
        <p className="text-[11px] text-[#4A4540] tracking-[0.06em]">
          Crafted with care in Lahore, Pakistan
        </p>
      </div>
    </footer>
  );
}
