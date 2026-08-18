import Navbar from "@/components/sections/navbar";
import Footer from "@/components/sections/footer";
import FloatingActions from "@/components/ui/floating-actions";
import AIChatAssistant from "@/components/ui/ai-chat-assistant";
import PageHeader from "@/components/ui/page-header";
import Portfolio from "@/components/sections/portfolio";
import BeforeAfterSection from "@/components/sections/before-after-section";
import Testimonials from "@/components/sections/testimonials";
import CTA from "@/components/sections/cta";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const metadata = {
  title: "Portofolio & Galeri Proyek Plafon | Istana Gypsum",
  description: "Dokumentasi hasil pengerjaan proyek plafon gypsum, drop ceiling lampu LED, plafon PVC, dan renovasi interior rumah, kantor, kafe, dan tempat ibadah.",
};

export default async function PortofolioPage({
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
          badge="Galeri Karya"
          title="Portofolio Proyek &amp; Hasil Pengerjaan"
          description="Eksplorasi dokumentasi proyek nyata yang telah kami selesaikan dengan presisi, kerapian sambungan, dan kepuasan pemilik bangunan."
          breadcrumb="Portofolio"
        />
        <Portfolio />
        <BeforeAfterSection />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
      <FloatingActions />
      <AIChatAssistant />
    </>
  );
}
