"use client";

import { useState, useEffect } from "react";

export interface ServicePriceItem {
  id: string;
  name: string;
  badge?: string;
  baseMin: number;
  baseMax: number;
}

export interface FrameOptionItem {
  id: string;
  name: string;
  extraPerM2: number;
}

export interface ModelOptionItem {
  id: string;
  name: string;
  extraPerM2: number;
}

export interface PortfolioItemData {
  id: string;
  title: string;
  category: string;
  type: "Rumah" | "Kantor" | "Cafe" | "Masjid" | "Sekolah" | "Hotel";
  image: string;
  desc: string;
}

export interface TestimonialItemData {
  id: string;
  name: string;
  role: string;
  city: string;
  rating: number;
  comment: string;
}

export interface FaqItemData {
  id: string;
  question: string;
  answer: string;
}

export interface LeadItemData {
  id: string;
  clientName: string;
  phone: string;
  location: string;
  serviceType: string;
  areaSize: number;
  estBudget: string;
  date: string;
  status: "Baru Masuk" | "Sudah Disurvei" | "Deal / Pengerjaan" | "Selesai";
}

export interface PromoBannerData {
  enabled: boolean;
  text: string;
  badge: string;
}

export interface ContactSettingsData {
  whatsappNumber: string;
  address: string;
  hours: string;
  email: string;
  bankName: string;
  bankAccount: string;
  bankHolder: string;
}

export interface CmsStoreData {
  services: ServicePriceItem[];
  frames: FrameOptionItem[];
  models: ModelOptionItem[];
  projects: PortfolioItemData[];
  testimonials: TestimonialItemData[];
  faqs: FaqItemData[];
  leads: LeadItemData[];
  promo: PromoBannerData;
  contact: ContactSettingsData;
}

export const defaultCmsData: CmsStoreData = {
  services: [
    {
      id: "gypsum_standard",
      name: "Plafon Gypsum Standar (Aplus 9mm)",
      badge: "Paling Populer",
      baseMin: 85000,
      baseMax: 110000,
    },
    {
      id: "gypsum_premium",
      name: "Plafon Gypsum Premium (Jayaboard 9mm)",
      badge: "Kualitas Terbaik",
      baseMin: 105000,
      baseMax: 135000,
    },
    {
      id: "pvc_standard",
      name: "Plafon PVC Glossy / Putih Minimalis",
      badge: "Anti Air 100%",
      baseMin: 145000,
      baseMax: 175000,
    },
    {
      id: "pvc_premium",
      name: "Plafon PVC Motif Kayu Luxury",
      badge: "Mewah & Tahan Lama",
      baseMin: 175000,
      baseMax: 215000,
    },
    {
      id: "partition_2side",
      name: "Partisi Gypsum 2 Sisi (Insulasi)",
      badge: "Sekat Ruangan",
      baseMin: 165000,
      baseMax: 195000,
    },
    {
      id: "grc_board",
      name: "Plafon GRC Tahan Cuaca",
      badge: "Semi-Outdoor",
      baseMin: 95000,
      baseMax: 125000,
    },
  ],
  frames: [
    { id: "galvalum_standar", name: "Hollow Galvalum 0.3mm (Standar)", extraPerM2: 0 },
    { id: "galvalum_premium", name: "Hollow Galvalum 0.35mm (Heavy Duty)", extraPerM2: 12000 },
    { id: "metal_furing", name: "Sistem Metal Furing (Premium)", extraPerM2: 25000 },
  ],
  models: [
    { id: "flat", name: "Flat Minimalis (Rata Standar)", extraPerM2: 0 },
    { id: "drop_1level", name: "Drop Ceiling 1 Trap", extraPerM2: 25000 },
    { id: "drop_led", name: "Drop Ceiling + Jalur Hidden LED", extraPerM2: 45000 },
  ],
  projects: [
    {
      id: "p1",
      title: "Lobi Hotel Luxury Sands",
      category: "Plafon Hotel",
      type: "Hotel",
      desc: "Instalasi kubah custom dan lis profil ornamen klasik mewah",
      image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: "p2",
      title: "Kamar Utama Suite Presidensial",
      category: "Interior Hotel",
      type: "Hotel",
      desc: "Drop ceiling bertingkat dengan lampu LED tersembunyi dan lis emas",
      image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: "p4",
      title: "Kamar Tidur Villa Modern",
      category: "Plafon Hunian",
      type: "Rumah",
      desc: "Desain tray ceiling minimalis dengan pencahayaan hangat",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: "p5",
      title: "Ruang Tamu Minimalis Modern",
      category: "Ruang Tamu Hunian",
      type: "Rumah",
      desc: "Plafon gypsum drop ceiling 2 lapis dengan ambient light",
      image: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?q=80&w=800&auto=format&fit=crop",
    },
    {
      id: "p7",
      title: "Ruang Kerja Tech Hub",
      category: "Kantor Korporat",
      type: "Kantor",
      desc: "Plafon akustik modern dan sekat partisi modular",
      image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1200&auto=format&fit=crop",
    },
    {
      id: "p10",
      title: "Kafe Minimalis Industrial",
      category: "Interior Kafe",
      type: "Cafe",
      desc: "Plafon gypsum rangka hitam ekspos dengan lampu gantung warm",
      image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=800&auto=format&fit=crop",
    },
  ],
  testimonials: [
    {
      id: "t1",
      name: "Bambang Soediro",
      role: "Pemilik Rumah Tinggal",
      city: "Madiun Kota",
      rating: 5,
      comment: "Pengerjaan plafon drop ceiling ruang tamu sangat rapi dan presisi. Tukang sopan, bersih, dan tepat waktu sesuai estimasi.",
    },
    {
      id: "t2",
      name: "Dewi Anggraini",
      role: "Owner Resto Kopi",
      city: "Ponorogo",
      rating: 5,
      comment: "Kombinasi plafon PVC motif kayu dan gypsum di kafe kami membuat suasana jadi sangat mewah. Pelayanan survei gratisnya sangat memuaskan.",
    },
    {
      id: "t3",
      name: "Ir. Hendra Gunawan",
      role: "Kontraktor Utama PT Prima Karya",
      city: "Magetan",
      rating: 5,
      comment: "Partner subkontraktor plafon dan partisi yang sangat bisa diandalkan untuk proyek komersial. Rangka galvalum tebal dan garansi resmi.",
    },
  ],
  faqs: [
    {
      id: "f1",
      question: "Berapa lama estimasi pengerjaan plafon rumah standar?",
      answer: "Untuk luas ruangan 40-70 m², pengerjaan rata-rata memakan waktu 3 sampai 5 hari kerja sampai siap finishing cat.",
    },
    {
      id: "f2",
      question: "Apakah ada biaya untuk survei lokasi dan konsultasi?",
      answer: "Survei lokasi dan konsultasi desain perhitungan RAB 100% GRATIS untuk seluruh wilayah Karesidenan Madiun dan sekitarnya.",
    },
    {
      id: "f3",
      question: "Berapa lama masa garansi yang diberikan Istana Gypsum?",
      answer: "Kami memberikan garansi fisik pengerjaan tertulis selama 180 hari (6 bulan) bebas retak sambungan dan bebas lendut.",
    },
  ],
  leads: [
    {
      id: "L101",
      clientName: "Bpk. Rahmat Santoso",
      phone: "0812-8899-7711",
      location: "Taman, Kota Madiun",
      serviceType: "Plafon Gypsum Premium Drop LED",
      areaSize: 48,
      estBudget: "Rp 6.800.000 - Rp 7.500.000",
      date: "18 Agu 2026",
      status: "Sudah Disurvei",
    },
    {
      id: "L102",
      clientName: "Ibu Ratna Pertiwi",
      phone: "0857-3321-4490",
      location: "Babadan, Ponorogo",
      serviceType: "Plafon PVC Motif Kayu",
      areaSize: 72,
      estBudget: "Rp 13.500.000 - Rp 15.000.000",
      date: "17 Agu 2026",
      status: "Deal / Pengerjaan",
    },
    {
      id: "L103",
      clientName: "dr. Aris Wibowo",
      phone: "0813-9090-1123",
      location: "Magetan Kota",
      serviceType: "Partisi Gypsum 2 Sisi + Ruang Tamu",
      areaSize: 35,
      estBudget: "Rp 5.200.000 - Rp 6.000.000",
      date: "18 Agu 2026",
      status: "Baru Masuk",
    },
  ],
  promo: {
    enabled: true,
    text: "Promo Spesial Bulan Ini: Gratis Desain 3D + Diskon 5% untuk Pemasangan di Atas 50m²!",
    badge: "PROMO TERBATAS",
  },
  contact: {
    whatsappNumber: "6281234567890",
    address: "Jl. Raya Madiun-Ponorogo No. 88, Karesidenan Madiun, Jawa Timur, Indonesia",
    hours: "Senin - Sabtu: 08:00 - 17:00 WIB",
    email: "hello@istanagypsum.com",
    bankName: "BCA / Bank Central Asia",
    bankAccount: "177-092-8819",
    bankHolder: "Istana Gypsum Official",
  },
};

const STORAGE_KEY = "istana_gypsum_cms_data_v2";

export function useCmsData() {
  const [data, setData] = useState<CmsStoreData>(defaultCmsData);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setData(JSON.parse(saved));
      }
    } catch (e) {
      console.warn("Failed to load CMS data from localStorage", e);
    }
    setIsLoaded(true);
  }, []);

  const saveCmsData = (newData: CmsStoreData) => {
    setData(newData);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
      window.dispatchEvent(new Event("storage"));
    } catch (e) {
      console.error("Failed to save CMS data to localStorage", e);
    }
  };

  const resetToDefault = () => {
    setData(defaultCmsData);
    try {
      localStorage.removeItem(STORAGE_KEY);
      window.dispatchEvent(new Event("storage"));
    } catch (e) {
      console.error("Failed to reset CMS data", e);
    }
  };

  return { data, isLoaded, saveCmsData, resetToDefault };
}
