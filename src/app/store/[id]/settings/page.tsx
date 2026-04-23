"use client";

export const runtime = 'edge';

import { motion } from "framer-motion";
import { Store, Globe, MapPin, Phone, Mail, Link as LinkIcon, MessageCircle, Settings as SettingsIcon, Shield, CreditCard, Bell, Database } from "lucide-react";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";

export default function SettingsPage() {
  const params = useParams();
  const storeId = params.id as string;
  const [storeData, setStoreData] = useState<any>(null);
  const [activeTab, setActiveTab] = useState("basic");

  const [formData, setFormData] = useState({
    name: "",
    language: "ar",
    description: "",
    phone: "",
    email: "",
    address: "",
    instagram: "",
    twitter: "",
    facebook: "",
    tiktok: "",
    domain: "",
    customDomain: "",
    maintenanceMode: false,
    orderNotifications: true,
    marketingEmails: false,
  });

  useEffect(() => {
    const stores = JSON.parse(localStorage.getItem("mabee3_stores") || "[]");
    const currentStore = stores.find((s: any) => s.id === storeId);
    if (currentStore) {
      setStoreData(currentStore);
      setFormData({
        ...formData,
        ...currentStore.settings,
        name: currentStore.name || "",
        language: currentStore.language || "ar",
        description: currentStore.description || "",
      });
    }
  }, [storeId]);

  const handleSave = () => {
    const stores = JSON.parse(localStorage.getItem("mabee3_stores") || "[]");
    const storeIndex = stores.findIndex((s: any) => s.id === storeId);
    
    if (storeIndex !== -1) {
      stores[storeIndex] = {
        ...stores[storeIndex],
        name: formData.name,
        language: formData.language,
        description: formData.description,
        settings: {
          ...stores[storeIndex].settings,
          phone: formData.phone,
          email: formData.email,
          address: formData.address,
          instagram: formData.instagram,
          twitter: formData.twitter,
          facebook: formData.facebook,
          tiktok: formData.tiktok,
          domain: formData.domain,
          customDomain: formData.customDomain,
          maintenanceMode: formData.maintenanceMode,
          orderNotifications: formData.orderNotifications,
          marketingEmails: formData.marketingEmails,
        }
      };
      
      localStorage.setItem("mabee3_stores", JSON.stringify(stores));
      setStoreData(stores[storeIndex]);
      alert("تم حفظ الإعدادات بنجاح!");
    }
  };

  const handleDeleteStore = () => {
    if (confirm("هل أنت متأكد تماماً من حذف المتجر بشكل نهائي؟ لا يمكن التراجع عن هذا الإجراء!")) {
      const stores = JSON.parse(localStorage.getItem("mabee3_stores") || "[]");
      const updatedStores = stores.filter((s: any) => s.id !== storeId);
      localStorage.setItem("mabee3_stores", JSON.stringify(updatedStores));
      window.location.href = "/dashboard";
    }
  };

  if (!storeData) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black mb-2">إعدادات المتجر</h1>
          <p className="text-black/60">تحكم كامل في جميع تفاصيل وخصائص متجرك الإلكتروني</p>
        </div>
        <button onClick={handleSave} className="flex items-center gap-2 px-8 py-3 bg-black text-white rounded-xl font-bold hover:scale-105 transition-transform shadow-lg">
          <Database className="w-5 h-5" />
          حفظ جميع التغييرات
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Settings Navigation Sidebar */}
        <div className="lg:col-span-1 space-y-2">
          <button onClick={() => setActiveTab("basic")} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${activeTab === 'basic' ? 'bg-black text-white shadow-md' : 'bg-white text-black/70 border border-transparent hover:bg-black/5 hover:text-black'}`}>
            <Store className="w-5 h-5" />
            المعلومات الأساسية
          </button>
          <button onClick={() => setActiveTab("domain")} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${activeTab === 'domain' ? 'bg-black text-white shadow-md' : 'bg-white text-black/70 border border-transparent hover:bg-black/5 hover:text-black'}`}>
            <Globe className="w-5 h-5" />
            الدومين والروابط
          </button>
          <button onClick={() => setActiveTab("contact")} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${activeTab === 'contact' ? 'bg-black text-white shadow-md' : 'bg-white text-black/70 border border-transparent hover:bg-black/5 hover:text-black'}`}>
            <Phone className="w-5 h-5" />
            تواصل معنا
          </button>
          <button onClick={() => setActiveTab("social")} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${activeTab === 'social' ? 'bg-black text-white shadow-md' : 'bg-white text-black/70 border border-transparent hover:bg-black/5 hover:text-black'}`}>
            <LinkIcon className="w-5 h-5" />
            التواصل الاجتماعي
          </button>
          <button onClick={() => setActiveTab("notifications")} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${activeTab === 'notifications' ? 'bg-black text-white shadow-md' : 'bg-white text-black/70 border border-transparent hover:bg-black/5 hover:text-black'}`}>
            <Bell className="w-5 h-5" />
            الإشعارات
          </button>
          <button onClick={() => setActiveTab("privacy")} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${activeTab === 'privacy' ? 'bg-black text-white shadow-md' : 'bg-white text-black/70 border border-transparent hover:bg-black/5 hover:text-black'}`}>
            <Shield className="w-5 h-5" />
            الخصوصية والأمان
          </button>
        </div>

        {/* Settings Content Area */}
        <div className="lg:col-span-3 space-y-8">
          
          {/* Section 1: Basic Info */}
          {activeTab === 'basic' && (
          <div className="bg-white border border-black/10 rounded-3xl p-8 shadow-sm">
            <h2 className="text-xl font-black mb-6 flex items-center gap-2 border-b border-black/5 pb-4">
              <Store className="w-6 h-6 text-black/60" />
              المعلومات الأساسية
            </h2>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold mb-2">اسم المتجر</label>
                  <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2">لغة المتجر الافتراضية</label>
                  <select value={formData.language} onChange={(e) => setFormData({...formData, language: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none appearance-none">
                    <option value="ar">العربية (AR)</option>
                    <option value="en">الإنجليزية (EN)</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-bold mb-2">وصف المتجر (يظهر في محركات البحث SEO)</label>
                <textarea rows={4} value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none resize-none" />
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">شعار المتجر (Logo)</label>
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 bg-black/5 border-2 border-dashed border-black/20 rounded-2xl flex items-center justify-center text-black/40 hover:bg-black/10 hover:border-black/40 transition-colors cursor-pointer">
                    <span className="text-sm font-bold">رفع صورة</span>
                  </div>
                  <div className="text-sm text-black/60">
                    <p className="font-bold mb-1">المقاس الموصى به:</p>
                    <p>512x512 بكسل (PNG, JPG)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          )}

          {/* Section 2: Contact Info */}
          {activeTab === 'contact' && (
          <div className="bg-white border border-black/10 rounded-3xl p-8 shadow-sm">
            <h2 className="text-xl font-black mb-6 flex items-center gap-2 border-b border-black/5 pb-4">
              <Phone className="w-6 h-6 text-black/60" />
              معلومات التواصل (تظهر للعملاء)
            </h2>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold mb-2 flex items-center gap-2"><Phone className="w-4 h-4 text-black/60"/> رقم الجوال / واتساب</label>
                  <input type="tel" dir="ltr" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} placeholder="+966 5X XXX XXXX" className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none text-left" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2 flex items-center gap-2"><Mail className="w-4 h-4 text-black/60"/> البريد الإلكتروني</label>
                  <input type="email" dir="ltr" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} placeholder="support@store.com" className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none text-left" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-bold mb-2 flex items-center gap-2"><MapPin className="w-4 h-4 text-black/60"/> العنوان الفعلي (اختياري)</label>
                <input type="text" value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} placeholder="المدينة، الحي، الشارع..." className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none" />
              </div>
            </div>
          </div>
          )}

          {/* Section 3: Social Media */}
          {activeTab === 'social' && (
          <div className="bg-white border border-black/10 rounded-3xl p-8 shadow-sm">
            <h2 className="text-xl font-black mb-6 flex items-center gap-2 border-b border-black/5 pb-4">
              <LinkIcon className="w-6 h-6 text-black/60" />
              حسابات التواصل الاجتماعي
            </h2>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold mb-2 flex items-center gap-2"><LinkIcon className="w-4 h-4 text-pink-600"/> انستقرام</label>
                  <input type="url" dir="ltr" value={formData.instagram} onChange={(e) => setFormData({...formData, instagram: e.target.value})} placeholder="https://instagram.com/yourstore" className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none text-left text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2 flex items-center gap-2"><LinkIcon className="w-4 h-4 text-blue-400"/> تويتر (X)</label>
                  <input type="url" dir="ltr" value={formData.twitter} onChange={(e) => setFormData({...formData, twitter: e.target.value})} placeholder="https://x.com/yourstore" className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none text-left text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2 flex items-center gap-2"><MessageCircle className="w-4 h-4 text-blue-600"/> فيسبوك</label>
                  <input type="url" dir="ltr" value={formData.facebook} onChange={(e) => setFormData({...formData, facebook: e.target.value})} placeholder="https://facebook.com/yourstore" className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none text-left text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-2 flex items-center gap-2"><LinkIcon className="w-4 h-4 text-black/60"/> تيك توك</label>
                  <input type="url" dir="ltr" value={formData.tiktok} onChange={(e) => setFormData({...formData, tiktok: e.target.value})} placeholder="https://tiktok.com/@yourstore" className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none text-left text-sm" />
                </div>
              </div>
            </div>
          </div>
          )}

          {/* Section 4: Domain */}
          {activeTab === 'domain' && (
          <div className="bg-white border border-black/10 rounded-3xl p-8 shadow-sm">
            <h2 className="text-xl font-black mb-6 flex items-center gap-2 border-b border-black/5 pb-4">
              <Globe className="w-6 h-6 text-black/60" />
              إعدادات النطاق (Domain)
            </h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold mb-2">النطاق المجاني (Mabee3 Domain)</label>
                <div className="flex items-center gap-2">
                  <input type="text" dir="ltr" value={formData.domain} onChange={(e) => setFormData({...formData, domain: e.target.value})} className="flex-1 px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none text-right" />
                  <span className="text-black/60 font-bold" dir="ltr">.mabee3.com</span>
                </div>
              </div>
              
              <div className="pt-4 border-t border-black/10">
                <label className="block text-sm font-bold mb-2">ربط نطاق خاص (Custom Domain)</label>
                <input type="text" dir="ltr" value={formData.customDomain} onChange={(e) => setFormData({...formData, customDomain: e.target.value})} placeholder="www.yourstore.com" className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none text-left" />
                <p className="text-sm text-black/50 mt-2">سيتم تفعيل النطاق الخاص بعد التأكد من إعدادات DNS.</p>
              </div>
            </div>
          </div>
          )}

          {/* Section 5: Notifications */}
          {activeTab === 'notifications' && (
          <div className="bg-white border border-black/10 rounded-3xl p-8 shadow-sm">
            <h2 className="text-xl font-black mb-6 flex items-center gap-2 border-b border-black/5 pb-4">
              <Bell className="w-6 h-6 text-black/60" />
              إعدادات الإشعارات
            </h2>
            
            <div className="space-y-4">
              <label className="flex items-center justify-between p-4 border border-black/10 rounded-xl cursor-pointer hover:bg-black/5 transition-colors">
                <div>
                  <div className="font-bold">إشعارات الطلبات الجديدة</div>
                  <div className="text-sm text-black/50">تلقي إشعار عند كل طلب جديد في المتجر</div>
                </div>
                <input type="checkbox" checked={formData.orderNotifications} onChange={(e) => setFormData({...formData, orderNotifications: e.target.checked})} className="w-5 h-5 accent-black" />
              </label>
              
              <label className="flex items-center justify-between p-4 border border-black/10 rounded-xl cursor-pointer hover:bg-black/5 transition-colors">
                <div>
                  <div className="font-bold">رسائل التسويق والعروض</div>
                  <div className="text-sm text-black/50">السماح بإرسال رسائل بريد إلكتروني ترويجية للعملاء</div>
                </div>
                <input type="checkbox" checked={formData.marketingEmails} onChange={(e) => setFormData({...formData, marketingEmails: e.target.checked})} className="w-5 h-5 accent-black" />
              </label>
            </div>
          </div>
          )}

          {/* Section 6: Privacy & Danger Zone */}
          {activeTab === 'privacy' && (
          <div className="space-y-8">
            <div className="bg-white border border-black/10 rounded-3xl p-8 shadow-sm">
              <h2 className="text-xl font-black mb-6 flex items-center gap-2 border-b border-black/5 pb-4">
                <Shield className="w-6 h-6 text-black/60" />
                الخصوصية والأمان
              </h2>
              
              <div className="space-y-4">
                <label className="flex items-center justify-between p-4 border border-black/10 rounded-xl cursor-pointer hover:bg-black/5 transition-colors">
                  <div>
                    <div className="font-bold">وضع الصيانة</div>
                    <div className="text-sm text-black/50">إغلاق المتجر مؤقتاً للزوار مع عرض رسالة صيانة</div>
                  </div>
                  <input type="checkbox" checked={formData.maintenanceMode} onChange={(e) => setFormData({...formData, maintenanceMode: e.target.checked})} className="w-5 h-5 accent-black" />
                </label>
              </div>
            </div>

            {/* Danger Zone */}
            <div className="bg-red-50 border border-red-100 rounded-3xl p-8 shadow-sm mt-12">
              <h2 className="text-xl font-black text-red-600 mb-2 flex items-center gap-2">
                منطقة الخطر
              </h2>
              <p className="text-red-600/70 mb-6 text-sm font-medium">إجراءات لا يمكن التراجع عنها وتؤثر على متجرك بالكامل</p>
              
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white/50 p-6 rounded-2xl border border-red-200/50">
                <div>
                  <h3 className="font-bold text-red-900">حذف المتجر نهائياً</h3>
                  <p className="text-sm text-red-800/60 mt-1">سيتم حذف جميع المنتجات، الطلبات، والعملاء بشكل دائم.</p>
                </div>
                <button onClick={handleDeleteStore} className="px-6 py-3 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-colors w-full sm:w-auto shrink-0 shadow-md shadow-red-600/20">
                  حذف المتجر
                </button>
              </div>
            </div>
          </div>
          )}

        </div>
      </div>
    </motion.div>
  );
}