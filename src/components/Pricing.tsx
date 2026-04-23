"use client";

import { motion } from "framer-motion";

export default function Pricing() {
  return (
    <section className="py-32 bg-white text-black px-4 relative overflow-hidden">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "backOut" }}
          className="inline-block mb-6 px-6 py-2 rounded-full border-2 border-black/10 bg-black/5"
        >
          <span className="font-bold tracking-wide">الخطط والأسعار</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-6xl font-black mb-10"
        >
          اختر الخطة المناسبة لنجاحك
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative max-w-3xl mx-auto"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/5 via-black/10 to-black/5 rounded-3xl blur-xl" />
          <div className="relative bg-white border border-black/10 shadow-2xl rounded-3xl p-12 overflow-hidden">
            {/* Animated Background Stripes */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 1px, transparent 0, transparent 50%)', backgroundSize: '20px 20px' }}></div>
            
            <div className="relative z-10 flex flex-col items-center justify-center py-20">
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="text-6xl mb-6"
              >
                🛠️
              </motion.div>
              <h3 className="text-3xl font-bold mb-4">جاري العمل عليها</h3>
              <p className="text-black/60 text-lg max-w-md mx-auto">
                نحن نعمل بجد لإعداد خطط تناسب جميع الاحتياجات. ستكون متاحة قريباً جداً بمجرد الانتهاء من تطوير المنصة!
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}