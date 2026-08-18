"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot, User, ExternalLink, ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  timestamp: string;
  suggestedAction?: {
    label: string;
    waText: string;
  };
}

export default function AIChatAssistant() {
  const t = useTranslations("AIAssistant");
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: t("welcome"),
      timestamp: "Baru saja",
    },
  ]);

  const quickPrompts = [
    { label: t("q1"), query: "Apa perbedaan gypsum dan PVC?" },
    { label: t("q2"), query: "Berapa kisaran harga per m2?" },
    { label: t("q3"), query: "Bagaimana cara booking survei gratis?" },
    { label: t("q4"), query: "Apakah ada garansi pengerjaan?" },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  // Contextual AI Knowledge-base Matcher
  const generateBotResponse = (userQuery: string): { text: string; action?: { label: string; waText: string } } => {
    const q = userQuery.toLowerCase();

    if (q.includes("beda") || q.includes("vs") || (q.includes("gypsum") && q.includes("pvc"))) {
      return {
        text:
          "📌 **Perbandingan Gypsum vs PVC:**\n\n" +
          "• **Plafon Gypsum:** Tampilan rata mulus tanpa sambungan (seamless), sangat mewah untuk ruang tamu & kamar. Lebih tahan panas dan fleksibel dibentuk drop ceiling. Rentan air jika atap bocor.\n\n" +
          "• **Plafon PVC:** 100% Anti-air, anti-rayap, tidak perlu dicat, dan mudah dibersihkan. Sangat cocok untuk teras, kamar mandi, dapur, atau rumah daerah lembab dengan beragam motif kayu & glossy modern.",
        action: {
          label: "Konsultasikan Desain via WhatsApp",
          waText: "Halo Istana Gypsum, saya ingin konsultasi memilih antara plafon Gypsum atau PVC untuk ruangan saya.",
        },
      };
    }

    if (q.includes("harga") || q.includes("biaya") || q.includes("tarif") || q.includes("m2") || q.includes("meter")) {
      return {
        text:
          "💰 **Estimasi Biaya Standar di Istana Gypsum (Material + Rangka + Pasang):**\n\n" +
          "1. **Plafon Gypsum:** Rp 85.000 - Rp 130.000 / m² (tergantung merk Aplus vs Jayaboard & model flat/drop ceiling).\n" +
          "2. **Plafon PVC:** Rp 145.000 - Rp 215.000 / m² (motif putih minimalis s.d. kayu luxury).\n" +
          "3. **Partisi Gypsum 2 Sisi:** Rp 165.000 - Rp 195.000 / m².\n\n" +
          "💡 Anda juga bisa mencoba simulasi ukuran ruangan di menu **Kalkulator Biaya** website kami!",
        action: {
          label: "Minta Rincian RAB Resmi",
          waText: "Halo Istana Gypsum, saya ingin meminta rincian penawaran harga & estimasi RAB untuk proyek saya.",
        },
      };
    }

    if (q.includes("survei") || q.includes("jadwal") || q.includes("booking") || q.includes("lokasi") || q.includes("wilayah") || q.includes("area")) {
      return {
        text:
          "📍 **Layanan Survei Gratis Istana Gypsum:**\n\n" +
          "Kami melayani **GRATIS SURVEI LOKASI & ESTIMASI BIAYA** tanpa ikatan untuk wilayah:\n" +
          "• Madiun (Kota & Kab)\n• Ponorogo\n• Magetan\n• Ngawi\n• Nganjuk\n• Kediri\n\n" +
          "Tim teknisi kami akan datang mengukur ruangan, membawa sampel material gypsum/PVC, dan menyusun RAB di tempat.",
        action: {
          label: "Jadwalkan Survei Lokasi Sekarang",
          waText: "Halo Istana Gypsum, saya ingin menjadwalkan survei lokasi gratis ke alamat saya.",
        },
      };
    }

    if (q.includes("garansi") || q.includes("kualitas") || q.includes("rusak") || q.includes("retak")) {
      return {
        text:
          "🛡️ **Jaminan Kualitas & Garansi Resmi:**\n\n" +
          "Setiap proyek instalasi di Istana Gypsum dilindungi **Garansi Pemeliharaan Fisik selama 180 Hari (6 Bulan)** untuk proteksi sambungan retak, lendut, atau kendala instalasi.\n\n" +
          "Kami hanya menggunakan rangka hollow galvalum berstandar SNI dan papan gypsum/PVC asli dari pabrikan bersertifikasi (Jayaboard, Elephant, dsb).",
        action: {
          label: "Tanya Ketentuan Garansi via WhatsApp",
          waText: "Halo Istana Gypsum, saya ingin tahu lebih lengkap tentang garansi pengerjaan proyek interior.",
        },
      };
    }

    // Default Fallback
    return {
      text:
        "Terima kasih atas pertanyaannya! Tim spesialis plafon & interior Istana Gypsum siap membantu menjawab kebutuhan spesifik proyek Anda (rumah tinggal, kantor, ruko, cafe, atau tempat ibadah).\n\n" +
        "Untuk konsultasi langsung dengan estimasi biaya akurat dan penawaran terbaik, silakan hubungi tim kami via WhatsApp.",
      action: {
        label: "Hubungi Customer Service di WhatsApp",
        waText: `Halo Istana Gypsum, saya ingin konsultasi mengenai: "${userQuery}"`,
      },
    };
  };

  const handleSendMessage = (textToSend?: string) => {
    const query = (textToSend || inputText).trim();
    if (!query) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: "user",
      text: query,
      timestamp: "Baru saja",
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    setIsTyping(true);

    // Simulate realistic AI reasoning delay
    setTimeout(() => {
      const response = generateBotResponse(query);
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: "bot",
        text: response.text,
        timestamp: "Baru saja",
        suggestedAction: response.action,
      };
      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 750);
  };

  return (
    <>
      {/* Floating Trigger Button (Bottom Left on Mobile/Desktop for zero collision with WhatsApp) */}
      <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40">
        <motion.button
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          className="relative flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-brand-deep text-white w-12 h-12 sm:w-auto sm:px-4 sm:py-3.5 rounded-full shadow-2xl hover:shadow-primary/30 border border-white/20 group cursor-pointer"
          aria-label={t("triggerTitle")}
        >
          <div className="relative flex items-center justify-center">
            <Bot className="w-5 h-5 sm:w-6 sm:h-6 text-gold-accent" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-green-400 rounded-full ring-2 ring-brand-deep animate-pulse" />
          </div>
          <span className="font-display font-bold text-xs pr-1 hidden sm:inline-block">
            {t("triggerTitle")}
          </span>
        </motion.button>
      </div>

      {/* Chat Window Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.92 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed bottom-3 left-3 right-3 sm:right-auto sm:left-6 sm:bottom-6 z-50 w-auto sm:w-[410px] h-[540px] max-h-[85vh] bg-white rounded-3xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-brand-deep to-primary text-white p-4.5 sm:p-5 flex items-center justify-between shadow-md">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20 text-gold-accent shadow-inner">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-sm sm:text-base leading-tight">
                    {t("headerTitle")}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-ping" />
                    <span className="text-[11px] text-white/80 font-medium">{t("status")}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                aria-label="Tutup Chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-surface-container-low/50">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.sender === "bot" && (
                    <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-1">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div className={`max-w-[82%] space-y-2`}>
                    <div
                      className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-line shadow-xs ${
                        msg.sender === "user"
                          ? "bg-primary text-white rounded-tr-xs"
                          : "bg-white text-gray-800 border border-gray-150 rounded-tl-xs"
                      }`}
                    >
                      {msg.text}
                    </div>

                    {msg.suggestedAction && (
                      <a
                        href={`https://wa.me/6281234567890?text=${encodeURIComponent(msg.suggestedAction.waText)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold text-xs px-3.5 py-2 rounded-xl transition-all shadow-sm group"
                      >
                        <MessageSquare className="w-3.5 h-3.5 fill-white" />
                        <span>{msg.suggestedAction.label}</span>
                        <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </a>
                    )}
                  </div>

                  {msg.sender === "user" && (
                    <div className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center shrink-0 mt-1">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-2.5 items-center text-gray-400 text-xs py-1">
                  <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4 animate-bounce" />
                  </div>
                  <div className="bg-white border border-gray-150 px-3.5 py-2 rounded-2xl flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-pulse" />
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-pulse delay-75" />
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-pulse delay-150" />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompts */}
            <div className="px-3.5 py-2 bg-white border-t border-gray-100 flex gap-2 overflow-x-auto no-scrollbar">
              {quickPrompts.map((qp, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(qp.query)}
                  className="whitespace-nowrap bg-surface-container-low hover:bg-primary/10 text-gray-700 hover:text-primary text-[11px] font-semibold px-3 py-1.5 rounded-full border border-gray-200 transition-colors shrink-0 cursor-pointer"
                >
                  {qp.label}
                </button>
              ))}
            </div>

            {/* Input Footer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="p-3 bg-white border-t border-gray-200 flex items-center gap-2"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={t("inputPlaceholder")}
                className="flex-1 bg-surface-container-low border border-transparent rounded-xl px-4 py-2.5 text-xs sm:text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-all"
              />
              <button
                type="submit"
                disabled={!inputText.trim()}
                className="w-10 h-10 rounded-xl bg-primary hover:bg-brand-deep disabled:opacity-40 text-white flex items-center justify-center transition-all shrink-0 cursor-pointer shadow-md"
                aria-label="Kirim Pesan"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
