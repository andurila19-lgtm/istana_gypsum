import Navbar from "@/components/sections/navbar";
import Footer from "@/components/sections/footer";
import FloatingActions from "@/components/ui/floating-actions";
import AIChatAssistant from "@/components/ui/ai-chat-assistant";
import PageHeader from "@/components/ui/page-header";
import About from "@/components/sections/about";
import WhyUs from "@/components/sections/why-us";
import TrustIndicators from "@/components/sections/trust-indicators";
import Stats from "@/components/sections/stats";
import CTA from "@/components/sections/cta";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const metadata = {
  title: "Tentang Kami | Istana Gypsum - Kontraktor Plafon & Interior Profesional",
  description: "Profil lengkap Istana Gypsum: sejarah berdiri sejak 2014, lisensi aplikator resmi Jayaboard & Elephant, tim ahli berpengalaman, dan komitmen garansi 180 hari.",
};

export default async function TentangKamiPage({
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
          badge="Company Profile"
          title="Tentang Istana Gypsum"
          description="Spesialis instalasi plafon gypsum, plafon PVC, partisi dinding, dan renovasi interior berkualitas arsitektural tinggi dengan standar mutu nasional sejak 2014."
          breadcrumb="Tentang Kami"
        />
        <div className="bg-gray-950 pb-8">
          <Stats />
        </div>
        <About />
        <WhyUs />
        <TrustIndicators />
        <CTA />
      </main>
      <Footer />
      <FloatingActions />
      <AIChatAssistant />
    </>
  );
}
