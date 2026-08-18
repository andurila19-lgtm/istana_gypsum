import Navbar from "@/components/sections/navbar";
import Footer from "@/components/sections/footer";
import FloatingActions from "@/components/ui/floating-actions";
import AIChatAssistant from "@/components/ui/ai-chat-assistant";
import PageHeader from "@/components/ui/page-header";
import Services from "@/components/sections/services";
import Process from "@/components/sections/process";
import CTA from "@/components/sections/cta";
import Link from "next/link";
import { Check, ArrowRight, ShieldCheck, HelpCircle } from "lucide-react";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const metadata = {
  title: "Layanan & Spesifikasi Plafon | Istana Gypsum",
  description: "Jasa pemasangan plafon gypsum, plafon PVC, partisi dinding gypsum, ornamen list profil GRC, dan renovasi interior bergaransi di Madiun, Ponorogo, & sekitarnya.",
};

const materialComparisons = [
  {
    name: "Plafon Gypsum",
    brand: "Jayaboard / Elephant / Aplus 9mm",
    waterProof: "Rentan Air (Indoor Kering)",
    durability: "10 - 15 Tahun",
    aesthetic: "Mewah & Mulus Tanpa Sambungan (Seamless)",
    bestFor: "Ruang Tamu, Kamar Tidur, Ruang Kerja, Aula",
    priceRange: "Mulai Rp 85.000 / m²",
  },
  {
    name: "Plafon PVC",
    brand: "Premium PVC 8mm Glossy / Wood Grain",
    waterProof: "100% Anti-Air & Anti-Rayap",
    durability: "15 - 20+ Tahun",
    aesthetic: "Modern Minimalis, Banyak Pilihan Motif",
    bestFor: "Teras, Kamar Mandi, Dapur, Ruko, Rumah Lembab",
    priceRange: "Mulai Rp 145.000 / m²",
  },
  {
    name: "Partisi Gypsum 2 Sisi",
    brand: "Rangka Hollow Galvalum + Gypsum 9mm/12mm",
    waterProof: "Indoor Kering (Opsional Glasswool Soundproof)",
    durability: "10 - 15 Tahun",
    aesthetic: "Rata & Mudah Dicat / Diberi Wallpaper",
    bestFor: "Penyekat Ruang Kantor, Kamar Tambahan, Ruko",
    priceRange: "Mulai Rp 165.000 / m²",
  },
  {
    name: "Plafon GRC Board",
    brand: "Semen Fiber Kalsiboard 4mm / 6mm",
    waterProof: "Tahan Air & Cuaca Ekstrem",
    durability: "15+ Tahun",
    aesthetic: "Kuat & Kokoh (Finishing Kompon Khusus)",
    bestFor: "Overstek Luar, Garasi, Teras Semi-Outdoor",
    priceRange: "Mulai Rp 95.000 / m²",
  },
];

export default async function LayananPage({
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
          badge="Layanan & Spesifikasi"
          title="Solusi Plafon & Interior Profesional"
          description="Menyediakan pilihan material bermutu tinggi, tenaga tukang berlisensi, dan pengerjaan berstandar arsitektur untuk hunian dan gedung komersial."
          breadcrumb="Layanan"
        />

        {/* Services Grid */}
        <Services />

        {/* Technical Material Comparison Table Section */}
        <section className="py-12 sm:py-20 bg-white border-t border-surface-container-high">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
            <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
              <span className="text-gold-accent font-semibold text-xs tracking-[0.2em] block mb-2 uppercase">
                Panduan Material
              </span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-primary leading-tight mb-3">
                Tabel Perbandingan Material Plafon &amp; Partisi
              </h2>
              <p className="text-on-surface-variant font-sans text-xs sm:text-base leading-relaxed">
                Pilih jenis material yang paling sesuai dengan kebutuhan ruangan, estetika, dan anggaran proyek Anda.
              </p>
            </div>

            {/* Comparison Table */}
            <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-brand-deep text-white uppercase text-[10px] sm:text-xs tracking-wider">
                  <tr>
                    <th className="p-3.5 sm:p-4">Jenis Material</th>
                    <th className="p-3.5 sm:p-4">Merk / Standar</th>
                    <th className="p-3.5 sm:p-4">Ketahanan Air</th>
                    <th className="p-3.5 sm:p-4">Tampilan &amp; Estetika</th>
                    <th className="p-3.5 sm:p-4">Aplikasi Terbaik</th>
                    <th className="p-3.5 sm:p-4">Estimasi Biaya</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-150 bg-white">
                  {materialComparisons.map((item, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="p-3.5 sm:p-4 font-bold text-gray-900 whitespace-nowrap">
                        {item.name}
                      </td>
                      <td className="p-3.5 sm:p-4 text-gray-600">
                        {item.brand}
                      </td>
                      <td className="p-3.5 sm:p-4 text-gray-700">
                        {item.waterProof}
                      </td>
                      <td className="p-3.5 sm:p-4 text-gray-600">
                        {item.aesthetic}
                      </td>
                      <td className="p-3.5 sm:p-4 text-gray-600">
                        {item.bestFor}
                      </td>
                      <td className="p-3.5 sm:p-4 font-bold text-primary whitespace-nowrap">
                        {item.priceRange}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Quick Estimator CTA Card */}
            <div className="mt-8 sm:mt-12 bg-surface-container-low p-6 sm:p-8 rounded-2xl border border-surface-container-high flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center sm:text-left">
                <h3 className="font-display font-bold text-lg sm:text-xl text-gray-900">
                  Ingin Tahu Berapa Total Biaya untuk Ruangan Anda?
                </h3>
                <p className="text-xs sm:text-sm text-gray-600">
                  Gunakan simulator kalkulator harga kami untuk menghitung estimasi biaya berdasarkan panjang dan lebar ruangan.
                </p>
              </div>
              <Link
                href="/kalkulator-biaya"
                className="inline-flex items-center gap-2 bg-primary hover:bg-brand-deep text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl shadow-md transition-all shrink-0 hover:scale-105"
              >
                Hitung di Kalkulator Biaya <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Process Flow */}
        <Process />

        <CTA />
      </main>
      <Footer />
      <FloatingActions />
      <AIChatAssistant />
    </>
  );
}
