"use client";

export const runtime = 'edge';

import { motion } from "framer-motion";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { User, Lock, ArrowRight } from "lucide-react";

export default function CustomerLogin() {
  const params = useParams();
  const storeId = params.id as string;
  const router = useRouter();
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login for customer
    const customers = JSON.parse(localStorage.getItem(`mabee3_customers_${storeId}`) || "[]");
    const customer = customers.find((c: any) => c.email === email && c.password === password);
    
    if (customer) {
      localStorage.setItem(`mabee3_current_customer_${storeId}`, JSON.stringify(customer));
      router.push(`/s/${storeId}`);
    } else {
      alert("البريد الإلكتروني أو كلمة المرور غير صحيحة");
    }
  };

  return (
    <div className="min-h-screen bg-black/5 flex items-center justify-center p-4" dir="rtl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl relative"
      >
        <Link href={`/s/${storeId}`} className="absolute top-6 right-6 p-2 bg-black/5 hover:bg-black/10 rounded-full transition-colors">
          <ArrowRight className="w-5 h-5" />
        </Link>
        
        <div className="text-center mb-8 mt-4">
          <div className="w-16 h-16 bg-black text-white rounded-2xl flex items-center justify-center mx-auto mb-4">
            <User className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-black mb-2">تسجيل الدخول</h1>
          <p className="text-black/60">قم بتسجيل الدخول لحسابك في المتجر</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-bold mb-2">البريد الإلكتروني</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none" 
              placeholder="your@email.com" 
              dir="ltr"
            />
          </div>
          <div>
            <label className="block text-sm font-bold mb-2">كلمة المرور</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none" 
              placeholder="••••••••" 
              dir="ltr"
            />
          </div>

          <button type="submit" className="w-full py-4 bg-black text-white rounded-xl font-bold text-lg hover:scale-[1.02] transition-transform mt-4">
            تسجيل الدخول
          </button>
        </form>

        <div className="mt-6 text-center text-black/60">
          ليس لديك حساب؟ {" "}
          <Link href={`/s/${storeId}/register`} className="text-black font-bold hover:underline">
            إنشاء حساب جديد
          </Link>
        </div>
      </motion.div>
    </div>
  );
}