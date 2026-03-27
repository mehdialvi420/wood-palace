"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

const CATEGORIES = [
  {
    label: "Living Room",
    sub: "42 pieces",
    img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80&fit=crop",
  },
  {
    label: "Bedroom",
    sub: "28 pieces",
    img: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80&fit=crop",
  },
  {
    label: "Dining",
    sub: "19 pieces",
    img: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80&fit=crop",
  },
  {
    label: "Office",
    sub: "15 pieces",
    img: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80&fit=crop",
  },
];

function CategoryCard({
  label,
  sub,
  img,
}: {
  label: string;
  sub: string;
  img: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative overflow-hidden cursor-pointer flex-1 min-w-[160px]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image with zoom */}
      <div
        className="h-[360px] transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
        style={{
          backgroundImage: `url(${img})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          transform: hovered ? "scale(1.06)" : "scale(1)",
        }}
      />

      {/* Overlay */}
      <div
        className="absolute inset-0 transition-all duration-400"
        style={{
          background: hovered
            ? "linear-gradient(to top, rgba(12,10,8,0.78) 0%, rgba(12,10,8,0.18) 60%)"
            : "linear-gradient(to top, rgba(12,10,8,0.62) 0%, rgba(12,10,8,0.08) 55%)",
        }}
      />

      {/* Text */}
      <div
        className="absolute bottom-0 left-0 right-0 px-5 pb-6 transition-transform duration-400"
        style={{ transform: hovered ? "translateY(-6px)" : "translateY(0)" }}
      >
        <p className="text-[10px] tracking-[0.18em] text-[rgba(220,210,200,0.7)] mb-1">
          {sub.toUpperCase()}
        </p>
        <h3 className="font-serif text-[20px] font-light text-[#F5F0EA] mb-2.5">
          {label}
        </h3>
        <div
          className="flex items-center gap-2 text-[10px] tracking-[0.18em] text-[#A89880] transition-all duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            transform: hovered ? "translateY(0)" : "translateY(8px)",
          }}
        >
          EXPLORE <ArrowRight size={12} />
        </div>
      </div>
    </div>
  );
}

export default function FeaturedCategories() {
  return (
    <section className="py-20 px-[clamp(24px,5vw,80px)] bg-[#F7F4F0]">
      <div className="max-w-[1280px] mx-auto">
        {/* Header */}
        <div className="flex justify-between items-end mb-10 flex-wrap gap-4">
          <div>
            <span className="block text-[10px] tracking-[0.28em] text-[#A89880] font-serif mb-2.5">
              CURATED SPACES
            </span>
            <h2
              className="font-serif font-light text-[#1A1A1A] leading-[1.2]"
              style={{ fontSize: "clamp(26px, 4vw, 38px)" }}
            >
              Shop by <em>Category</em>
            </h2>
          </div>
          <a
            href="#"
            className="text-[11px] tracking-[0.18em] text-[#6B6358] no-underline flex items-center gap-2 border-b border-[#E5E0DA] pb-0.5 hover:text-[#1A1A1A] transition-colors"
          >
            ALL CATEGORIES <ArrowRight size={12} />
          </a>
        </div>

        {/* Grid */}
        <div className="flex gap-0.5 flex-wrap">
          {CATEGORIES.map((c) => (
            <CategoryCard key={c.label} {...c} />
          ))}
        </div>
      </div>
    </section>
  );
}
