"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

const HERO_IMG =
  "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1600&q=80&fit=crop";

export default function Hero() {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <section
      className="relative overflow-hidden"
      style={{ height: "clamp(520px, 80vh, 760px)" }}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 scale-105 transition-opacity duration-700"
        style={{
          backgroundImage: `url(${HERO_IMG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: imgLoaded ? 1 : 0,
        }}
      >
        <img
          src={HERO_IMG}
          alt=""
          className="hidden"
          onLoad={() => setImgLoaded(true)}
        />
      </div>

      {/* Fallback gradient while image loads */}
      {!imgLoaded && (
        <div className="absolute inset-0 bg-gradient-to-br from-[#EDE8E1] to-[#D8D0C4]" />
      )}

      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(105deg, rgba(15,12,10,0.72) 0%, rgba(15,12,10,0.35) 55%, rgba(15,12,10,0.08) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative h-full flex items-center px-[clamp(24px,6vw,96px)]">
        <div className="max-w-[600px]">
          <span className="block text-[10px] tracking-[0.32em] text-[#C4BAB0] font-serif mb-4">
            NEW COLLECTION — SS 2025
          </span>

          <h1
            className="font-serif font-light text-[#F5F0EA] leading-[1.12] mb-6"
            style={{ fontSize: "clamp(36px, 5.5vw, 68px)" }}
          >
            Where Craft
            <br />
            Meets <em className="italic text-[#D4C4B0]">Quiet Luxury</em>
          </h1>

          <p className="text-[14px] text-[rgba(220,210,200,0.85)] leading-[1.9] tracking-[0.06em] mb-9 max-w-[400px]">
            Handcrafted furniture that transforms spaces into stories. Discover
            pieces built to outlast trends.
          </p>

          {/* CTAs */}
          <div className="flex gap-3.5 flex-wrap">
            <button className="flex items-center gap-2.5 bg-[#F5F0EA] text-[#1A1A1A] border-none px-10 py-4 text-[11px] tracking-[0.2em] font-semibold cursor-pointer transition-all duration-200 hover:bg-white hover:-translate-y-px">
              SHOP NOW <ArrowRight size={14} />
            </button>
            <button
              className="bg-transparent text-[#F5F0EA] px-10 py-4 text-[11px] tracking-[0.2em] font-medium cursor-pointer transition-all duration-200 hover:bg-white/10"
              style={{ border: "1px solid rgba(245,240,234,0.5)" }}
            >
              VIEW LOOKBOOK
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[rgba(245,240,234,0.5)]">
        <span className="text-[9px] tracking-[0.22em]">SCROLL</span>
        <div
          className="w-px h-10"
          style={{
            background:
              "linear-gradient(to bottom, rgba(245,240,234,0.5), transparent)",
          }}
        />
      </div>

      {/* Stats Row */}
      <div className="absolute bottom-10 right-[clamp(24px,6vw,96px)] hidden lg:flex gap-12">
        {[
          ["500+", "Pieces Crafted"],
          ["12", "Wood Species"],
          ["98%", "Client Satisfaction"],
        ].map(([num, label]) => (
          <div key={label} className="text-center">
            <div className="font-serif text-[28px] text-[#F5F0EA] font-light">
              {num}
            </div>
            <div className="text-[10px] tracking-[0.18em] text-[#8A8078] mt-1">
              {label.toUpperCase()}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
