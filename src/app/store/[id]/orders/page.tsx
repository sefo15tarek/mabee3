"use client";

export const runtime = 'edge';

import { motion } from "framer-motion";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Search, Filter, Download, Package, Truck, CheckCircle2, Clock, XCircle, MoreVertical, Eye, Printer, Plus } from "lucide-react";

export default function OrdersPage() {
  const params = useParams();
  const storeId = params.id as string;
  const [orders, setOrders] = useState<any[]>([]);
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    // Load orders (simulated data or from localStorage)
    const storeOrders = JSON.parse(localStorage.getItem(`mabee3_orders_${storeId}`) || "[]");
    
    if (storeOrders.length === 0) {
      // Mock data if no orders exist yet
      const mockOrders = [
        { id: "ORD-9821", customerName: "محمد عبدالله", email: "mohamed@example.com", date: "2026-04-23", total: 450, status: "pending", items: 3, paymentMethod: "بطاقة ائتمانية" },
        { id: "ORD-9820", customerName: "سارة أحمد", email: "sara@example.com", date: "2026-04-22", total: 1200, status: "processing", items: 5, paymentMethod: "الدفع عند الاستلام" },
        { id: "ORD-9819", customerName: "فهد الخالد", email: "fahad@example.com", date: "2026-04-21", total: 85, status: "shipped", items: 1, paymentMethod: "Apple Pay" },
        { id: "ORD-9818", customerName: "نورة سعد", email: "noura@example.com", date: "2026-04-20", total: 320, status: "delivered", items: 2, paymentMethod: "مدى" },
        { id: "ORD-9817", customerName: "عبدالرحمن علي", email: "abdul@example.com", date: "2026-04-19", total: 150, status: "cancelled", items: 1, paymentMethod: "مدى" },
      ];
      setOrders(mockOrders);
      localStorage.setItem(`mabee3_orders_${storeId}`, JSON.stringify(mockOrders));
    } else {
      setOrders(storeOrders);
    }
  }, [storeId]);

  const updateOrderStatus = (orderId: string, newStatus: string) => {
    const updatedOrders = orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    );
    setOrders(updatedOrders);
    localStorage.setItem(`mabee3_orders_${storeId}`, JSON.stringify(updatedOrders));
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'pending': return <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-bold flex items-center gap-1"><Clock className="w-3 h-3" /> قيد المراجعة</span>;
      case 'processing': return <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold flex items-center gap-1"><Package className="w-3 h-3" /> جاري التجهيز</span>;
      case 'shipped': return <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-bold flex items-center gap-1"><Truck className="w-3 h-3" /> تم الشحن</span>;
      case 'delivered': return <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> مكتمل</span>;
      case 'cancelled': return <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold flex items-center gap-1"><XCircle className="w-3 h-3" /> ملغي</span>;
      default: return <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-bold">غير معروف</span>;
    }
  };

  const filteredOrders = statusFilter === "all" ? orders : orders.filter(o => o.status === statusFilter);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black mb-2">الطلبات</h1>
          <p className="text-black/60">إدارة طلبات عملائك، تتبع الشحنات، وتحديث حالات الطلب</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-6 py-3 bg-black/5 hover:bg-black/10 text-black rounded-xl font-bold transition-colors">
            <Download className="w-5 h-5" />
            تصدير
          </button>
          <button className="flex items-center gap-2 px-6 py-3 bg-black text-white rounded-xl font-bold hover:scale-105 transition-transform shadow-lg">
            <Plus className="w-5 h-5" /> {/* Needs import, omitting or changing */}
            إنشاء طلب يدوي
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-3xl border border-black/10 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-black/60 text-sm font-bold mb-1">إجمالي الطلبات</div>
            <div className="text-3xl font-black">{orders.length}</div>
          </div>
          <div className="w-12 h-12 bg-black/5 rounded-2xl flex items-center justify-center">
            <Package className="w-6 h-6 text-black/60" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-black/10 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-yellow-600 text-sm font-bold mb-1">قيد المراجعة</div>
            <div className="text-3xl font-black text-yellow-700">{orders.filter(o => o.status === 'pending').length}</div>
          </div>
          <div className="w-12 h-12 bg-yellow-50 rounded-2xl flex items-center justify-center">
            <Clock className="w-6 h-6 text-yellow-600" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-black/10 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-purple-600 text-sm font-bold mb-1">تم الشحن</div>
            <div className="text-3xl font-black text-purple-700">{orders.filter(o => o.status === 'shipped').length}</div>
          </div>
          <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center">
            <Truck className="w-6 h-6 text-purple-600" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-black/10 shadow-sm flex items-center justify-between">
          <div>
            <div className="text-green-600 text-sm font-bold mb-1">مكتملة</div>
            <div className="text-3xl font-black text-green-700">{orders.filter(o => o.status === 'delivered').length}</div>
          </div>
          <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6 text-green-600" />
          </div>
        </div>
      </div>

      <div className="bg-white border border-black/10 rounded-3xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-black/10 flex flex-col lg:flex-row items-center justify-between gap-4 bg-black/5">
          <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0">
            <button onClick={() => setStatusFilter('all')} className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${statusFilter === 'all' ? 'bg-black text-white' : 'bg-white text-black/60 hover:bg-black/10'}`}>الكل</button>
            <button onClick={() => setStatusFilter('pending')} className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${statusFilter === 'pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-white text-black/60 hover:bg-black/10'}`}>قيد المراجعة</button>
            <button onClick={() => setStatusFilter('processing')} className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${statusFilter === 'processing' ? 'bg-blue-100 text-blue-700' : 'bg-white text-black/60 hover:bg-black/10'}`}>جاري التجهيز</button>
            <button onClick={() => setStatusFilter('shipped')} className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${statusFilter === 'shipped' ? 'bg-purple-100 text-purple-700' : 'bg-white text-black/60 hover:bg-black/10'}`}>تم الشحن</button>
            <button onClick={() => setStatusFilter('delivered')} className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${statusFilter === 'delivered' ? 'bg-green-100 text-green-700' : 'bg-white text-black/60 hover:bg-black/10'}`}>مكتمل</button>
            <button onClick={() => setStatusFilter('cancelled')} className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${statusFilter === 'cancelled' ? 'bg-red-100 text-red-700' : 'bg-white text-black/60 hover:bg-black/10'}`}>ملغي</button>
          </div>

          <div className="relative flex-1 max-w-md w-full">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-black/40" />
            <input type="text" placeholder="ابحث برقم الطلب أو اسم العميل..." className="w-full pr-12 pl-4 py-3 rounded-xl border border-black/10 bg-white focus:border-black outline-none shadow-sm" />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead>
              <tr className="bg-black/5 text-black/60 text-sm border-b border-black/10">
                <th className="p-4 font-bold">الطلب</th>
                <th className="p-4 font-bold">التاريخ</th>
                <th className="p-4 font-bold">العميل</th>
                <th className="p-4 font-bold">طريقة الدفع</th>
                <th className="p-4 font-bold">الإجمالي</th>
                <th className="p-4 font-bold">الحالة</th>
                <th className="p-4 font-bold text-center">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id} className="border-b border-black/5 hover:bg-black/5 transition-colors group">
                  <td className="p-4 font-bold">
                    <div className="flex flex-col">
                      <span className="text-black group-hover:text-blue-600 transition-colors cursor-pointer">{order.id}</span>
                      <span className="text-xs text-black/50">{order.items} منتجات</span>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-black/70" dir="ltr">{order.date}</td>
                  <td className="p-4">
                    <div className="font-bold">{order.customerName}</div>
                    <div className="text-xs text-black/50">{order.email}</div>
                  </td>
                  <td className="p-4 text-sm font-medium text-black/70">
                    {order.paymentMethod}
                  </td>
                  <td className="p-4 font-black">{order.total} ر.س</td>
                  <td className="p-4">
                    {getStatusBadge(order.status)}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-center gap-2">
                      <select 
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value)}
                        className="bg-white border border-black/10 rounded-lg text-sm px-2 py-1 outline-none focus:border-black cursor-pointer"
                      >
                        <option value="pending">مراجعة</option>
                        <option value="processing">تجهيز</option>
                        <option value="shipped">شحن</option>
                        <option value="delivered">مكتمل</option>
                        <option value="cancelled">إلغاء</option>
                      </select>
                      <button className="p-2 hover:bg-black/10 rounded-xl transition-colors text-black/60 hover:text-black" title="عرض التفاصيل">
                        <Eye className="w-5 h-5" />
                      </button>
                      <button className="p-2 hover:bg-black/10 rounded-xl transition-colors text-black/60 hover:text-black" title="طباعة الفاتورة">
                        <Printer className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredOrders.length === 0 && (
            <div className="p-12 text-center flex flex-col items-center justify-center">
              <Package className="w-16 h-16 text-black/20 mb-4" />
              <h3 className="text-xl font-bold mb-2">لا توجد طلبات هنا</h3>
              <p className="text-black/50">لم يتم العثور على أي طلبات تطابق هذا التصنيف.</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}