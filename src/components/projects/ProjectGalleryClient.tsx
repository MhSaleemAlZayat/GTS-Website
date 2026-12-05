"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Locale } from "@/lib/i18n";

export function ProjectGalleryClient({
  locale,
  images,
  title,
}: {
  locale: Locale;
  images: string[];
  title: string;
}) {
  const isRtl = locale === "ar";
  const [active, setActive] = useState(0);

  const prev = () => setActive((i) => (i === 0 ? images.length - 1 : i - 1));
  const next = () => setActive((i) => (i === images.length - 1 ? 0 : i + 1));

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden bg-[#25272A] aspect-[16/10] border border-white/10">
        <AnimatePresence mode="wait">
          <motion.img
            key={images[active]}
            src={images[active]}
            alt={`${title} gallery image ${active + 1}`}
            initial={{ opacity: 0.25, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.25 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>

        <div className="absolute bottom-4 inset-x-4 flex items-center justify-between">
          <span className="bg-[#17191C]/80 border border-white/15 px-3 py-1 text-xs tracking-[0.18em] text-white/80">
            0{active + 1} / 0{images.length}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label={isRtl ? "الصورة السابقة" : "Previous image"}
              className="p-2.5 bg-[#17191C]/85 border border-white/20 text-white hover:border-[#B99A67] hover:text-[#B99A67] cursor-pointer"
            >
              {isRtl ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={isRtl ? "الصورة التالية" : "Next image"}
              className="p-2.5 bg-[#17191C]/85 border border-white/20 text-white hover:border-[#B99A67] hover:text-[#B99A67] cursor-pointer"
            >
              {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {images.map((img, i) => (
          <button
            key={`${img}-${i}`}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Select image ${i + 1}`}
            className={`overflow-hidden aspect-[4/3] border transition-all cursor-pointer ${
              i === active
                ? "border-[#B99A67] opacity-100"
                : "border-white/10 opacity-55 hover:opacity-90"
            }`}
          >
            <img src={img} alt="" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
