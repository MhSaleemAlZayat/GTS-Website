import { PaButton } from "@/components/ui/Primitives";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#25272A] flex items-center justify-center px-5">
      <div className="bg-white border border-[#E5E1D9] p-10 sm:p-14 max-w-lg text-center space-y-5">
        <p className="arch-label text-[#B99A67]">404</p>
        <h1 className="font-heading text-3xl sm:text-4xl font-semibold">
          Page Not Found
        </h1>
        <p className="text-sm text-[#77736D] leading-relaxed">
          The page you requested could not be found. Return to the GTS architectural platform in English or Arabic.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <PaButton href="/en" variant="charcoal">
            English Home
          </PaButton>
          <PaButton href="/ar" variant="outline-dark">
            الرئيسية بالعربية
          </PaButton>
        </div>
      </div>
    </div>
  );
}
