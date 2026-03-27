"use client";

import { useState, useRef } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  ShoppingCart,
} from "lucide-react";

const PRODUCTS = [
  {
    name: "Ashen Lounge Chair",
    price: "PKR 128,000",
    tag: "New",
    img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&q=80&fit=crop",
  },
  {
    name: "Solis Dining Table",
    price: "PKR 245,000",
    tag: "Bestseller",
    img: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=600&q=80&fit=crop",
  },
  {
    name: "Crest King Bed Frame",
    price: "PKR 310,000",
    tag: "New",
    img: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=600&q=80&fit=crop",
  },
  {
    name: "Teak Writing Desk",
    price: "PKR 89,000",
    tag: "Limited",
    img: "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=600&q=80&fit=crop",
  },
  {
    name: "Volta Sofa — 3 Seater",
    price: "PKR 385,000",
    tag: "New",
    img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80&fit=crop",
  },
  {
    name: "Ember Side Table",
    price: "PKR 42,000",
    tag: "New",
    img: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&q=80&fit=crop",
  },
];

const TAG_STYLES: Record<string, string> = {
  New: "bg-[#2C2C2C] text-white",
  Bestseller: "bg-[#A89880] text-white",
  Limited: "bg-[#8B4513] text-white",
};

function ProductCard({
  name,
  price,
  tag,
  img,
}: {
  name: string;
  price: string;
  tag: string;
  img: string;
}) {
  const [hovered, setHovered] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div
      className="flex-none w-[280px] bg-white cursor-pointer border border-[#E5E0DA]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative overflow-hidden h-[340px]">
        <div
          className="h-full transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
          style={{
            backgroundImage: `url(${img})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transform: hovered ? "scale(1.07)" : "scale(1)",
          }}
        />

        {/* Tag */}
        {tag && (
          <span
            className={`absolute top-3.5 left-3.5 text-[9px] tracking-[0.2em] px-2.5 py-1 font-semibold ${TAG_STYLES[tag]}`}
          >
            {tag.toUpperCase()}
          </span>
        )}

        {/* Wishlist */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setWishlisted((w) => !w);
          }}
          className="absolute top-3 right-3 bg-white/90 border-none w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200"
          style={{
            opacity: hovered || wishlisted ? 1 : 0,
            transform: hovered || wishlisted ? "scale(1)" : "scale(0.8)",
            color: wishlisted ? "#A89880" : "#6B6358",
          }}
        >
          <Heart
            size={15}
            strokeWidth={1.8}
            fill={wishlisted ? "#A89880" : "none"}
          />
        </button>

        {/* Quick Add */}
        <button
          onClick={handleAdd}
          className="absolute bottom-0 left-0 right-0 border-none py-3.5 text-[10px] tracking-[0.2em] cursor-pointer font-semibold flex items-center justify-center gap-2 text-white transition-all duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
          style={{
            background: added ? "#6B6358" : "#1A1A1A",
            transform: hovered ? "translateY(0)" : "translateY(100%)",
          }}
        >
          {added ? (
            "✓ ADDED TO CART"
          ) : (
            <>
              <ShoppingCart size={14} /> ADD TO CART
            </>
          )}
        </button>
      </div>

      {/* Info */}
      <div className="px-4 pt-4 pb-5">
        <h4 className="font-serif text-[15px] font-normal text-[#1A1A1A] mb-1.5 leading-snug">
          {name}
        </h4>
        <div className="flex justify-between items-center">
          <span className="text-[13px] text-[#6B6358] tracking-[0.06em]">
            {price}
          </span>
          <span className="text-[10px] text-[#A89880] tracking-[0.14em] border-b border-[#E5E0DA] pb-0.5">
            VIEW →
          </span>
        </div>
      </div>
    </div>
  );
}

export default function NewArrivals() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const scroll = (dir: number) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 300, behavior: "smooth" });
    setTimeout(() => {
      setCanLeft(el.scrollLeft > 0);
      setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
    }, 350);
  };

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-[clamp(24px,5vw,80px)]">
        {/* Header */}
        <div className="flex justify-between items-end mb-10 flex-wrap gap-4">
          <div>
            <span className="block text-[10px] tracking-[0.28em] text-[#A89880] font-serif mb-2.5">
              JUST LANDED
            </span>
            <h2
              className="font-serif font-light text-[#1A1A1A] leading-[1.2]"
              style={{ fontSize: "clamp(26px, 4vw, 38px)" }}
            >
              New <em>Arrivals</em>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#"
              className="text-[11px] tracking-[0.18em] text-[#6B6358] no-underline flex items-center gap-2 border-b border-[#E5E0DA] pb-0.5 mr-3 hover:text-[#1A1A1A] transition-colors"
            >
              VIEW ALL <ArrowRight size={12} />
            </a>
            {[
              { dir: -1, Icon: ChevronLeft, can: canLeft },
              { dir: 1, Icon: ChevronRight, can: canRight },
            ].map(({ dir, Icon, can }) => (
              <button
                key={dir}
                onClick={() => scroll(dir)}
                className="w-10 h-10 border border-[#E5E0DA] bg-transparent flex items-center justify-center transition-colors duration-200 hover:bg-[#F7F4F0]"
                style={{
                  cursor: can ? "pointer" : "default",
                  color: can ? "#1A1A1A" : "#E5E0DA",
                }}
              >
                <Icon size={18} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Scrollable Row */}
      <div
        ref={scrollRef}
        className="flex gap-0.5 overflow-x-auto pb-1"
        style={{
          paddingLeft: "clamp(24px, 5vw, 80px)",
          paddingRight: "clamp(24px, 5vw, 80px)",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        {PRODUCTS.map((p) => (
          <ProductCard key={p.name} {...p} />
        ))}
      </div>

      {/* Progress Dots */}
      <div className="flex justify-center gap-1.5 mt-7">
        {PRODUCTS.map((_, i) => (
          <div
            key={i}
            className="h-0.5 bg-[#E5E0DA] transition-all duration-300"
            style={{
              width: i === 0 ? "24px" : "6px",
              background: i === 0 ? "#1A1A1A" : "#E5E0DA",
            }}
          />
        ))}
      </div>
    </section>
  );
}
