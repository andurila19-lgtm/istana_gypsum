"use client";

import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { motion } from "framer-motion";

interface PageHeaderProps {
  badge: string;
  title: string;
  description: string;
  breadcrumb: string;
}

export default function PageHeader({
  badge,
  title,
  description,
  breadcrumb,
}: PageHeaderProps) {
  return (
    <div className="relative pt-30 pb-10 sm:pt-36 sm:pb-16 bg-gray-950 text-white overflow-hidden">
      {/* Background Accent Gradients */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold-accent/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-deep/30 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 relative z-10">
        {/* Breadcrumb Navigation */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-2 text-xs font-semibold text-white/60 mb-4 sm:mb-6"
        >
          <Link href="/" className="flex items-center gap-1 hover:text-white transition-colors">
            <Home className="w-3.5 h-3.5" />
            <span>Beranda</span>
          </Link>
          <ChevronRight className="w-3 h-3 text-white/40" />
          <span className="text-gold-accent font-bold">{breadcrumb}</span>
        </motion.div>

        {/* Badge & Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-3xl space-y-3 sm:space-y-4"
        >
          <span className="inline-flex items-center px-3.5 py-1 bg-primary/25 border border-primary/40 text-white text-[11px] sm:text-xs font-bold rounded-full uppercase tracking-widest">
            {badge}
          </span>
          <h1 className="font-display text-2xl sm:text-4xl md:text-5xl font-black text-white leading-tight tracking-tight">
            {title}
          </h1>
          <p className="font-sans text-xs sm:text-base md:text-lg text-white/80 leading-relaxed max-w-2xl">
            {description}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
