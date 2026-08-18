import Navbar from "@/components/sections/navbar";
import Footer from "@/components/sections/footer";
import FloatingActions from "@/components/ui/floating-actions";
import AIChatAssistant from "@/components/ui/ai-chat-assistant";
import PageHeader from "@/components/ui/page-header";
import Partnership from "@/components/sections/partnership";
import BusinessInquiry from "@/components/sections/business-inquiry";
import CTA from "@/components/sections/cta";
import { Handshake, Building2, Truck, ShieldCheck, Users, FileCheck } from "lucide-react";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const metadata = {
  title: "Kemitraan B2B, Kontraktor & Developer | Istana Gypsum",
  description: "Program kerja sama subkontraktor plafon, suplai material borongan, dan tender proyek untuk kontraktor, arsitek, desainer interior, dan developer properti.",
};

const partnershipBenefits = [
  {
    icon: Building2,
    title: "Skema Subkon Terpercaya",
    desc: "Siap menjadi mitra subkontraktor spesialis plafon & partisi dengan komitmen jadwal on-time dan tenaga kerja bersertifikat.",
  },
  {
    icon: Truck,
    title: "Suplai Material Skala Besar",
    desc: "Harga grosir kompetitif untuk papan gypsum Jayaboard/Elephant, hollow galvalum tebal, panel PVC, dan aksesoris plafon.",
  },
  {
    icon: FileCheck,
    title: "Legalitas & SPK Resmi",
    desc: "Mendukung kelengkapan administrasi tender proyek, Surat Perjanjian Kerja (SPK), dan faktur/invoice resmi untuk kebutuhan audit.",
  },
  {
    icon: ShieldCheck,
    title: "Garansi Pekerjaan 180 Hari",
    desc: "Menjamin mutu hasil instalasi bebas lendut, retak rambut, atau masalah struktural dengan jaminan servis berkala.",
  },
];

export default async function KemitraanPage({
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
          badge="B2B & Enterprise"
          title="Kemitraan Kontraktor &amp; Pengembang"
          description="Solusi sinergis untuk kontraktor utama, konsultan arsitektur, pengembang perumahan, dan pengelola gedung komersial."
          breadcrumb="Kemitraan"
        />

        <Partnership />

        {/* B2B Value Highlights Section */}
        <section className="py-12 sm:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
            <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
              <span className="text-gold-accent font-semibold text-xs tracking-[0.2em] block mb-2 uppercase">
                Keunggulan Mitra
              </span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-primary leading-tight mb-3">
                Mengapa Memilih Kami Sebagai Mitra Subkontraktor?
              </h2>
              <p className="text-on-surface-variant font-sans text-xs sm:text-base leading-relaxed">
                Kami memahami pentingnya ketepatan waktu, efisiensi anggaran, dan standar mutu tinggi pada setiap proyek Anda.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
              {partnershipBenefits.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-surface-container-low p-3.5 sm:p-6 rounded-xl sm:rounded-2xl border border-surface-container-high hover:border-primary/20 hover:bg-white transition-all duration-300 group flex flex-col justify-between shadow-xs"
                >
                  <div>
                    <div className="w-8 h-8 sm:w-11 sm:h-11 bg-primary/10 rounded-lg sm:rounded-xl flex items-center justify-center text-primary mb-3 sm:mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                      <item.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <h3 className="font-display font-bold text-xs sm:text-base text-gray-900 mb-1 sm:mb-2 group-hover:text-primary transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[11px] sm:text-sm text-gray-600 leading-relaxed line-clamp-3 sm:line-clamp-none">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* B2B Inquiry Form */}
        <BusinessInquiry />

        <CTA />
      </main>
      <Footer />
      <FloatingActions />
      <AIChatAssistant />
    </>
  );
}
