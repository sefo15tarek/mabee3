"use client";

export const runtime = 'edge';

import { motion } from "framer-motion";
import { Users, Search, Download, Filter, Mail, Phone, ShoppingBag, Calendar } from "lucide-react";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";

export default function CustomersPage() {
  const params = useParams();
  const storeId = params.id as string;
  const [customers, setCustomers] = useState<any[]>([]);

  useEffect(() => {
    const storeCustomers = JSON.parse(localStorage.getItem(`mabee3_customers_${storeId}`) || "[]");
    setCustomers(storeCustomers);
  }, [storeId]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black mb-2">العملاء</h1>
          <p className="text-black/60">إدارة حسابات العملاء الذين قاموا بالتسجيل أو الشراء من متجرك</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-black/5 hover:bg-black/10 text-black rounded-xl font-bold transition-colors">
          <Download className="w-5 h-5" />
          تصدير قائمة العملاء
        </button>
      </div>

      <div className="bg-white border border-black/10 rounded-3xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-black/10 flex flex-col sm:flex-row items-center justify-between gap-4 bg-black/5">
          <div className="relative flex-1 max-w-md w-full">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-black/40" />
            <input type="text" placeholder="ابحث عن عميل بالاسم أو الإيميل أو الجوال..." className="w-full pr-12 pl-4 py-3 rounded-xl border border-black/10 bg-white focus:border-black outline-none shadow-sm" />
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <button className="flex items-center gap-2 px-4 py-3 bg-white border border-black/10 rounded-xl font-bold hover:bg-black/5 transition-colors w-full justify-center">
              <Filter className="w-5 h-5" />
              تصفية
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead>
              <tr className="bg-black/5 text-black/60 text-sm border-b border-black/10">
                <th className="p-4 font-bold">العميل</th>
                <th className="p-4 font-bold">معلومات التواصل</th>
                <th className="p-4 font-bold">عدد الطلبات</th>
                <th className="p-4 font-bold">إجمالي المدفوعات</th>
                <th className="p-4 font-bold">تاريخ آخر طلب</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr key={customer.id} className="border-b border-black/5 hover:bg-black/5 transition-colors cursor-pointer group">
                  <td className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center font-bold text-lg">
                        {customer.name?.charAt(0) || 'ع'}
                      </div>
                      <div className="font-bold text-lg group-hover:underline">{customer.name}</div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="flex flex-col gap-1 text-sm">
                      <div className="flex items-center gap-2 text-black/70">
                        <Mail className="w-4 h-4 text-black/40" />
                        {customer.email}
                      </div>
                      <div className="flex items-center gap-2 text-black/70">
                        <Calendar className="w-4 h-4 text-black/40" />
                        <span dir="ltr">{new Date(customer.createdAt).toLocaleDateString('ar-SA')}</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-black/5 rounded-lg text-sm font-bold">
                      <ShoppingBag className="w-4 h-4 text-black/50" />
                      {customer.orders || 0} طلب
                    </div>
                  </td>
                  <td className="p-4 font-bold text-lg">{customer.totalSpent || "0 ر.س"}</td>
                  <td className="p-4 text-black/60 text-sm">{customer.lastOrder || "لم يطلب"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-6 border-t border-black/10 flex items-center justify-between text-sm text-black/60 bg-black/5">
          <div>إجمالي العملاء: <span className="font-bold text-black">{customers.length}</span></div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 border border-black/10 rounded-lg hover:bg-black/10 disabled:opacity-50">السابق</button>
            <span className="font-bold text-black">1</span>
            <button className="px-3 py-1 border border-black/10 rounded-lg hover:bg-black/10 disabled:opacity-50">التالي</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}