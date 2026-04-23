"use client";

export const runtime = 'edge';

import { motion } from "framer-motion";
import { DollarSign, ShoppingBag, Users, Eye, ArrowUpRight, Plus, ExternalLink, ShoppingCart, Package } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function StoreOverview() {
  const params = useParams();
  const storeId = params.id as string;
  const [storeData, setStoreData] = useState<any>(null);
  const [dashboardStats, setDashboardStats] = useState<any>({
    sales: 0,
    orders: 0,
    customers: 0,
    visits: 0,
    recentOrders: []
  });

  useEffect(() => {
    const stores = JSON.parse(localStorage.getItem("mabee3_stores") || "[]");
    const currentStore = stores.find((s: any) => s.id === storeId);
    
    if (currentStore) {
      setStoreData(currentStore);
      
      // Load real stats
      const orders = JSON.parse(localStorage.getItem(`mabee3_orders_${storeId}`) || "[]");
      const customers = JSON.parse(localStorage.getItem(`mabee3_customers_${storeId}`) || "[]");
      
      const totalSales = orders.reduce((sum: number, order: any) => sum + order.total, 0);
      
      setDashboardStats({
        sales: totalSales,
        orders: orders.length,
        customers: customers.length,
        visits: Math.floor(Math.random() * 1000) + 100, // Simulated visits
        recentOrders: orders.slice(0, 5)
      });
    }
  }, [storeId]);

  if (!storeData) return null;

  const stats = [
    { name: "إجمالي المبيعات", value: `${dashboardStats.sales} ر.س`, icon: DollarSign, change: "+12%", trend: "up" },
    { name: "الطلبات الجديدة", value: dashboardStats.orders.toString(), icon: ShoppingBag, change: "+5%", trend: "up" },
    { name: "العملاء", value: dashboardStats.customers.toString(), icon: Users, change: "+2%", trend: "up" },
    { name: "الزيارات", value: dashboardStats.visits.toString(), icon: Eye, change: "+18%", trend: "up" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black mb-2">نظرة عامة</h1>
          <p className="text-black/60">مرحباً بك في لوحة تحكم متجرك: {storeData.name}</p>
        </div>
        <div className="flex gap-3">
          <Link
            href={`/s/${storeId}`}
            target="_blank"
            className="flex items-center gap-2 px-6 py-3 bg-black/5 hover:bg-black/10 text-black rounded-xl font-bold transition-colors"
          >
            <ExternalLink className="w-5 h-5" />
            زيارة المتجر
          </Link>
          <Link
            href={`/store/${storeId}/products`}
            className="flex items-center gap-2 px-6 py-3 bg-black text-white rounded-xl font-bold hover:scale-105 transition-transform"
          >
            <Plus className="w-5 h-5" />
            إضافة منتج
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white border border-black/10 rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-black/5 text-black rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <stat.icon className="w-6 h-6" />
              </div>
              <span className={`text-sm font-bold flex items-center gap-1 ${stat.trend === "up" ? "text-green-600" : "text-black/40"}`}>
                {stat.change}
                {stat.trend === "up" && <ArrowUpRight className="w-4 h-4" />}
              </span>
            </div>
            <div>
              <p className="text-black/60 text-sm font-medium mb-1">{stat.name}</p>
              <h3 className="text-3xl font-black">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Recent Activity Placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white border border-black/10 rounded-3xl p-8 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold">أحدث الطلبات</h2>
            <Link href={`/store/${storeId}/orders`} className="text-sm font-bold text-black/60 hover:text-black">عرض الكل</Link>
          </div>
          {dashboardStats.recentOrders && dashboardStats.recentOrders.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-right">
                <thead>
                  <tr className="bg-black/5 text-black/60 text-sm border-b border-black/10">
                    <th className="p-4 font-bold">الطلب</th>
                    <th className="p-4 font-bold">العميل</th>
                    <th className="p-4 font-bold">الإجمالي</th>
                    <th className="p-4 font-bold">الحالة</th>
                  </tr>
                </thead>
                <tbody>
                  {dashboardStats.recentOrders.map((order: any) => (
                    <tr key={order.id} className="border-b border-black/5 hover:bg-black/5 transition-colors">
                      <td className="p-4 font-bold">{order.id}</td>
                      <td className="p-4">{order.customerName}</td>
                      <td className="p-4 font-black">{order.total} ر.س</td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                          order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                          order.status === 'shipped' ? 'bg-purple-100 text-purple-700' :
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {order.status === 'pending' ? 'قيد المراجعة' : 
                           order.status === 'delivered' ? 'مكتمل' : 
                           order.status === 'shipped' ? 'تم الشحن' : 
                           order.status === 'processing' ? 'جاري التجهيز' : 'ملغي'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <ShoppingCart className="w-16 h-16 text-black/20 mb-4" />
              <h3 className="text-lg font-bold mb-2">لا توجد طلبات بعد</h3>
              <p className="text-black/60 max-w-sm">
                لم يقم أي عميل بالشراء من متجرك حتى الآن. قم بإضافة منتجات وشارك رابط متجرك للبدء.
              </p>
            </div>
          )}
        </div>

        <div className="bg-white border border-black/10 rounded-3xl p-8 shadow-sm">
          <h2 className="text-xl font-bold mb-8">أهم المنتجات</h2>
          {storeData.products && storeData.products.length > 0 ? (
            <div className="space-y-4">
              {storeData.products.slice(0, 5).map((product: any) => (
                <div key={product.id} className="flex items-center gap-4 p-3 hover:bg-black/5 rounded-xl transition-colors">
                  <img src={product.image || "https://via.placeholder.com/150"} alt={product.name} className="w-12 h-12 rounded-lg object-cover bg-black/5" />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold truncate">{product.name}</h4>
                    <p className="text-sm text-black/60">{product.price} ر.س</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <Package className="w-12 h-12 text-black/20 mb-4" />
              <p className="text-black/60 text-sm">لم تقم بإضافة أي منتجات</p>
              <Link href={`/store/${storeId}/products`} className="mt-4 text-sm font-bold hover:underline">
                إضافة منتج الآن
              </Link>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}