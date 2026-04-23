"use client";

export const runtime = 'edge';

import { motion } from "framer-motion";
import { Plus, MapPin, Truck, Save, Trash2, Edit, X } from "lucide-react";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { AnimatePresence } from "framer-motion";

export default function ShippingPage() {
  const params = useParams();
  const storeId = params.id as string;
  const [storeData, setStoreData] = useState<any>(null);
  
  const [zones, setZones] = useState([
    { id: 1, name: "داخل المدينة (الرياض)", rate: "15.00", time: "24 ساعة" },
    { id: 2, name: "باقي مدن المملكة", rate: "25.00", time: "2-4 أيام عمل" },
    { id: 3, name: "دول الخليج", rate: "60.00", time: "5-10 أيام عمل" },
  ]);

  const [isAdding, setIsAdding] = useState(false);
  const [newZone, setNewZone] = useState({ name: "", rate: "", time: "" });

  useEffect(() => {
    const stores = JSON.parse(localStorage.getItem("mabee3_stores") || "[]");
    const currentStore = stores.find((s: any) => s.id === storeId);
    if (currentStore) {
      setStoreData(currentStore);
      if (currentStore.shippingZones) {
        setZones(currentStore.shippingZones);
      }
    }
  }, [storeId]);

  const saveZones = (updatedZones: any[]) => {
    const stores = JSON.parse(localStorage.getItem("mabee3_stores") || "[]");
    const storeIndex = stores.findIndex((s: any) => s.id === storeId);
    if (storeIndex !== -1) {
      stores[storeIndex].shippingZones = updatedZones;
      localStorage.setItem("mabee3_stores", JSON.stringify(stores));
    }
  };

  const handleAddZone = (e: React.FormEvent) => {
    e.preventDefault();
    const newZ = { id: Date.now(), ...newZone };
    const updated = [...zones, newZ];
    setZones(updated);
    saveZones(updated);
    setIsAdding(false);
    setNewZone({ name: "", rate: "", time: "" });
  };

  const handleDelete = (id: number) => {
    if(confirm("هل أنت متأكد من حذف هذه المنطقة؟")) {
      const updated = zones.filter(z => z.id !== id);
      setZones(updated);
      saveZones(updated);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black mb-2">مناطق الشحن</h1>
          <p className="text-black/60">إدارة مناطق الشحن وتحديد تكلفة التوصيل لكل منطقة</p>
        </div>
        <button onClick={() => setIsAdding(true)} className="flex items-center gap-2 px-6 py-3 bg-black text-white rounded-xl font-bold hover:scale-105 transition-transform">
          <Plus className="w-5 h-5" />
          إضافة منطقة شحن
        </button>
      </div>

      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAdding(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white rounded-3xl max-w-lg w-full shadow-2xl flex flex-col p-6"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">إضافة منطقة شحن</h2>
                <button onClick={() => setIsAdding(false)} className="p-2 hover:bg-black/5 rounded-full transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <form onSubmit={handleAddZone} className="space-y-4">
                <div>
                  <label className="block text-sm font-bold mb-2">اسم المنطقة</label>
                  <input type="text" required value={newZone.name} onChange={(e) => setNewZone({...newZone, name: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none" placeholder="الرياض" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">تكلفة الشحن (ر.س)</label>
                  <input type="number" required step="0.01" value={newZone.rate} onChange={(e) => setNewZone({...newZone, rate: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none" placeholder="25" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">مدة التوصيل المتوقعة</label>
                  <input type="text" required value={newZone.time} onChange={(e) => setNewZone({...newZone, time: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none" placeholder="2-4 أيام عمل" />
                </div>
                <button type="submit" className="w-full py-4 bg-black text-white rounded-xl font-bold text-lg hover:scale-[1.02] transition-transform mt-4">
                  حفظ منطقة الشحن
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {zones.map((zone) => (
            <div key={zone.id} className="bg-white border border-black/10 rounded-3xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6 hover:shadow-md transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-black/5 rounded-2xl flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-black/60" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">{zone.name}</h3>
                  <div className="text-sm text-black/60 flex items-center gap-2 mt-1">
                    <Truck className="w-4 h-4" />
                    مدة التوصيل المتوقعة: {zone.time}
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-t-0 border-black/5 pt-4 sm:pt-0">
                <div className="text-center sm:text-right">
                  <div className="text-xs text-black/50 font-bold mb-1">تكلفة الشحن</div>
                  <div className="font-black text-xl">{zone.rate} ر.س</div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-black/5 rounded-xl transition-colors text-black/60 hover:text-black">
                    <Edit className="w-5 h-5" />
                  </button>
                  <button onClick={() => handleDelete(zone.id)} className="p-2 hover:bg-red-50 rounded-xl transition-colors text-red-500 hover:text-red-700">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white border border-black/10 rounded-3xl p-6 shadow-sm h-fit sticky top-6">
          <h3 className="font-bold text-lg mb-6 border-b border-black/5 pb-4">إعدادات الشحن العامة</h3>
          
          <div className="space-y-6">
            <div>
              <label className="flex items-center justify-between cursor-pointer group">
                <div>
                  <div className="font-bold mb-1 group-hover:text-black/70 transition-colors">شحن مجاني</div>
                  <div className="text-xs text-black/50">تفعيل الشحن المجاني عند تجاوز الطلب مبلغ معين</div>
                </div>
                <div className="relative">
                  <input type="checkbox" className="peer sr-only" defaultChecked />
                  <div className="w-11 h-6 bg-black/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-black"></div>
                </div>
              </label>
            </div>
            
            <div>
              <label className="block text-sm font-bold mb-2">الحد الأدنى للشحن المجاني (ر.س)</label>
              <input type="number" defaultValue="299" className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none" />
            </div>

            <button className="w-full py-3 bg-black/5 hover:bg-black/10 text-black rounded-xl font-bold transition-colors flex items-center justify-center gap-2">
              <Save className="w-5 h-5" />
              حفظ الإعدادات
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}