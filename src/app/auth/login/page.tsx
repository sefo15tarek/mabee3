"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    localStorage.setItem("user", JSON.stringify({ name: "مستخدم تجريبي", username }));
    router.push("/dashboard");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white border border-black/10 shadow-2xl rounded-3xl p-8"
    >
      <div className="text-center mb-8">
        <h1 className="text-3xl font-black mb-2">تسجيل الدخول</h1>
        <p className="text-black/60">مرحباً بك مجدداً في منصة مبيع</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-bold mb-2">اسم المستخدم</label>
          <input
            type="text"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none transition-colors"
            placeholder="أدخل اسم المستخدم"
          />
        </div>
        
        <div>
          <label className="block text-sm font-bold mb-2">كلمة السر</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none transition-colors"
            placeholder="أدخل كلمة السر"
          />
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-black text-white rounded-xl font-bold hover:scale-[1.02] transition-transform"
        >
          دخول
        </button>
      </form>

      <div className="mt-8 text-center text-sm">
        <span className="text-black/60">ليس لديك حساب؟ </span>
        <Link href="/auth/register" className="font-bold hover:underline">
          إنشاء حساب
        </Link>
      </div>
    </motion.div>
  );
}