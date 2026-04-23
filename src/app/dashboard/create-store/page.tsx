"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Store, Languages, FileText } from "lucide-react";
import Link from "next/link";

export default function CreateStorePage() {
  const router = useRouter();
  const [storeName, setStoreName] = useState("");
  const [description, setDescription] = useState("");
  const [language, setLanguage] = useState("ar");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const storeId = Math.random().toString(36).substr(2, 9);
    
    const newStore = {
      id: storeId,
      name: storeName,
      description,
      language,
      products: [],
      createdAt: new Date().toISOString()
    };

    const existingStores = JSON.parse(localStorage.getItem("mabee3_stores") || "[]");
    localStorage.setItem("mabee3_stores", JSON.stringify([...existingStores, newStore]));

    router.push(`/store/${storeId}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-3xl mx-auto space-y-8"
    >
      <div className="flex items-center gap-4">
        <Link
          href="/dashboard"
          className="w-10 h-10 bg-white border border-black/10 rounded-full flex items-center justify-center hover:bg-black/5 transition-colors"
        >
          <ArrowRight className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-black mb-1">إنشاء متجر جديد</h1>
          <p className="text-black/60">أدخل بيانات متجرك للبدء في عالم التجارة الإلكترونية</p>
        </div>
      </div>

      <div className="bg-white border border-black/10 rounded-3xl p-8 sm:p-12 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-6">
            <div>
              <label className="flex items-center gap-2 text-sm font-bold mb-3">
                <Store className="w-4 h-4 text-black/60" />
                اسم المتجر الإلكتروني
              </label>
              <input
                type="text"
                required
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none transition-colors"
                placeholder="مثال: متجر الهواتف الذكية"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-bold mb-3">
                <FileText className="w-4 h-4 text-black/60" />
                وصف المتجر
              </label>
              <textarea
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none transition-colors resize-none"
                placeholder="أدخل وصفاً قصيراً لما يبيعه متجرك..."
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-bold mb-3">
                <Languages className="w-4 h-4 text-black/60" />
                لغة المتجر
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none transition-colors appearance-none"
              >
                <option value="ar">العربية</option>
                <option value="en">الإنجليزية</option>
              </select>
            </div>
          </div>

          <div className="pt-4 border-t border-black/10">
            <button
              type="submit"
              className="w-full py-4 bg-black text-white rounded-xl font-bold text-lg hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
            >
              <Store className="w-5 h-5" />
              إنشاء المتجر
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}