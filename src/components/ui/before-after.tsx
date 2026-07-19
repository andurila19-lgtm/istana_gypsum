"use client";

import { useState, useRef, MouseEvent, TouchEvent } from "react";
import Image from "next/image";

interface BeforeAfterProps {
  beforeImage: string;
  afterImage: string;
  beforeAlt?: string;
  afterAlt?: string;
}

export default function BeforeAfter({
  beforeImage,
  afterImage,
  beforeAlt = "Sebelum",
  afterAlt = "Sesudah",
}: BeforeAfterProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden shadow-xl select-none cursor-ew-resize"
      onMouseMove={handleMouseMove}
      onMouseDown={() => setIsDragging(true)}
      onMouseUp={() => setIsDragging(false)}
      onMouseLeave={() => setIsDragging(false)}
      onTouchMove={handleTouchMove}
      onTouchStart={() => setIsDragging(true)}
      onTouchEnd={() => setIsDragging(false)}
    >
      {/* After Image (Base) */}
      <Image
        src={afterImage}
        alt={afterAlt}
        fill
        priority
        className="object-cover pointer-events-none"
        sizes="(max-width: 1200px) 100vw, 1200px"
      />
      <div className="absolute bottom-4 right-4 bg-primary px-3 py-1 rounded-md text-xs font-bold text-white uppercase tracking-wider backdrop-blur-sm shadow-md">
        {afterAlt}
      </div>

      {/* Before Image (Overlayed) */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
      >
        <Image
          src={beforeImage}
          alt={beforeAlt}
          fill
          priority
          className="object-cover pointer-events-none"
          sizes="(max-width: 1200px) 100vw, 1200px"
        />
        <div className="absolute bottom-4 left-4 bg-gray-900/80 px-3 py-1 rounded-md text-xs font-bold text-white uppercase tracking-wider backdrop-blur-sm shadow-md">
          {beforeAlt}
        </div>
      </div>

      {/* Slider Line & Handle */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-gold-accent cursor-ew-resize pointer-events-none shadow-[0_0_10px_rgba(0,0,0,0.5)]"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 bg-gold-accent rounded-full flex items-center justify-center shadow-xl border-2 border-white transition-transform duration-200 hover:scale-110">
          <div className="flex items-center gap-1 text-brand-deep font-extrabold">
            <span className="text-lg font-black select-none">‹</span>
            <span className="text-lg font-black select-none">›</span>
          </div>
        </div>
      </div>
    </div>
  );
}
