"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { PlusCircle, Store, Settings, ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";

export default function DashboardHome() {
  const [stores, setStores] = useState<any[]>([]);

  useEffect(() => {
    const savedStores = JSON.parse(localStorage.getItem("mabee3_stores") || "[]");
    setStores(savedStores);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black mb-2">متاجري</h1>
          <p className="text-black/60">إدارة جميع متاجرك الإلكترونية من مكان واحد</p>
        </div>
        <Link
          href="/dashboard/create-store"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-black text-white rounded-full font-bold hover:scale-105 transition-transform"
        >
          <PlusCircle className="w-5 h-5" />
          أنشئ متجرك الإلكتروني
        </Link>
      </div>

      {stores.length === 0 ? (
        <div className="bg-white border border-black/10 rounded-3xl p-12 flex flex-col items-center justify-center text-center min-h-[400px] shadow-sm">
          <div className="w-24 h-24 bg-black/5 rounded-full flex items-center justify-center mb-6">
            <Store className="w-12 h-12 text-black/40" />
          </div>
          <h2 className="text-2xl font-bold mb-4">ليس لديك متاجر حتى الآن</h2>
          <p className="text-black/60 max-w-md mx-auto mb-8">
            ابدأ رحلتك في عالم التجارة الإلكترونية الآن وأنشئ متجرك الأول بكل سهولة وسرعة مع مبيع.
          </p>
          <Link
            href="/dashboard/create-store"
            className="inline-flex items-center gap-2 px-8 py-4 bg-black text-white rounded-full font-bold hover:scale-105 transition-transform text-lg"
          >
            <PlusCircle className="w-5 h-5" />
            أنشئ متجرك الإلكتروني الآن
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stores.map((store, index) => (
            <motion.div
              key={store.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white border border-black/10 rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-black/5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150" />
              
              <div className="relative z-10">
                <div className="w-12 h-12 bg-black text-white rounded-2xl flex items-center justify-center mb-4">
                  <Store className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">{store.name}</h3>
                <p className="text-black/60 text-sm mb-6 line-clamp-2">{store.description}</p>
                
                <div className="flex items-center gap-3">
                  <Link
                    href={`/store/${store.id}`}
                    className="flex-1 bg-black/5 hover:bg-black/10 text-black py-2 rounded-xl text-center font-bold text-sm transition-colors flex items-center justify-center gap-2"
                  >
                    <Settings className="w-4 h-4" />
                    لوحة التحكم
                  </Link>
                  <Link
                    href={`/s/${store.id}`}
                    target="_blank"
                    className="w-10 h-10 bg-black/5 hover:bg-black/10 text-black rounded-xl flex items-center justify-center transition-colors"
                    title="زيارة المتجر"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}