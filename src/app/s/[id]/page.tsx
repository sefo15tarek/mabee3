"use client";

export const runtime = 'edge';

import { motion } from "framer-motion";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ShoppingCart, Search, Menu, PackageX, User } from "lucide-react";
import Link from "next/link";

export default function PublicStoreFront() {
  const params = useParams();
  const storeId = params.id as string;
  const [storeData, setStoreData] = useState<any>(null);
  const [currentCustomer, setCurrentCustomer] = useState<any>(null);
  const [cartItems, setCartItems] = useState<any[]>([]);

  useEffect(() => {
    const stores = JSON.parse(localStorage.getItem("mabee3_stores") || "[]");
    const currentStore = stores.find((s: any) => s.id === storeId);
    if (currentStore) {
      setStoreData(currentStore);
    }
    const customer = localStorage.getItem(`mabee3_current_customer_${storeId}`);
    if (customer) {
      setCurrentCustomer(JSON.parse(customer));
    }
    const savedCart = JSON.parse(localStorage.getItem(`mabee3_cart_${storeId}`) || "[]");
    setCartItems(savedCart);
    
    // Listen for cart changes from other tabs/components
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === `mabee3_cart_${storeId}`) {
        setCartItems(JSON.parse(e.newValue || "[]"));
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [storeId]);

  const addToCart = (product: any) => {
    const currentCart = JSON.parse(localStorage.getItem(`mabee3_cart_${storeId}`) || "[]");
    const existingItem = currentCart.find((item: any) => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      currentCart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1
      });
    }
    
    localStorage.setItem(`mabee3_cart_${storeId}`, JSON.stringify(currentCart));
    setCartItems(currentCart);
    window.dispatchEvent(new Event('cart_updated')); // Custom event for same-window updates
  };

  useEffect(() => {
    const handleCartUpdate = () => {
      setCartItems(JSON.parse(localStorage.getItem(`mabee3_cart_${storeId}`) || "[]"));
    };
    window.addEventListener('cart_updated', handleCartUpdate);
    return () => window.removeEventListener('cart_updated', handleCartUpdate);
  }, [storeId]);

  if (!storeData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-16 h-16 border-4 border-black border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white" dir={storeData.language === 'ar' ? 'rtl' : 'ltr'}>
      {/* Store Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="md:hidden p-2 hover:bg-black/5 rounded-full">
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-2xl font-black tracking-tight">{storeData.name}</h1>
          </div>

          <div className="hidden md:flex items-center flex-1 max-w-md mx-8 relative">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-black/40" />
            <input
              type="text"
              placeholder="ابحث عن منتجات..."
              className="w-full pr-12 pl-4 py-2.5 rounded-full bg-black/5 border-transparent focus:bg-white focus:border-black outline-none transition-all"
            />
          </div>

          <div className="flex items-center gap-4">
            {currentCustomer ? (
              <div className="hidden md:flex items-center gap-2 font-bold px-4 py-2 rounded-full">
                <User className="w-5 h-5" />
                مرحباً، {currentCustomer.name.split(' ')[0]}
                <button 
                  onClick={() => {
                    localStorage.removeItem(`mabee3_current_customer_${storeId}`);
                    setCurrentCustomer(null);
                  }}
                  className="text-xs text-red-500 hover:underline mr-2"
                >
                  خروج
                </button>
              </div>
            ) : (
              <Link href={`/s/${storeId}/login`} className="hidden md:flex items-center gap-2 font-bold hover:bg-black/5 px-4 py-2 rounded-full transition-colors">
                <User className="w-5 h-5" />
                تسجيل الدخول
              </Link>
            )}
            <Link href={`/s/${storeId}/checkout`} className="relative p-2 hover:bg-black/5 rounded-full transition-colors">
              <ShoppingCart className="w-6 h-6" />
              {cartItems.length > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-black text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-24 px-4 bg-black/5 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 1px, transparent 0, transparent 20px)', backgroundSize: '28px 28px' }} />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black mb-6"
          >
            مرحباً بك في {storeData.name}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-black/60 leading-relaxed"
          >
            {storeData.description}
          </motion.p>
        </div>
      </section>

      {/* Products Grid */}
      <main className="max-w-7xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-10">
          <h3 className="text-3xl font-black">أحدث المنتجات</h3>
        </div>

        {storeData.products && storeData.products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {storeData.products.map((product: any, index: number) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group flex flex-col"
              >
                <Link href={`/s/${storeId}/product/${product.id}`} className="relative aspect-square mb-4 rounded-3xl overflow-hidden bg-black/5 block">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.stock <= 0 && (
                    <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex items-center justify-center">
                      <span className="bg-black text-white px-4 py-2 rounded-full font-bold text-sm">
                        نفذت الكمية
                      </span>
                    </div>
                  )}
                </Link>
                <div className="flex flex-col flex-1">
                  <Link href={`/s/${storeId}/product/${product.id}`} className="hover:text-black/70 transition-colors">
                    <h4 className="text-lg font-bold mb-1 truncate">{product.name}</h4>
                  </Link>
                  <p className="text-black/60 text-sm mb-2 line-clamp-2 flex-1">{product.description}</p>
                  <div className="flex items-center justify-between mt-auto pt-2">
                    <div className="font-black text-lg">{product.price} ر.س</div>
                    <button
                      onClick={() => addToCart(product)}
                      disabled={product.stock <= 0}
                      className="bg-black text-white px-4 py-2 rounded-xl font-bold text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-black/80 transition-colors"
                    >
                      إضافة للسلة
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center bg-black/5 rounded-3xl">
            <PackageX className="w-16 h-16 text-black/20 mb-4" />
            <h3 className="text-xl font-bold mb-2">لا توجد منتجات حالياً</h3>
            <p className="text-black/60 max-w-sm">
              يبدو أن هذا المتجر لم يقم بإضافة أي منتجات بعد. يرجى العودة لاحقاً!
            </p>
          </div>
        )}
      </main>

      {/* Store Footer */}
      <footer className="bg-black text-white py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-black mb-4">{storeData.name}</h2>
          <p className="text-white/60 max-w-md mx-auto mb-8">
            {storeData.description}
          </p>
          <div className="text-sm text-white/40 pt-8 border-t border-white/10">
            تم الإنشاء بواسطة <a href="/" className="text-white font-bold hover:underline">مبيع | Mabee3</a>
          </div>
        </div>
      </footer>
    </div>
  );
}