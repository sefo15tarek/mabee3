"use client";

export const runtime = 'edge';

import { motion } from "framer-motion";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { UserPlus, ArrowRight } from "lucide-react";

export default function CustomerRegister() {
  const params = useParams();
  const storeId = params.id as string;
  const router = useRouter();
  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate register for customer
    const customers = JSON.parse(localStorage.getItem(`mabee3_customers_${storeId}`) || "[]");
    
    if (customers.find((c: any) => c.email === email)) {
      alert("البريد الإلكتروني مسجل مسبقاً");
      return;
    }

    const newCustomer = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      password,
      createdAt: new Date().toISOString()
    };
    
    customers.push(newCustomer);
    localStorage.setItem(`mabee3_customers_${storeId}`, JSON.stringify(customers));
    
    // Auto login
    localStorage.setItem(`mabee3_current_customer_${storeId}`, JSON.stringify(newCustomer));
    router.push(`/s/${storeId}`);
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
            <UserPlus className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-black mb-2">إنشاء حساب</h1>
          <p className="text-black/60">أنشئ حساباً جديداً للتبضع من المتجر</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <label className="block text-sm font-bold mb-2">الاسم الكامل</label>
            <input 
              type="text" 
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none" 
              placeholder="الاسم الكامل" 
            />
          </div>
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
            إنشاء حساب
          </button>
        </form>

        <div className="mt-6 text-center text-black/60">
          لديك حساب بالفعل؟ {" "}
          <Link href={`/s/${storeId}/login`} className="text-black font-bold hover:underline">
            تسجيل الدخول
          </Link>
        </div>
      </motion.div>
    </div>
  );
}