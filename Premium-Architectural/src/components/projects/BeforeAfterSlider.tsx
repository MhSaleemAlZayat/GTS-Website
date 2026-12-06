"use client";

import { useState } from "react";
import { MoveHorizontal } from "lucide-react";

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel,
  afterLabel,
  title,
}: {
  beforeImage: string;
  afterImage: string;
  beforeLabel: string;
  afterLabel: string;
  title: string;
}) {
  const [pos, setPos] = useState(50);

  return (
    <div dir="ltr" className="bg-white border border-[#E5E1D9] p-2.5">
      <div className="relative overflow-hidden aspect-[16/9] select-none bg-[#25272A]">
        <img src={afterImage} alt={`${title} ${afterLabel}`} className="absolute inset-0 w-full h-full object-cover" draggable={false} />
        <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <img src={beforeImage} alt={`${title} ${beforeLabel}`} className="w-full h-full object-cover" draggable={false} />
        </div>
        <span className="absolute top-4 left-4 bg-white/95 text-[#25272A] border border-[#E5E1D9] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em]">
          {beforeLabel}
        </span>
        <span className="absolute top-4 right-4 bg-[#25272A] text-white px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em]">
          {afterLabel}
        </span>
        <div className="absolute top-0 bottom-0 w-[2px] bg-[#B99A67] pointer-events-none" style={{ left: `${pos}%` }}>
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 bg-white border-2 border-[#B99A67] text-[#25272A] flex items-center justify-center shadow-md">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>
        <input
          type="range"
          min={5}
          max={95}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Compare before and after"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
        />
      </div>
    </div>
  );
}
