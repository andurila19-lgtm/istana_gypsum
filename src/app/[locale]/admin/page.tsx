"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  useCmsData,
  ServicePriceItem,
  PortfolioItemData,
  TestimonialItemData,
  FaqItemData,
  LeadItemData,
  ContactSettingsData,
  PromoBannerData,
} from "@/lib/cms-store";
import {
  Lock,
  DollarSign,
  Image as ImageIcon,
  Phone,
  Save,
  RotateCcw,
  Plus,
  Trash2,
  CheckCircle,
  Eye,
  Users,
  MessageSquare,
  HelpCircle,
  Tag,
  TrendingUp,
  Calculator,
  Calendar,
  Building,
  CheckCircle2,
  X,
  CreditCard,
  Send,
  LayoutDashboard,
  Menu,
  ChevronRight,
  LogOut,
  Bell,
  Activity,
  Layers,
  Pencil,
} from "lucide-react";

export default function AdminPage() {
  const { data, isLoaded, saveCmsData, resetToDefault } = useCmsData();

  // Auth State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState("");

  // Sidebar & Mobile Nav State
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Active Tab: 7 Comprehensive Panels
  const [activeTab, setActiveTab] = useState<
    "overview" | "leads" | "prices" | "portfolio" | "testimonials" | "faqs" | "settings"
  >("overview");
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Local Editable States
  const [servicesList, setServicesList] = useState<ServicePriceItem[]>([]);
  const [projectsList, setProjectsList] = useState<PortfolioItemData[]>([]);
  const [testimonialsList, setTestimonialsList] = useState<TestimonialItemData[]>([]);
  const [faqsList, setFaqsList] = useState<FaqItemData[]>([]);
  const [leadsList, setLeadsList] = useState<LeadItemData[]>([]);
  const [promoBanner, setPromoBanner] = useState<PromoBannerData>({ enabled: true, text: "", badge: "" });
  const [contactSettings, setContactSettings] = useState<ContactSettingsData>({
    whatsappNumber: "",
    address: "",
    hours: "",
    email: "",
    bankName: "",
    bankAccount: "",
    bankHolder: "",
  });

  // Modal States
  const [showAddProjectModal, setShowAddProjectModal] = useState(false);
  const [showEditProjectModal, setShowEditProjectModal] = useState(false);
  const [editingProject, setEditingProject] = useState<PortfolioItemData | null>(null);
  const [showAddTestimonialModal, setShowAddTestimonialModal] = useState(false);
  const [showAddFaqModal, setShowAddFaqModal] = useState(false);

  // New Item States
  const [newProject, setNewProject] = useState({
    title: "",
    category: "Plafon Hunian",
    type: "Rumah" as "Rumah" | "Kantor" | "Cafe" | "Masjid" | "Sekolah" | "Hotel",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=800&auto=format&fit=crop",
    desc: "Pemasangan plafon gypsum drop ceiling dengan hasil mulus dan rapi",
  });

  const [newTestimonial, setNewTestimonial] = useState({
    name: "",
    role: "Pemilik Rumah",
    city: "Madiun",
    rating: 5,
    comment: "",
  });

  const [newFaq, setNewFaq] = useState({
    question: "",
    answer: "",
  });

  // Sync with loaded CMS data
  useEffect(() => {
    if (isLoaded) {
      setServicesList(data.services || []);
      setProjectsList(data.projects || []);
      setTestimonialsList(data.testimonials || []);
      setFaqsList(data.faqs || []);
      setLeadsList(data.leads || []);
      setPromoBanner(data.promo || { enabled: true, text: "", badge: "" });
      setContactSettings(data.contact || {});
    }
  }, [isLoaded, data]);

  // Session storage check
  useEffect(() => {
    const session = sessionStorage.getItem("istana_gypsum_admin_auth");
    if (session === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      passwordInput === "istanaadmin" ||
      passwordInput === "istanagypsum2026" ||
      passwordInput === "admin123" ||
      passwordInput === "owner"
    ) {
      setIsAuthenticated(true);
      sessionStorage.setItem("istana_gypsum_admin_auth", "true");
      setAuthError("");
    } else {
      setAuthError("Kata sandi salah! Coba: istanaadmin");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem("istana_gypsum_admin_auth");
  };

  const triggerSaveNotification = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleSaveAll = () => {
    saveCmsData({
      ...data,
      services: servicesList,
      projects: projectsList,
      testimonials: testimonialsList,
      faqs: faqsList,
      leads: leadsList,
      promo: promoBanner,
      contact: contactSettings,
    });
    triggerSaveNotification();
  };

  const handleServicePriceChange = (id: string, field: "baseMin" | "baseMax", val: number) => {
    setServicesList((prev) =>
      prev.map((s) => (s.id === id ? { ...s, [field]: isNaN(val) ? 0 : val } : s))
    );
  };

  const handleLeadStatusChange = (id: string, newStatus: any) => {
    const updated = leadsList.map((l) => (l.id === id ? { ...l, status: newStatus } : l));
    setLeadsList(updated);
    saveCmsData({ ...data, leads: updated });
    triggerSaveNotification();
  };

  // Add Project
  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProject.title.trim()) return;
    const created: PortfolioItemData = {
      id: "p_" + Date.now(),
      title: newProject.title,
      category: newProject.category,
      type: newProject.type,
      image: newProject.image,
      desc: newProject.desc,
    };
    const updated = [created, ...projectsList];
    setProjectsList(updated);
    saveCmsData({ ...data, projects: updated });
    setShowAddProjectModal(false);
    triggerSaveNotification();
  };

  // Edit Project
  const handleEditProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject || !editingProject.title.trim()) return;
    const updated = projectsList.map((p) => (p.id === editingProject.id ? editingProject : p));
    setProjectsList(updated);
    saveCmsData({ ...data, projects: updated });
    setShowEditProjectModal(false);
    setEditingProject(null);
    triggerSaveNotification();
  };

  // Add Testimonial
  const handleAddTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTestimonial.name.trim()) return;
    const created: TestimonialItemData = {
      id: "t_" + Date.now(),
      name: newTestimonial.name,
      role: newTestimonial.role,
      city: newTestimonial.city,
      rating: newTestimonial.rating,
      comment: newTestimonial.comment,
    };
    const updated = [created, ...testimonialsList];
    setTestimonialsList(updated);
    saveCmsData({ ...data, testimonials: updated });
    setShowAddTestimonialModal(false);
    triggerSaveNotification();
  };

  // Add FAQ
  const handleAddFaq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFaq.question.trim()) return;
    const created: FaqItemData = {
      id: "f_" + Date.now(),
      question: newFaq.question,
      answer: newFaq.answer,
    };
    const updated = [...faqsList, created];
    setFaqsList(updated);
    saveCmsData({ ...data, faqs: updated });
    setShowAddFaqModal(false);
    triggerSaveNotification();
  };

  // Menu items list
  const navMenuItems = [
    { id: "overview", label: "Ringkasan Bisnis", icon: LayoutDashboard, badge: null },
    { id: "leads", label: "Permohonan Survei", icon: Users, badge: `${leadsList.length}` },
    { id: "prices", label: "Tarif Kalkulator", icon: DollarSign, badge: "Live" },
    { id: "portfolio", label: "Galeri Portofolio", icon: ImageIcon, badge: `${projectsList.length}` },
    { id: "testimonials", label: "Testimoni Pelanggan", icon: MessageSquare, badge: null },
    { id: "faqs", label: "Tanya Jawab (FAQ)", icon: HelpCircle, badge: null },
    { id: "settings", label: "Kontak & Rekening", icon: Phone, badge: null },
  ];

  // 1. LOGIN SCREEN
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4 sm:p-6">
        <div className="max-w-[340px] sm:max-w-sm w-full bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-2xl border border-gray-150">
          <div className="text-center mb-5">
            <div className="w-11 h-11 sm:w-13 sm:h-13 bg-primary text-white rounded-xl flex items-center justify-center mx-auto mb-2.5 shadow-md shadow-primary/20">
              <Lock className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h1 className="font-display text-base sm:text-lg font-black text-gray-900 leading-tight">
              Dashboard Admin Istana Gypsum
            </h1>
            <p className="text-[10px] sm:text-xs text-gray-500 mt-1">
              Panel Kelola Bisnis, Harga &amp; Portofolio
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-3.5">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-700 mb-1">
                Kata Sandi Admin
              </label>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Masukkan kata sandi..."
                className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm font-medium text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-all"
                autoFocus
              />
              {authError && (
                <p className="text-[10px] text-red-600 font-semibold mt-1">{authError}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-primary hover:bg-brand-deep text-white font-bold text-xs sm:text-sm py-2.5 sm:py-3 rounded-xl transition-all shadow-md hover:shadow-primary/25 cursor-pointer"
            >
              Masuk ke Dashboard
            </button>
          </form>

          <div className="mt-4 pt-3.5 border-t border-gray-100 text-center space-y-2">
            <p className="text-[10px] text-gray-400">
              Kata Sandi Admin: <span className="font-mono font-bold text-primary">istanaadmin</span>
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-[11px] text-gray-600 hover:text-primary font-bold"
            >
              ← Kembali ke Website Utama
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 2. TRUE ADMIN DASHBOARD WITH SIDEBAR LAYOUT
  return (
    <div className="min-h-screen bg-surface-container-low flex flex-col lg:flex-row text-gray-900">
      
      {/* ================= DESKTOP SIDEBAR & MOBILE DRAWER ================= */}
      {/* Mobile & Tablet Drawer Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/60 z-50 lg:hidden backdrop-blur-xs"
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 bottom-0 z-50 w-64 bg-gray-950 text-white flex flex-col justify-between transition-transform duration-300 ease-in-out border-r border-gray-800 shrink-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        } h-screen overflow-y-auto`}
      >
        <div className="p-4 sm:p-5 space-y-6">
          {/* Brand Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center font-black text-lg shadow-md shadow-primary/30">
                IG
              </div>
              <div>
                <h2 className="font-display font-black text-sm text-white leading-tight uppercase">
                  Istana Gypsum
                </h2>
                <span className="text-[9px] font-bold text-gold-accent tracking-widest uppercase">
                  ADMIN DASHBOARD
                </span>
              </div>
            </div>

            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1 text-gray-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="space-y-1">
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-500 px-3 mb-2">
              Menu Dashboard
            </p>
            {navMenuItems.map((item) => {
              const active = activeTab === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id as any);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                    active
                      ? "bg-primary text-white shadow-md shadow-primary/30"
                      : "text-gray-400 hover:bg-gray-900 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${active ? "text-white" : "text-gray-400"}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-md ${
                        active ? "bg-white/20 text-white" : "bg-primary/20 text-primary"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer User Card */}
        <div className="p-4 border-t border-gray-800 space-y-3">
          <div className="flex items-center gap-3 bg-gray-900 p-2.5 rounded-xl">
            <div className="w-8 h-8 rounded-full bg-gold-accent text-gray-950 font-black text-xs flex items-center justify-center">
              AD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-white truncate">Owner Istana Gypsum</p>
              <p className="text-[9px] text-green-400 font-semibold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Online
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <Link
              href="/"
              target="_blank"
              className="flex-1 py-1.5 bg-gray-800 hover:bg-gray-700 text-white rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 transition-colors"
            >
              <Eye className="w-3 h-3" />
              <span>Lihat Web</span>
            </Link>

            <button
              onClick={handleLogout}
              className="px-3 py-1.5 bg-red-900/40 hover:bg-red-800 text-red-300 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
            >
              <LogOut className="w-3 h-3" />
            </button>
          </div>
        </div>
      </aside>

      {/* ================= MAIN CONTENT CANVAS ================= */}
      <main className="flex-1 flex flex-col min-w-0 pb-20 lg:pb-8 overflow-y-auto">
        
        {/* Top Breadcrumb Header Bar */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-30 px-4 sm:px-8 py-3 flex items-center justify-between gap-4 shadow-xs">
          <div className="flex items-center gap-2.5">
            <div>
              <div className="flex items-center gap-1.5 text-[9px] sm:text-xs text-gray-400 font-bold uppercase tracking-wider">
                <span>Dashboard</span>
                <ChevronRight className="w-3 h-3 text-gray-300" />
                <span className="text-primary font-extrabold">
                  {navMenuItems.find((m) => m.id === activeTab)?.label}
                </span>
              </div>
              <h1 className="font-display font-black text-xs sm:text-base md:text-lg text-gray-900 leading-tight">
                {navMenuItems.find((m) => m.id === activeTab)?.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {savedSuccess && (
              <span className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-200">
                <CheckCircle2 className="w-3.5 h-3.5" /> Tersimpan
              </span>
            )}

            <button
              onClick={handleSaveAll}
              className="bg-primary hover:bg-brand-deep text-white font-bold text-[11px] sm:text-xs px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Simpan</span>
            </button>
          </div>
        </header>

        {/* Dashboard Body Canvas */}
        <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl w-full mx-auto">
          
          {/* Toast Notification Alert */}
          {savedSuccess && (
            <div className="bg-green-600 text-white px-4 py-2.5 rounded-xl shadow-lg flex items-center justify-between animate-fade-in sm:hidden">
              <div className="flex items-center gap-2 text-xs font-bold">
                <CheckCircle className="w-4 h-4" />
                <span>Perubahan berhasil disimpan &amp; aktif di website!</span>
              </div>
            </div>
          )}

          {/* ================= TAB 1: OVERVIEW DASHBOARD ================= */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* 4 Big KPI Metric Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
                <div className="bg-white p-4 sm:p-6 rounded-2xl border border-gray-200 shadow-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] sm:text-xs font-bold uppercase text-gray-500">Estimasi Dihitung</span>
                    <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <Calculator className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="text-2xl sm:text-3xl font-black text-gray-900">389x</p>
                  <p className="text-[10px] text-green-600 font-bold flex items-center gap-1">
                    <span>↑ +28%</span> <span className="text-gray-400 font-normal">dari bulan lalu</span>
                  </p>
                </div>

                <div className="bg-white p-4 sm:p-6 rounded-2xl border border-gray-200 shadow-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] sm:text-xs font-bold uppercase text-gray-500">Permohonan Survei</span>
                    <div className="w-8 h-8 rounded-xl bg-gold-accent/20 text-yellow-700 flex items-center justify-center">
                      <Users className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="text-2xl sm:text-3xl font-black text-gray-900">{leadsList.length + 25}</p>
                  <p className="text-[10px] text-primary font-bold">
                    Area Madiun, Ponorogo, Magetan
                  </p>
                </div>

                <div className="bg-white p-4 sm:p-6 rounded-2xl border border-gray-200 shadow-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] sm:text-xs font-bold uppercase text-gray-500">Potensi Nilai Proyek</span>
                    <div className="w-8 h-8 rounded-xl bg-green-100 text-green-700 flex items-center justify-center">
                      <DollarSign className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="text-2xl sm:text-3xl font-black text-gray-900">Rp 148 Jt</p>
                  <p className="text-[10px] text-gray-500 font-medium">Berdasarkan simulasi ukuran</p>
                </div>

                <div className="bg-white p-4 sm:p-6 rounded-2xl border border-gray-200 shadow-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] sm:text-xs font-bold uppercase text-gray-500">Rating Kepuasan</span>
                    <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="text-2xl sm:text-3xl font-black text-gray-900">4.9 / 5.0</p>
                  <p className="text-[10px] text-gold-accent font-bold">★★★★★ (100+ Proyek Selesai)</p>
                </div>
              </div>

              {/* Middle Section: Recent Leads & Material Distribution */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Left (2 Cols): Permohonan Survei Terbaru */}
                <div className="lg:col-span-2 bg-white p-5 sm:p-6 rounded-2xl border border-gray-200 shadow-xs space-y-4">
                  <div className="flex items-center justify-between border-b border-gray-150 pb-3">
                    <div>
                      <h3 className="font-display font-extrabold text-sm sm:text-base text-gray-900">
                        Permohonan Survei &amp; Leads Terbaru
                      </h3>
                      <p className="text-[10px] sm:text-xs text-gray-500">Customer yang baru menghitung estimasi biaya</p>
                    </div>
                    <button
                      onClick={() => setActiveTab("leads")}
                      className="text-xs font-bold text-primary hover:underline"
                    >
                      Lihat Semua →
                    </button>
                  </div>

                  <div className="space-y-3">
                    {leadsList.slice(0, 3).map((lead) => (
                      <div
                        key={lead.id}
                        className="p-3 bg-surface-container-low rounded-xl border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-xs sm:text-sm text-gray-900">{lead.clientName}</span>
                            <span className="text-[9px] font-bold px-2 py-0.5 bg-primary/10 text-primary rounded">
                              {lead.serviceType}
                            </span>
                          </div>
                          <p className="text-[10px] sm:text-xs text-gray-500 mt-0.5">
                            📍 {lead.location} • Luas: <strong>{lead.areaSize} m²</strong> • {lead.estBudget}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 self-start sm:self-auto">
                          <span
                            className={`text-[9px] font-extrabold px-2 py-1 rounded-md ${
                              lead.status === "Deal / Pengerjaan"
                                ? "bg-green-100 text-green-800"
                                : lead.status === "Sudah Disurvei"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {lead.status}
                          </span>
                          <a
                            href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, "")}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-xs font-bold flex items-center gap-1"
                          >
                            <Send className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right (1 Col): Komposisi Permintaan Plafon */}
                <div className="bg-white p-5 sm:p-6 rounded-2xl border border-gray-200 shadow-xs space-y-4">
                  <h3 className="font-display font-extrabold text-sm sm:text-base text-gray-900 border-b border-gray-150 pb-3">
                    Komposisi Permintaan Material
                  </h3>

                  <div className="space-y-3.5">
                    <div>
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span>Plafon Gypsum Drop Ceiling</span>
                        <span className="text-primary">62%</span>
                      </div>
                      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full w-[62%]" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span>Plafon PVC Motif Kayu / Putih</span>
                        <span className="text-yellow-600">24%</span>
                      </div>
                      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-yellow-500 rounded-full w-[24%]" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span>Partisi Gypsum 2 Sisi Ruangan</span>
                        <span className="text-gray-700">14%</span>
                      </div>
                      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-gray-700 rounded-full w-[14%]" />
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-gray-150">
                    <p className="text-[10px] text-gray-500 leading-relaxed">
                      💡 <strong>Tips Bisnis:</strong> Permintaan plafon gypsum drop ceiling mendominasi 62% di Madiun &amp; Ponorogo.
                    </p>
                  </div>
                </div>
              </div>

              {/* Promo Banner Setting */}
              <div className="bg-white p-5 sm:p-6 rounded-2xl border border-gray-200 shadow-xs space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-150 pb-3">
                  <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4 text-primary" />
                    <h3 className="font-bold text-xs sm:text-sm text-gray-900">
                      Pengaturan Banner Promo di Beranda
                    </h3>
                  </div>
                  <label className="flex items-center gap-2 text-xs font-bold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={promoBanner.enabled}
                      onChange={(e) => setPromoBanner({ ...promoBanner, enabled: e.target.checked })}
                      className="w-4 h-4 accent-primary rounded"
                    />
                    <span>Aktifkan Banner Promo</span>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="text-[10px] font-bold uppercase text-gray-500 block mb-1">Badge</label>
                    <input
                      type="text"
                      value={promoBanner.badge}
                      onChange={(e) => setPromoBanner({ ...promoBanner, badge: e.target.value })}
                      placeholder="PROMO BULAN INI"
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-bold text-gray-900"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="text-[10px] font-bold uppercase text-gray-500 block mb-1">Teks Promo</label>
                    <input
                      type="text"
                      value={promoBanner.text}
                      onChange={(e) => setPromoBanner({ ...promoBanner, text: e.target.value })}
                      placeholder="Gratis Desain 3D + Diskon 5%..."
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-medium text-gray-900"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= TAB 2: LEADS INBOX ================= */}
          {activeTab === "leads" && (
            <div className="bg-white p-5 sm:p-7 rounded-2xl border border-gray-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-gray-150 pb-4">
                <div>
                  <h2 className="font-display font-extrabold text-base sm:text-lg text-gray-900">
                    Log Permohonan Survei &amp; Calon Klien ({leadsList.length})
                  </h2>
                  <p className="text-xs text-gray-500">
                    Daftar calon customer yang telah mengirim rincian ukuran dan meminta jadwal survei.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {leadsList.map((lead) => (
                  <div
                    key={lead.id}
                    className="p-4 bg-surface-container-low rounded-xl border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-gray-900">{lead.clientName}</span>
                        <span className="text-[10px] px-2 py-0.5 bg-primary/10 text-primary font-extrabold rounded">
                          {lead.date}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600">
                        📍 {lead.location} • 📐 <strong>{lead.areaSize} m²</strong> ({lead.serviceType})
                      </p>
                      <p className="text-xs text-primary font-bold">
                        Estimasi Biaya: {lead.estBudget}
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <select
                        value={lead.status}
                        onChange={(e) => handleLeadStatusChange(lead.id, e.target.value)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                          lead.status === "Deal / Pengerjaan"
                            ? "bg-green-100 text-green-800 border-green-300"
                            : lead.status === "Sudah Disurvei"
                            ? "bg-blue-100 text-blue-800 border-blue-300"
                            : "bg-yellow-100 text-yellow-800 border-yellow-300"
                        }`}
                      >
                        <option value="Baru Masuk">Baru Masuk</option>
                        <option value="Sudah Disurvei">Sudah Disurvei</option>
                        <option value="Deal / Pengerjaan">Deal / Pengerjaan</option>
                        <option value="Selesai">Selesai</option>
                      </select>

                      <a
                        href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Chat WA</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================= TAB 3: PRICE MANAGER ================= */}
          {activeTab === "prices" && (
            <div className="bg-white p-5 sm:p-7 rounded-2xl border border-gray-200 shadow-xs space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-150 pb-4">
                <div>
                  <h2 className="font-display font-extrabold text-base sm:text-lg text-gray-900">
                    Tarif Dasar Material &amp; Jasa Pasang (per m²)
                  </h2>
                  <p className="text-xs text-gray-500">
                    Ubah tarif per meter persegi, kalkulator harga di website otomatis menghitung dengan tarif baru.
                  </p>
                </div>

                <button
                  onClick={handleSaveAll}
                  className="bg-green-600 hover:bg-green-700 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 shadow-sm self-start sm:self-auto cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Simpan Perubahan Harga</span>
                </button>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {servicesList.map((svc) => (
                  <div
                    key={svc.id}
                    className="p-3.5 sm:p-4 bg-surface-container-low rounded-xl border border-surface-container-high space-y-2 flex flex-col justify-between"
                  >
                    <div>
                      {svc.badge && (
                        <span className="text-[8px] sm:text-[9px] font-extrabold uppercase px-1.5 py-0.5 bg-primary/10 text-primary rounded mb-1 inline-block">
                          {svc.badge}
                        </span>
                      )}
                      <h3 className="font-bold text-xs sm:text-sm text-gray-900 leading-snug">
                        {svc.name}
                      </h3>
                    </div>

                    <div className="space-y-1.5 pt-1">
                      <div>
                        <label className="text-[9px] sm:text-[10px] font-bold uppercase text-gray-500 block mb-0.5">
                          Min (Rp/m²)
                        </label>
                        <input
                          type="number"
                          step="1000"
                          value={svc.baseMin}
                          onChange={(e) =>
                            handleServicePriceChange(svc.id, "baseMin", parseInt(e.target.value))
                          }
                          className="w-full px-2.5 py-1.5 bg-white border border-gray-300 rounded-lg text-xs font-bold text-gray-900 focus:ring-1 focus:ring-primary focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-[9px] sm:text-[10px] font-bold uppercase text-gray-500 block mb-0.5">
                          Max (Rp/m²)
                        </label>
                        <input
                          type="number"
                          step="1000"
                          value={svc.baseMax}
                          onChange={(e) =>
                            handleServicePriceChange(svc.id, "baseMax", parseInt(e.target.value))
                          }
                          className="w-full px-2.5 py-1.5 bg-white border border-gray-300 rounded-lg text-xs font-bold text-gray-900 focus:ring-1 focus:ring-primary focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================= TAB 4: PORTFOLIO MANAGER ================= */}
          {activeTab === "portfolio" && (
            <div className="bg-white p-5 sm:p-7 rounded-2xl border border-gray-200 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-150 pb-4">
                <div>
                  <h2 className="font-display font-extrabold text-base sm:text-lg text-gray-900">
                    Galeri Portofolio Proyek ({projectsList.length} Foto)
                  </h2>
                  <p className="text-xs text-gray-500">
                    Upload foto proyek baru hasil kerja tukang untuk dipajang di website.
                  </p>
                </div>

                <button
                  onClick={() => setShowAddProjectModal(true)}
                  className="bg-primary hover:bg-brand-deep text-white font-bold text-xs px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 shadow-sm self-start sm:self-auto cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah Foto Proyek</span>
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                {projectsList.map((p) => (
                  <div
                    key={p.id}
                    className="bg-surface-container-low rounded-xl overflow-hidden border border-gray-200 flex flex-col justify-between shadow-xs"
                  >
                    <div className="relative w-full h-32 sm:h-40 bg-gray-200">
                      <Image
                        src={p.image}
                        alt={p.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 50vw, 25vw"
                      />
                      <span className="absolute top-2 left-2 bg-brand-deep/90 text-gold-accent font-bold text-[8px] sm:text-[9px] uppercase px-1.5 py-0.5 rounded">
                        {p.type}
                      </span>
                    </div>

                    <div className="p-2.5 sm:p-3 space-y-1 flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-bold text-xs text-gray-900 leading-snug truncate">
                          {p.title}
                        </h4>
                        <p className="text-[10px] text-gray-500 line-clamp-2 mt-0.5">
                          {p.desc}
                        </p>
                      </div>

                      <div className="flex gap-1.5 pt-2 border-t border-gray-150">
                        <button
                          onClick={() => {
                            setEditingProject({ ...p });
                            setShowEditProjectModal(true);
                          }}
                          className="flex-1 py-1 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded text-[10px] font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                        >
                          <Pencil className="w-3 h-3" />
                          <span>Edit</span>
                        </button>

                        <button
                          onClick={() => {
                            if (confirm("Hapus foto proyek ini?")) {
                              const updated = projectsList.filter((item) => item.id !== p.id);
                              setProjectsList(updated);
                              saveCmsData({ ...data, projects: updated });
                              triggerSaveNotification();
                            }
                          }}
                          className="px-2.5 py-1 bg-red-50 hover:bg-red-100 text-red-600 rounded text-[10px] font-bold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Hapus</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================= TAB 5: TESTIMONIALS ================= */}
          {activeTab === "testimonials" && (
            <div className="bg-white p-5 sm:p-7 rounded-2xl border border-gray-200 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-150 pb-4">
                <div>
                  <h2 className="font-display font-extrabold text-base sm:text-lg text-gray-900">
                    Ulasan &amp; Testimoni Pelanggan
                  </h2>
                  <p className="text-xs text-gray-500">
                    Kelola kepuasan pelanggan untuk membangun kepercayaan calon klien baru.
                  </p>
                </div>

                <button
                  onClick={() => setShowAddTestimonialModal(true)}
                  className="bg-primary hover:bg-brand-deep text-white font-bold text-xs px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 shadow-sm self-start sm:self-auto cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah Ulasan Baru</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {testimonialsList.map((t) => (
                  <div
                    key={t.id}
                    className="p-4 bg-surface-container-low rounded-xl border border-gray-200 space-y-2 flex flex-col justify-between"
                  >
                    <div className="space-y-1">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-xs text-gray-900">{t.name}</h4>
                        <span className="text-gold-accent text-xs">{"★".repeat(t.rating)}</span>
                      </div>
                      <p className="text-[10px] text-gray-500 font-medium">{t.role} • {t.city}</p>
                      <p className="text-xs text-gray-700 italic pt-1">"{t.comment}"</p>
                    </div>

                    <button
                      onClick={() => {
                        if (confirm("Hapus ulasan ini?")) {
                          const updated = testimonialsList.filter((item) => item.id !== t.id);
                          setTestimonialsList(updated);
                          saveCmsData({ ...data, testimonials: updated });
                          triggerSaveNotification();
                        }
                      }}
                      className="w-full mt-2 py-1 bg-red-50 hover:bg-red-100 text-red-600 rounded text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Hapus</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================= TAB 6: FAQS ================= */}
          {activeTab === "faqs" && (
            <div className="bg-white p-5 sm:p-7 rounded-2xl border border-gray-200 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-150 pb-4">
                <div>
                  <h2 className="font-display font-extrabold text-base sm:text-lg text-gray-900">
                    Kelola Tanya Jawab (FAQ)
                  </h2>
                  <p className="text-xs text-gray-500">
                    Pertanyaan yang sering ditanyakan seputar harga, garansi, dan jadwal pengerjaan.
                  </p>
                </div>

                <button
                  onClick={() => setShowAddFaqModal(true)}
                  className="bg-primary hover:bg-brand-deep text-white font-bold text-xs px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 shadow-sm self-start sm:self-auto cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah Pertanyaan Baru</span>
                </button>
              </div>

              <div className="space-y-3">
                {faqsList.map((f, i) => (
                  <div
                    key={f.id}
                    className="p-3.5 bg-surface-container-low rounded-xl border border-gray-200 flex items-start justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <h4 className="font-bold text-xs text-gray-900 flex items-center gap-2">
                        <span className="w-4 h-4 bg-primary text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                          {i + 1}
                        </span>
                        {f.question}
                      </h4>
                      <p className="text-xs text-gray-600 pl-6 leading-relaxed">{f.answer}</p>
                    </div>

                    <button
                      onClick={() => {
                        if (confirm("Hapus pertanyaan ini?")) {
                          const updated = faqsList.filter((item) => item.id !== f.id);
                          setFaqsList(updated);
                          saveCmsData({ ...data, faqs: updated });
                          triggerSaveNotification();
                        }
                      }}
                      className="p-1 text-red-500 hover:text-red-700 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================= TAB 7: SETTINGS & BANK ACCOUNTS ================= */}
          {activeTab === "settings" && (
            <div className="bg-white p-5 sm:p-7 rounded-2xl border border-gray-200 shadow-xs space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-150 pb-4">
                <div>
                  <h2 className="font-display font-extrabold text-base sm:text-lg text-gray-900">
                    Pengaturan Kontak Toko &amp; Rekening Pembayaran DP
                  </h2>
                  <p className="text-xs text-gray-500">
                    Informasi ini digunakan untuk menerima pemesanan survei dan instruksi transfer pembayaran resmi.
                  </p>
                </div>

                <button
                  onClick={handleSaveAll}
                  className="bg-green-600 hover:bg-green-700 text-white font-bold text-xs px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 shadow-sm self-start sm:self-auto cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Simpan Pengaturan</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label className="text-xs font-bold uppercase text-gray-600 block mb-1">
                    Nomor WhatsApp Resmi (Format: 628...)
                  </label>
                  <input
                    type="text"
                    value={contactSettings.whatsappNumber}
                    onChange={(e) => setContactSettings({ ...contactSettings, whatsappNumber: e.target.value })}
                    placeholder="6281234567890"
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-xs font-bold text-gray-900"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold uppercase text-gray-600 block mb-1">
                    Email Kantor / Resmi
                  </label>
                  <input
                    type="email"
                    value={contactSettings.email}
                    onChange={(e) => setContactSettings({ ...contactSettings, email: e.target.value })}
                    placeholder="hello@istanagypsum.com"
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium text-gray-900"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold uppercase text-gray-600 block mb-1">
                    Jam Operasional Workshop
                  </label>
                  <input
                    type="text"
                    value={contactSettings.hours}
                    onChange={(e) => setContactSettings({ ...contactSettings, hours: e.target.value })}
                    placeholder="Senin - Sabtu: 08:00 - 17:00 WIB"
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium text-gray-900"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold uppercase text-gray-600 block mb-1">
                    Alamat Workshop &amp; Kantor
                  </label>
                  <input
                    type="text"
                    value={contactSettings.address}
                    onChange={(e) => setContactSettings({ ...contactSettings, address: e.target.value })}
                    placeholder="Jl. Raya Madiun-Ponorogo No. 88..."
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium text-gray-900"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold uppercase text-gray-600 block mb-1">
                    Nama Bank Resmi Toko
                  </label>
                  <input
                    type="text"
                    value={contactSettings.bankName}
                    onChange={(e) => setContactSettings({ ...contactSettings, bankName: e.target.value })}
                    placeholder="BCA / Bank Central Asia"
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-xs font-medium text-gray-900"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold uppercase text-gray-600 block mb-1">
                    Nomor Rekening &amp; Atas Nama
                  </label>
                  <input
                    type="text"
                    value={contactSettings.bankAccount}
                    onChange={(e) => setContactSettings({ ...contactSettings, bankAccount: e.target.value })}
                    placeholder="177-092-8819 a/n Istana Gypsum"
                    className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-300 rounded-xl text-xs font-bold text-gray-900"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-gray-150 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    if (confirm("Reset seluruh data CMS kembali ke setelan awal demo?")) {
                      resetToDefault();
                    }
                  }}
                  className="text-xs font-bold text-gray-400 hover:text-red-600 flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset ke Data Demo Awal</span>
                </button>

                <button
                  onClick={handleSaveAll}
                  className="bg-green-600 hover:bg-green-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-all shadow-sm cursor-pointer"
                >
                  Simpan Semua Pengaturan
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* ================= MODALS ================= */}
      {/* Modal Tambah Proyek */}
      {showAddProjectModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 sm:p-6 space-y-3.5 shadow-2xl border border-gray-100 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-gray-150 pb-2.5">
              <h3 className="font-display font-extrabold text-sm sm:text-base text-gray-900">
                Upload &amp; Tambah Foto Proyek
              </h3>
              <button
                onClick={() => setShowAddProjectModal(false)}
                className="p-1 text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddProject} className="space-y-3">
              {/* File Upload Dropzone / Image Preview Area */}
              <div>
                <label className="text-[10px] font-bold uppercase text-gray-600 block mb-1">
                  Foto Proyek (Pilih dari HP / Laptop)
                </label>

                {newProject.image ? (
                  <div className="relative w-full h-40 bg-gray-100 rounded-xl overflow-hidden border-2 border-dashed border-primary/40 group">
                    <Image
                      src={newProject.image}
                      alt="Preview Foto"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <label className="px-3 py-1.5 bg-white text-gray-900 font-bold text-xs rounded-lg cursor-pointer shadow-md hover:bg-gray-100">
                        Ganti Foto
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onload = (event) => {
                                setNewProject({
                                  ...newProject,
                                  image: event.target?.result as string,
                                });
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                        />
                      </label>
                    </div>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-gray-300 hover:border-primary rounded-xl cursor-pointer bg-gray-50 hover:bg-primary/5 transition-colors p-4 text-center">
                    <ImageIcon className="w-8 h-8 text-gray-400 mb-2" />
                    <span className="text-xs font-bold text-gray-700">
                      Klik untuk Upload dari Galeri HP / PC
                    </span>
                    <span className="text-[10px] text-gray-400 mt-0.5">
                      Mendukung format JPG, PNG, WEBP
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = (event) => {
                            setNewProject({
                              ...newProject,
                              image: event.target?.result as string,
                            });
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </label>
                )}

                {/* Alternatif Input URL */}
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-[10px] text-gray-400 shrink-0">atau via URL:</span>
                  <input
                    type="url"
                    value={newProject.image}
                    onChange={(e) => setNewProject({ ...newProject, image: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full px-2.5 py-1 bg-gray-50 border border-gray-200 rounded-lg text-[10px] font-mono text-gray-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-gray-600 block mb-1">Judul Proyek</label>
                <input
                  type="text"
                  required
                  value={newProject.title}
                  onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                  placeholder="Contoh: Plafon Drop Ceiling Kafe Ponorogo"
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-medium focus:ring-1 focus:ring-primary focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-bold uppercase text-gray-600 block mb-1">Kategori</label>
                  <select
                    value={newProject.type}
                    onChange={(e) => setNewProject({ ...newProject, type: e.target.value as any })}
                    className="w-full px-2 py-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-medium focus:outline-none"
                  >
                    <option value="Rumah">Rumah Tinggal</option>
                    <option value="Kantor">Kantor</option>
                    <option value="Cafe">Kafe / Resto</option>
                    <option value="Masjid">Masjid / Musholla</option>
                    <option value="Hotel">Hotel / Aula</option>
                    <option value="Sekolah">Sekolah / Kampus</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-gray-600 block mb-1">Sub-Kategori</label>
                  <input
                    type="text"
                    value={newProject.category}
                    onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                    placeholder="Plafon PVC / Gypsum"
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-medium focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-gray-600 block mb-1">Deskripsi Singkat</label>
                <textarea
                  rows={2}
                  value={newProject.desc}
                  onChange={(e) => setNewProject({ ...newProject, desc: e.target.value })}
                  placeholder="Pengerjaan drop ceiling rapi dengan lampu LED..."
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-medium focus:outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-gray-150">
                <button
                  type="button"
                  onClick={() => setShowAddProjectModal(false)}
                  className="px-3 py-2 rounded-lg border border-gray-300 text-xs font-bold text-gray-700 hover:bg-gray-100 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary hover:bg-brand-deep text-white text-xs font-bold rounded-lg shadow-sm cursor-pointer"
                >
                  Simpan ke Galeri
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Edit Proyek */}
      {showEditProjectModal && editingProject && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 sm:p-6 space-y-3.5 shadow-2xl border border-gray-100 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-gray-150 pb-2.5">
              <h3 className="font-display font-extrabold text-sm sm:text-base text-gray-900">
                Edit Rincian Foto Proyek
              </h3>
              <button
                onClick={() => {
                  setShowEditProjectModal(false);
                  setEditingProject(null);
                }}
                className="p-1 text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleEditProject} className="space-y-3">
              {/* File Upload / Image Preview */}
              <div>
                <label className="text-[10px] font-bold uppercase text-gray-600 block mb-1">
                  Foto Proyek
                </label>
                <div className="relative w-full h-40 bg-gray-100 rounded-xl overflow-hidden border border-gray-300 group">
                  <Image
                    src={editingProject.image}
                    alt={editingProject.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <label className="px-3 py-1.5 bg-white text-gray-900 font-bold text-xs rounded-lg cursor-pointer shadow-md hover:bg-gray-100">
                      Ganti Foto
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onload = (event) => {
                              setEditingProject({
                                ...editingProject,
                                image: event.target?.result as string,
                              });
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>

                <div className="mt-2 flex items-center gap-2">
                  <span className="text-[10px] text-gray-400 shrink-0">atau via URL:</span>
                  <input
                    type="url"
                    value={editingProject.image}
                    onChange={(e) => setEditingProject({ ...editingProject, image: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full px-2.5 py-1 bg-gray-50 border border-gray-200 rounded-lg text-[10px] font-mono text-gray-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-gray-600 block mb-1">Judul Proyek</label>
                <input
                  type="text"
                  required
                  value={editingProject.title}
                  onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-medium focus:ring-1 focus:ring-primary focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-bold uppercase text-gray-600 block mb-1">Kategori</label>
                  <select
                    value={editingProject.type}
                    onChange={(e) => setEditingProject({ ...editingProject, type: e.target.value as any })}
                    className="w-full px-2 py-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-medium focus:outline-none"
                  >
                    <option value="Rumah">Rumah Tinggal</option>
                    <option value="Kantor">Kantor</option>
                    <option value="Cafe">Kafe / Resto</option>
                    <option value="Masjid">Masjid / Musholla</option>
                    <option value="Hotel">Hotel / Aula</option>
                    <option value="Sekolah">Sekolah / Kampus</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-gray-600 block mb-1">Sub-Kategori</label>
                  <input
                    type="text"
                    value={editingProject.category}
                    onChange={(e) => setEditingProject({ ...editingProject, category: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-medium focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-gray-600 block mb-1">Deskripsi Singkat</label>
                <textarea
                  rows={2}
                  value={editingProject.desc}
                  onChange={(e) => setEditingProject({ ...editingProject, desc: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-lg text-xs font-medium focus:outline-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2 border-t border-gray-150">
                <button
                  type="button"
                  onClick={() => {
                    setShowEditProjectModal(false);
                    setEditingProject(null);
                  }}
                  className="px-3 py-2 rounded-lg border border-gray-300 text-xs font-bold text-gray-700 hover:bg-gray-100 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary hover:bg-brand-deep text-white text-xs font-bold rounded-lg shadow-sm cursor-pointer"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {showAddTestimonialModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 shadow-2xl border border-gray-100">
            <div className="flex justify-between items-center border-b border-gray-150 pb-2">
              <h3 className="font-bold text-sm text-gray-900">Tambah Ulasan Klien</h3>
              <button onClick={() => setShowAddTestimonialModal(false)} className="p-1 text-gray-400">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddTestimonial} className="space-y-2.5">
              <div>
                <label className="text-[10px] font-bold uppercase text-gray-600 block mb-1">Nama Klien</label>
                <input
                  type="text"
                  required
                  value={newTestimonial.name}
                  onChange={(e) => setNewTestimonial({ ...newTestimonial, name: e.target.value })}
                  placeholder="Contoh: Bpk. H. Sukarno"
                  className="w-full px-3 py-1.5 bg-gray-50 border border-gray-300 rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-bold uppercase text-gray-600 block mb-1">Profesi / Peran</label>
                  <input
                    type="text"
                    value={newTestimonial.role}
                    onChange={(e) => setNewTestimonial({ ...newTestimonial, role: e.target.value })}
                    placeholder="Pemilik Ruko / Rumah"
                    className="w-full px-3 py-1.5 bg-gray-50 border border-gray-300 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase text-gray-600 block mb-1">Kota Asal</label>
                  <input
                    type="text"
                    value={newTestimonial.city}
                    onChange={(e) => setNewTestimonial({ ...newTestimonial, city: e.target.value })}
                    placeholder="Madiun / Ponorogo"
                    className="w-full px-3 py-1.5 bg-gray-50 border border-gray-300 rounded-lg text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-gray-600 block mb-1">Komentar / Ulasan</label>
                <textarea
                  rows={3}
                  required
                  value={newTestimonial.comment}
                  onChange={(e) => setNewTestimonial({ ...newTestimonial, comment: e.target.value })}
                  placeholder="Hasil pengerjaan sangat rapi dan tepat waktu..."
                  className="w-full px-3 py-1.5 bg-gray-50 border border-gray-300 rounded-lg text-xs"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddTestimonialModal(false)}
                  className="px-3 py-1.5 rounded-lg border text-xs font-bold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-primary text-white text-xs font-bold rounded-lg"
                >
                  Simpan Ulasan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Tambah FAQ */}
      {showAddFaqModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 space-y-3 shadow-2xl border border-gray-100">
            <div className="flex justify-between items-center border-b border-gray-150 pb-2">
              <h3 className="font-bold text-sm text-gray-900">Tambah Pertanyaan FAQ</h3>
              <button onClick={() => setShowAddFaqModal(false)} className="p-1 text-gray-400">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddFaq} className="space-y-2.5">
              <div>
                <label className="text-[10px] font-bold uppercase text-gray-600 block mb-1">Pertanyaan</label>
                <input
                  type="text"
                  required
                  value={newFaq.question}
                  onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
                  placeholder="Contoh: Apakah bisa bayar secara bertahap?"
                  className="w-full px-3 py-1.5 bg-gray-50 border border-gray-300 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold uppercase text-gray-600 block mb-1">Jawaban</label>
                <textarea
                  rows={3}
                  required
                  value={newFaq.answer}
                  onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
                  placeholder="Bisa, pembayaran dapat dibagi menjadi DP saat mulai pengerjaan..."
                  className="w-full px-3 py-1.5 bg-gray-50 border border-gray-300 rounded-lg text-xs"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddFaqModal(false)}
                  className="px-3 py-1.5 rounded-lg border text-xs font-bold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-primary text-white text-xs font-bold rounded-lg"
                >
                  Simpan FAQ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= MOBILE & TABLET BOTTOM APP BAR ================= */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-gray-950/95 backdrop-blur-md border-t border-gray-800 shadow-2xl py-1.5 px-2 flex items-center justify-around">
        <button
          onClick={() => setActiveTab("overview")}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
            activeTab === "overview" ? "text-gold-accent font-extrabold" : "text-gray-400 hover:text-white"
          }`}
        >
          <LayoutDashboard className="w-4 h-4 mb-0.5" />
          <span className="text-[9px]">Ringkasan</span>
        </button>

        <button
          onClick={() => setActiveTab("leads")}
          className={`relative flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
            activeTab === "leads" ? "text-gold-accent font-extrabold" : "text-gray-400 hover:text-white"
          }`}
        >
          <Users className="w-4 h-4 mb-0.5" />
          <span className="text-[9px]">Survei</span>
          {leadsList.length > 0 && (
            <span className="absolute top-0.5 right-2 w-2 h-2 rounded-full bg-primary" />
          )}
        </button>

        <button
          onClick={() => setActiveTab("prices")}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
            activeTab === "prices" ? "text-gold-accent font-extrabold" : "text-gray-400 hover:text-white"
          }`}
        >
          <DollarSign className="w-4 h-4 mb-0.5" />
          <span className="text-[9px]">Tarif</span>
        </button>

        <button
          onClick={() => setActiveTab("portfolio")}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all cursor-pointer ${
            activeTab === "portfolio" ? "text-gold-accent font-extrabold" : "text-gray-400 hover:text-white"
          }`}
        >
          <ImageIcon className="w-4 h-4 mb-0.5" />
          <span className="text-[9px]">Porto</span>
        </button>

        <button
          onClick={() => setSidebarOpen(true)}
          className="flex flex-col items-center justify-center py-1 px-2.5 rounded-xl text-gray-400 hover:text-white transition-all cursor-pointer"
        >
          <Menu className="w-4 h-4 mb-0.5" />
          <span className="text-[9px]">Menu</span>
        </button>
      </div>
    </div>
  );
}
