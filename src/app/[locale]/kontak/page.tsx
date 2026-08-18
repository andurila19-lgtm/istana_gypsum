import Navbar from "@/components/sections/navbar";
import Footer from "@/components/sections/footer";
import FloatingActions from "@/components/ui/floating-actions";
import AIChatAssistant from "@/components/ui/ai-chat-assistant";
import PageHeader from "@/components/ui/page-header";
import BusinessInquiry from "@/components/sections/business-inquiry";
import Coverage from "@/components/sections/coverage";
import FAQ from "@/components/sections/faq";
import CTA from "@/components/sections/cta";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const metadata = {
  title: "Kontak & Alamat Workshop | Istana Gypsum",
  description: "Hubungi Istana Gypsum untuk konsultasi gratis dan permohonan survei lokasi. Kantor dan workshop di Madiun, Ponorogo, Magetan, Ngawi, & sekitarnya.",
};

export default async function KontakPage({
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
          badge="Hubungi Kami"
          title="Kontak, Workshop &amp; Layanan Survei"
          description="Konsultasikan rencana renovasi plafon atau interior Anda bersama tim teknis kami. Layanan survei lokasi dan estimasi RAB gratis untuk wilayah Jawa Timur & Jawa Tengah."
          breadcrumb="Kontak"
        />

        <BusinessInquiry />
        <Coverage />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <FloatingActions />
      <AIChatAssistant />
    </>
  );
}
