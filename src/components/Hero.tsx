"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

import Link from "next/link";

const texts = [
  "أنشئ متجرك الإلكتروني مجاناً",
  "عندك بزنس؟ مبيع هو اختيارك الذكي",
  "انطلق بتجارتك نحو أفق جديد",
  "كل ما تحتاجه للنجاح في مكان واحد",
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-white text-black px-4">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-5">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
          className="w-[80vw] h-[80vw] border-[1px] border-black rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
          className="absolute w-[60vw] h-[60vw] border-[1px] border-black rounded-full"
        />
      </div>

      <div className="z-10 text-center flex flex-col items-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-6 inline-block rounded-full border border-black/10 px-4 py-1.5 text-sm font-medium bg-black/5"
        >
          مرحباً بك في مستقبل التجارة الإلكترونية
        </motion.div>

        <div className="h-[120px] sm:h-[150px] md:h-[180px] flex items-center justify-center w-full">
          <AnimatePresence mode="wait">
            <motion.h1
              key={index}
              initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -30, filter: "blur(8px)" }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight leading-tight"
            >
              {texts[index]}
            </motion.h1>
          </AnimatePresence>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-6 text-lg sm:text-xl text-black/60 max-w-2xl"
        >
          منصة مبيع توفر لك كل الأدوات التي تحتاجها لإطلاق متجرك، إدارته، وتنميته بكل سهولة واحترافية.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-10"
        >
          <Link href="/auth/login" className="group inline-flex relative px-8 py-4 bg-black text-white rounded-full font-bold text-lg overflow-hidden transition-transform hover:scale-105 active:scale-95">
            <span className="relative z-10 flex items-center gap-2">
              ابدأ الآن مجاناً
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform group-hover:-translate-x-1"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </span>
            <div className="absolute inset-0 h-full w-full bg-white/20 scale-x-0 origin-right transition-transform group-hover:scale-x-100" />
          </Link>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 flex flex-col items-center gap-2 text-black/40"
      >
        <span className="text-sm font-medium tracking-widest uppercase">اكتشف المزيد</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-12 bg-black/40 origin-top"
        />
      </motion.div>
    </section>
  );
}