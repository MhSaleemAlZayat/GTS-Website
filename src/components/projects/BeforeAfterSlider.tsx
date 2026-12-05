"use client";

import { useState } from "react";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel: string;
  afterLabel: string;
  dragInstruction: string;
  title: string;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel,
  afterLabel,
  dragInstruction,
  title,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);

  return (
    <div className="space-y-3" dir="ltr">
      <div className="relative overflow-hidden bg-[#17191C] aspect-[16/9] select-none border border-white/12">
        {/* After Image (Full Background) */}
        <img
          src={afterImage}
          alt={`${title} — ${afterLabel}`}
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />

        {/* Before Image (Clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={beforeImage}
            alt={`${title} — ${beforeLabel}`}
            className="w-full h-full object-cover"
            draggable={false}
          />
        </div>

        {/* Labels */}
        <span className="absolute top-4 left-4 bg-[#17191C]/80 backdrop-blur-xs border border-white/15 px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] text-white">
          {beforeLabel}
        </span>
        <span className="absolute top-4 right-4 bg-[#B99A67] px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] text-[#17191C] font-medium">
          {afterLabel}
        </span>

        {/* Divider Line & Handle */}
        <div
          className="absolute top-0 bottom-0 w-px bg-[#B99A67] pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-[#17191C] border border-[#B99A67] text-[#B99A67] flex items-center justify-center shadow-xl">
            <MoveHorizontal className="w-4 h-4" strokeWidth={1.5} />
          </div>
        </div>

        {/* Accessible Range Input Overlay */}
        <input
          type="range"
          min={5}
          max={95}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={dragInstruction}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
        />
      </div>
      <p className="text-xs text-white/50 text-center">{dragInstruction}</p>
    </div>
  );
}
