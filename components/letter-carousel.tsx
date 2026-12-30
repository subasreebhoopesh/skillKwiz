"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  { title: "Hiring Simplified", image: "/images/homepage/Carousel/Skill Library.jpg" },
  { title: "Skill Assessment", image: "/images/homepage/Carousel/Drivers License.jpg" },
  { title: "Quiz Excellence", image: "/images/homepage/Carousel/Pick - Laptop.jpg" },
  { title: "Learning Journey", image: "/images/homepage/Carousel/Secure Center.jpg" },
];

const arrow = "absolute top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow-md z-10";

export default function LetterCarousel() {
  const [current, setCurrent] = useState(0);
  const move = (step: number) =>
    setCurrent((c) => (c + step + slides.length) % slides.length);

  useEffect(() => {
    const timer = setTimeout(() => move(1), 5000);
    return () => clearTimeout(timer);
  }, [current]);

  return (
    <div className="relative w-full h-[320px] md:h-[520px] overflow-hidden bg-white">
      {slides.map((slide, i) => (
        <div
          key={slide.title}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <h2
            className={`absolute left-4 md:left-8 z-10 text-2xl md:text-4xl font-bold ${
              i === 0 ? "top-20" : "top-5"
            }`}
          >
            <span className="bg-gradient-to-r from-[#2563eb] to-[#d4a514] bg-clip-text text-transparent">
              {slide.title}
            </span>
          </h2>
          <div className={i === 0 ? "absolute left-0 right-0 top-2 bottom-8" : "absolute inset-0"}>
            <Image src={slide.image} alt={slide.title} fill sizes="100vw" className={i === 0 ? "object-contain" : "object-cover object-center"} priority={i === 0} />
          </div>
        </div>
      ))}

      <button onClick={() => move(-1)} aria-label="Previous slide" className={`${arrow} left-3`}>
        <ChevronLeft className="h-6 w-6 text-[#00418d]" />
      </button>
      <button onClick={() => move(1)} aria-label="Next slide" className={`${arrow} right-3`}>
        <ChevronRight className="h-6 w-6 text-[#00418d]" />
      </button>

      <div className="absolute bottom-3 w-full flex justify-center gap-2 z-10">
        {slides.map((slide, i) => (
          <button
            key={slide.title}
            onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}`}
            className={`h-2.5 rounded-full shadow ${i === current ? "w-8 bg-[#f73e5d]" : "w-2.5 bg-gray-400"}`}
          />
        ))}
      </div>
    </div>
  );
}