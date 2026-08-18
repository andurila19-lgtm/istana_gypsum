import Navbar from "@/components/sections/navbar";
import Footer from "@/components/sections/footer";
import FloatingActions from "@/components/ui/floating-actions";
import AIChatAssistant from "@/components/ui/ai-chat-assistant";
import PageHeader from "@/components/ui/page-header";
import PriceCalculator from "@/components/sections/price-calculator";
import FAQ from "@/components/sections/faq";
import CTA from "@/components/sections/cta";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const metadata = {
  title: "Kalkulator Biaya Plafon & Estimasi Harga Online | Istana Gypsum",
  description: "Hitung estimasi biaya pemasangan plafon gypsum, plafon PVC, drop ceiling, dan partisi secara instan dan akurat. Dapatkan rincian RAB dan konsultasi gratis.",
};

export default async function KalkulatorBiayaPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Navbar />
      <main>
        <PageHeader
          badge="Estimator Online"
          title="Kalkulator Biaya &amp; Estimasi Material"
          description="Simulasikan kebutuhan plafon dan partisi ruangan Anda secara real-time. Dapatkan estimasi total biaya material, rangka, dan jasa tukang profesional."
          breadcrumb="Kalkulator Biaya"
        />
        <PriceCalculator />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <FloatingActions />
      <AIChatAssistant />
    </>
  );
}
