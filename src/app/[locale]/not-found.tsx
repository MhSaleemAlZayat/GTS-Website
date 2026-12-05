import { SITE_COPY } from "@/content/uiCopy";
import { ArchButton } from "@/components/ui/ArchButton";

export default function LocaleNotFound() {
  const copy = SITE_COPY.en.pages.notFound;

  return (
    <div className="min-h-[82vh] bg-[#17191C] text-white flex items-center justify-center px-5 pt-28 pb-20">
      <div className="max-w-xl text-center space-y-6">
        <p className="micro-label text-[#B99A67]">{copy.code}</p>
        <h1 className="font-editorial text-5xl sm:text-6xl font-light leading-tight">
          {copy.title}
        </h1>
        <p className="text-sm sm:text-base text-white/65 leading-relaxed">
          {copy.description}
        </p>
        <div className="pt-4 flex flex-wrap justify-center gap-4">
          <ArchButton href="/en" variant="gold">
            {copy.homeCta}
          </ArchButton>
          <ArchButton href="/en/products" variant="outline-light">
            {copy.productsCta}
          </ArchButton>
        </div>
      </div>
    </div>
  );
}
