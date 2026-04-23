"use client";

export const runtime = 'edge';

import { motion, AnimatePresence } from "framer-motion";
import { Plus, Package, Trash2, Search, Edit, Image as ImageIcon, Check, X } from "lucide-react";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function ProductsPage() {
  const params = useParams();
  const storeId = params.id as string;
  const [storeData, setStoreData] = useState<any>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    compareAtPrice: "",
    shortDescription: "",
    fullDescription: "",
    stock: "",
    sku: "",
    category: "عام",
    features: "",
    mainImage: "",
    additionalImages: "",
    status: "active"
  });

  useEffect(() => {
    loadStore();
  }, [storeId]);

  const loadStore = () => {
    const stores = JSON.parse(localStorage.getItem("mabee3_stores") || "[]");
    const currentStore = stores.find((s: any) => s.id === storeId);
    if (currentStore) {
      setStoreData(currentStore);
    }
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const stores = JSON.parse(localStorage.getItem("mabee3_stores") || "[]");
    const storeIndex = stores.findIndex((s: any) => s.id === storeId);
    
    if (storeIndex !== -1) {
      const product = {
        id: Math.random().toString(36).substr(2, 9),
        name: newProduct.name,
        price: parseFloat(newProduct.price),
        compareAtPrice: newProduct.compareAtPrice ? parseFloat(newProduct.compareAtPrice) : null,
        description: newProduct.shortDescription,
        fullDescription: newProduct.fullDescription,
        stock: parseInt(newProduct.stock),
        sku: newProduct.sku,
        category: newProduct.category,
        features: newProduct.features.split(",").map(f => f.trim()).filter(f => f),
        image: newProduct.mainImage || `https://picsum.photos/seed/${Math.random()}/400/400`,
        additionalImages: newProduct.additionalImages.split(",").map(i => i.trim()).filter(i => i),
        status: newProduct.status,
        createdAt: new Date().toISOString()
      };
      
      stores[storeIndex].products = [product, ...(stores[storeIndex].products || [])];
      localStorage.setItem("mabee3_stores", JSON.stringify(stores));
      setStoreData(stores[storeIndex]);
      setIsAdding(false);
      setNewProduct({
        name: "", price: "", compareAtPrice: "", shortDescription: "", fullDescription: "",
        stock: "", sku: "", category: "عام", features: "", mainImage: "", additionalImages: "", status: "active"
      });
    }
  };

  const handleDeleteProduct = (productId: string) => {
    if (!confirm("هل أنت متأكد من حذف هذا المنتج؟")) return;
    
    const stores = JSON.parse(localStorage.getItem("mabee3_stores") || "[]");
    const storeIndex = stores.findIndex((s: any) => s.id === storeId);
    
    if (storeIndex !== -1) {
      stores[storeIndex].products = stores[storeIndex].products.filter((p: any) => p.id !== productId);
      localStorage.setItem("mabee3_stores", JSON.stringify(stores));
      setStoreData(stores[storeIndex]);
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
          <h1 className="text-3xl font-black mb-2">المنتجات</h1>
          <p className="text-black/60">إدارة منتجات متجرك، إضافة منتجات جديدة أو تعديل الحالية بشكل متقدم</p>
        </div>
        <button
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-2 px-6 py-3 bg-black text-white rounded-xl font-bold hover:scale-105 transition-transform"
        >
          <Plus className="w-5 h-5" />
          إضافة منتج جديد
        </button>
      </div>

      {/* Add Product Modal (Advanced) */}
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
              className="relative bg-white rounded-3xl max-w-4xl w-full shadow-2xl flex flex-col max-h-[90vh]"
            >
              <div className="p-6 border-b border-black/10 flex justify-between items-center sticky top-0 bg-white rounded-t-3xl z-10">
                <h2 className="text-2xl font-bold">إضافة منتج جديد بشكل متقدم</h2>
                <button onClick={() => setIsAdding(false)} className="p-2 hover:bg-black/5 rounded-full transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto flex-1">
                <form id="add-product-form" onSubmit={handleAddProduct} className="space-y-8">
                  {/* Basic Info */}
                  <div className="space-y-6">
                    <h3 className="text-lg font-black border-b border-black/5 pb-2">المعلومات الأساسية</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold mb-2">اسم المنتج *</label>
                        <input type="text" required value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none" placeholder="اسم المنتج" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold mb-2">التصنيف</label>
                        <select value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none appearance-none">
                          <option value="عام">عام</option>
                          <option value="إلكترونيات">إلكترونيات</option>
                          <option value="ملابس">ملابس</option>
                          <option value="أثاث">أثاث</option>
                          <option value="أخرى">أخرى</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold mb-2">وصف قصير *</label>
                        <textarea required rows={2} value={newProduct.shortDescription} onChange={(e) => setNewProduct({ ...newProduct, shortDescription: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none resize-none" placeholder="وصف موجز للمنتج" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold mb-2">المميزات (مفصولة بفاصلة)</label>
                        <textarea rows={2} value={newProduct.features} onChange={(e) => setNewProduct({ ...newProduct, features: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none resize-none" placeholder="مثال: ضد الماء, بطارية تدوم طويلاً, ضمان سنة" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold mb-2">وصف تفصيلي كامل</label>
                      <textarea rows={4} value={newProduct.fullDescription} onChange={(e) => setNewProduct({ ...newProduct, fullDescription: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none resize-y" placeholder="أدخل الوصف التفصيلي بكل المعلومات المطلوبة..." />
                    </div>
                  </div>

                  {/* Pricing & Inventory */}
                  <div className="space-y-6">
                    <h3 className="text-lg font-black border-b border-black/5 pb-2">التسعير والمخزون</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <label className="block text-sm font-bold mb-2">السعر (ر.س) *</label>
                        <input type="number" required min="0" step="0.01" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none" placeholder="99.99" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold mb-2">السعر قبل الخصم (اختياري)</label>
                        <input type="number" min="0" step="0.01" value={newProduct.compareAtPrice} onChange={(e) => setNewProduct({ ...newProduct, compareAtPrice: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none" placeholder="149.99" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold mb-2">الكمية المتوفرة *</label>
                        <input type="number" required min="0" value={newProduct.stock} onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none" placeholder="10" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold mb-2">رمز المنتج (SKU)</label>
                        <input type="text" value={newProduct.sku} onChange={(e) => setNewProduct({ ...newProduct, sku: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none" placeholder="مثال: PRD-12345" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold mb-2">حالة المنتج</label>
                        <select value={newProduct.status} onChange={(e) => setNewProduct({ ...newProduct, status: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none appearance-none">
                          <option value="active">نشط (مرئي للعملاء)</option>
                          <option value="draft">مسودة (مخفي)</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Images */}
                  <div className="space-y-6">
                    <h3 className="text-lg font-black border-b border-black/5 pb-2">الصور والوسائط</h3>
                    <div>
                      <label className="block text-sm font-bold mb-2 flex items-center gap-2">
                        <ImageIcon className="w-4 h-4 text-black/60" />
                        رابط الصورة الرئيسية
                      </label>
                      <input type="url" value={newProduct.mainImage} onChange={(e) => setNewProduct({ ...newProduct, mainImage: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none" placeholder="https://example.com/image.jpg (اتركه فارغاً لصورة عشوائية)" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2">روابط صور إضافية (مفصولة بفاصلة)</label>
                      <textarea rows={2} value={newProduct.additionalImages} onChange={(e) => setNewProduct({ ...newProduct, additionalImages: e.target.value })} className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none resize-none" placeholder="https://img1.jpg, https://img2.jpg" />
                    </div>
                  </div>
                </form>
              </div>

              <div className="p-6 border-t border-black/10 flex gap-4 sticky bottom-0 bg-white rounded-b-3xl z-10">
                <button type="submit" form="add-product-form" className="flex-1 py-4 bg-black text-white rounded-xl font-bold hover:scale-[1.02] transition-transform text-lg flex items-center justify-center gap-2">
                  <Check className="w-5 h-5" />
                  إضافة المنتج للمتجر
                </button>
                <button type="button" onClick={() => setIsAdding(false)} className="px-8 py-4 bg-black/5 text-black rounded-xl font-bold hover:bg-black/10 transition-colors">
                  إلغاء
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Products List */}
      <div className="bg-white border border-black/10 rounded-3xl overflow-hidden shadow-sm">
        <div className="p-6 border-b border-black/10 flex items-center justify-between gap-4 bg-black/5">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-black/40" />
            <input type="text" placeholder="ابحث عن منتج بالاسم أو الرمز (SKU)..." className="w-full pr-12 pl-4 py-3 rounded-xl border border-black/10 bg-white focus:border-black outline-none shadow-sm" />
          </div>
          <div className="hidden md:flex gap-2">
            <select className="px-4 py-3 rounded-xl border border-black/10 bg-white outline-none cursor-pointer">
              <option>كل التصنيفات</option>
              <option>إلكترونيات</option>
              <option>ملابس</option>
            </select>
            <select className="px-4 py-3 rounded-xl border border-black/10 bg-white outline-none cursor-pointer">
              <option>الأحدث أولاً</option>
              <option>السعر: من الأقل للأعلى</option>
              <option>السعر: من الأعلى للأقل</option>
            </select>
          </div>
        </div>

        {storeData.products && storeData.products.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-right">
              <thead>
                <tr className="bg-black/5 text-black/60 text-sm border-b border-black/10">
                  <th className="p-4 font-bold">المنتج</th>
                  <th className="p-4 font-bold">السعر</th>
                  <th className="p-4 font-bold">المخزون</th>
                  <th className="p-4 font-bold">التصنيف</th>
                  <th className="p-4 font-bold">الحالة</th>
                  <th className="p-4 font-bold text-center">إجراءات</th>
                </tr>
              </thead>
              <tbody>
                {storeData.products.map((product: any) => (
                  <tr key={product.id} className="border-b border-black/5 hover:bg-black/5 transition-colors group">
                    <td className="p-4">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-white border border-black/10 shrink-0">
                          <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        </div>
                        <div>
                          <div className="font-bold text-lg">{product.name}</div>
                          <div className="text-xs text-black/50 mt-1">SKU: {product.sku || 'N/A'}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-bold">{product.price} ر.س</div>
                      {product.compareAtPrice && (
                        <div className="text-xs text-black/40 line-through">{product.compareAtPrice} ر.س</div>
                      )}
                    </td>
                    <td className="p-4">
                      <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-bold ${product.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        <div className={`w-2 h-2 rounded-full ${product.stock > 0 ? 'bg-green-500' : 'bg-red-500'}`} />
                        {product.stock > 0 ? `${product.stock} متوفر` : 'نفذت الكمية'}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="px-3 py-1 bg-black/5 rounded-full text-sm font-medium">{product.category || 'عام'}</span>
                    </td>
                    <td className="p-4">
                      {product.status === 'active' ? (
                        <span className="text-green-600 font-bold text-sm">نشط</span>
                      ) : (
                        <span className="text-yellow-600 font-bold text-sm">مسودة</span>
                      )}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-center gap-2">
                        <button className="p-2 hover:bg-black/10 rounded-xl transition-colors text-black/60 hover:text-black" title="تعديل">
                          <Edit className="w-5 h-5" />
                        </button>
                        <button 
                          onClick={() => handleDeleteProduct(product.id)}
                          className="p-2 hover:bg-red-50 rounded-xl transition-colors text-red-500 hover:text-red-700"
                          title="حذف"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-24 h-24 bg-black/5 rounded-full flex items-center justify-center mb-6">
              <Package className="w-12 h-12 text-black/40" />
            </div>
            <h3 className="text-2xl font-bold mb-2">متجرك فارغ من المنتجات!</h3>
            <p className="text-black/60 max-w-md mx-auto mb-8 text-lg">
              ابدأ الآن بإضافة منتجاتك واملأ متجرك بمنتجات مذهلة لجذب العملاء. يمكنك إضافة تفاصيل كاملة وصور متعددة.
            </p>
            <button
              onClick={() => setIsAdding(true)}
              className="px-8 py-4 bg-black text-white rounded-full font-bold hover:scale-105 transition-transform text-lg flex items-center gap-2 shadow-lg"
            >
              <Plus className="w-5 h-5" />
              إضافة منتجك الأول
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}