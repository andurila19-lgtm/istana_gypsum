import Navbar from "@/components/sections/navbar";
import Hero from "@/components/sections/hero";
import Stats from "@/components/sections/stats";
import Services from "@/components/sections/services";
import PriceCalculator from "@/components/sections/price-calculator";
import Portfolio from "@/components/sections/portfolio";
import WhyUs from "@/components/sections/why-us";
import FAQ from "@/components/sections/faq";
import CTA from "@/components/sections/cta";
import Footer from "@/components/sections/footer";
import FloatingActions from "@/components/ui/floating-actions";
import AIChatAssistant from "@/components/ui/ai-chat-assistant";

import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Navbar />
      <main className="overflow-x-hidden w-full max-w-full">
        {/* Section 1: Hero + Quick Stats */}
        <div className="bg-gray-950 pb-12 sm:pb-16 relative z-10 overflow-hidden">
          <Hero />
          <Stats />
        </div>

        {/* Section 2: Layanan & Solusi Plafon */}
        <Services />

        {/* Section 3: Kalkulator Harga (Fitur Pembeda Utama) */}
        <PriceCalculator />

        {/* Section 4: Portofolio Proyek Pilihan (6 Proyek Terbaik) */}
        <Portfolio limit={6} />

        {/* Section 5: Keunggulan (Kenapa Istana Gypsum: 4 Poin Inti) */}
        <WhyUs />

        {/* Section 6: CTA Penawaran + FAQ Singkat */}
        <CTA />
        <FAQ />
      </main>
      <Footer />
      <FloatingActions />
      <AIChatAssistant />
    </>
  );
}
