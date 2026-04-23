"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/5"
    >
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="text-2xl font-black tracking-tighter">
          مبيع <span className="text-black/40">| Mabee3</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8 font-medium">
          <Link href="#features" className="hover:text-black/60 transition-colors">المميزات</Link>
          <Link href="#pricing" className="hover:text-black/60 transition-colors">الأسعار</Link>
          <Link href="#contact" className="hover:text-black/60 transition-colors">تواصل معنا</Link>
        </div>

        <Link href="/auth/login" className="px-6 py-2 bg-black text-white rounded-full font-bold hover:scale-105 transition-transform">
          دخول
        </Link>
      </div>
    </motion.nav>
  );
}