"use client";

export const runtime = 'edge';

import { motion } from "framer-motion";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ShoppingCart, Search, Menu, User, ArrowRight, Check, Star, Share2 } from "lucide-react";
import Link from "next/link";

export default function ProductDetailsPage() {
  const params = useParams();
  const storeId = params.id as string;
  const productId = params.productId as string;
  const router = useRouter();
  
  const [storeData, setStoreData] = useState<any>(null);
  const [product, setProduct] = useState<any>(null);
  const [selectedImage, setSelectedImage] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [currentCustomer, setCurrentCustomer] = useState<any>(null);
  const [cartItems, setCartItems] = useState<any[]>([]);

  useEffect(() => {
    const stores = JSON.parse(localStorage.getItem("mabee3_stores") || "[]");
    const currentStore = stores.find((s: any) => s.id === storeId);
    if (currentStore) {
      setStoreData(currentStore);
      const currentProduct = currentStore.products?.find((p: any) => p.id === productId);
      if (currentProduct) {
        setProduct(currentProduct);
        setSelectedImage(currentProduct.image);
      }
    }
    const customer = localStorage.getItem(`mabee3_current_customer_${storeId}`);
    if (customer) {
      setCurrentCustomer(JSON.parse(customer));
    }
    const savedCart = JSON.parse(localStorage.getItem(`mabee3_cart_${storeId}`) || "[]");
    setCartItems(savedCart);
    
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === `mabee3_cart_${storeId}`) {
        setCartItems(JSON.parse(e.newValue || "[]"));
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [storeId, productId]);

  const addToCart = () => {
    if (!product) return;
    const currentCart = JSON.parse(localStorage.getItem(`mabee3_cart_${storeId}`) || "[]");
    const existingItem = currentCart.find((item: any) => item.id === product.id);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      currentCart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: quantity
      });
    }
    
    localStorage.setItem(`mabee3_cart_${storeId}`, JSON.stringify(currentCart));
    setCartItems(currentCart);
    window.dispatchEvent(new Event('cart_updated'));
    
    // Optional: show a small toast or just redirect to checkout
    router.push(`/s/${storeId}/checkout`);
  };

  useEffect(() => {
    const handleCartUpdate = () => {
      setCartItems(JSON.parse(localStorage.getItem(`mabee3_cart_${storeId}`) || "[]"));
    };
    window.addEventListener('cart_updated', handleCartUpdate);
    return () => window.removeEventListener('cart_updated', handleCartUpdate);
  }, [storeId]);

  if (!storeData || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-16 h-16 border-4 border-black border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const allImages = [product.image, ...(product.additionalImages || [])];

  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white" dir={storeData.language === 'ar' ? 'rtl' : 'ltr'}>
      {/* Store Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="md:hidden p-2 hover:bg-black/5 rounded-full">
              <Menu className="w-6 h-6" />
            </button>
            <Link href={`/s/${storeId}`} className="text-2xl font-black tracking-tight hover:opacity-80 transition-opacity">
              {storeData.name}
            </Link>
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
              <span className="absolute top-0 right-0 w-4 h-4 bg-black text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="bg-black/5 py-4 border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-2 text-sm">
          <Link href={`/s/${storeId}`} className="text-black/60 hover:text-black font-medium">الرئيسية</Link>
          <span className="text-black/40">/</span>
          <span className="text-black/60 font-medium">{product.category || 'عام'}</span>
          <span className="text-black/40">/</span>
          <span className="font-bold truncate max-w-[200px]">{product.name}</span>
        </div>
      </div>

      {/* Product Section */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Images Gallery */}
          <div className="space-y-4">
            <div className="aspect-square bg-black/5 rounded-3xl overflow-hidden border border-black/5">
              <motion.img 
                key={selectedImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                src={selectedImage} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </div>
            {allImages.length > 1 && (
              <div className="grid grid-cols-5 gap-4">
                {allImages.map((img: string, idx: number) => (
                  <button 
                    key={idx} 
                    onClick={() => setSelectedImage(img)}
                    className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all ${selectedImage === img ? 'border-black' : 'border-transparent hover:border-black/20'}`}
                  >
                    <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="flex flex-col">
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-black mb-4">{product.name}</h1>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current text-black/10" />
                  <span className="text-black/60 text-sm mr-2 font-medium">(4.0)</span>
                </div>
                {product.sku && (
                  <div className="text-sm text-black/40 font-medium border-r border-black/10 pr-4">
                    SKU: {product.sku}
                  </div>
                )}
              </div>

              <div className="flex items-end gap-4 mb-6">
                <span className="text-4xl font-black">{product.price} ر.س</span>
                {product.compareAtPrice && (
                  <span className="text-xl text-black/40 line-through mb-1">{product.compareAtPrice} ر.س</span>
                )}
                {product.compareAtPrice && (
                  <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-bold mb-2">
                    خصم {Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)}%
                  </span>
                )}
              </div>

              <p className="text-lg text-black/70 leading-relaxed mb-8">
                {product.description}
              </p>
            </div>

            {/* Features List */}
            {product.features && product.features.length > 0 && (
              <div className="mb-8">
                <h3 className="font-bold text-lg mb-4">أهم المميزات:</h3>
                <ul className="space-y-3">
                  {product.features.map((feature: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-3 text-black/70 font-medium">
                      <div className="mt-1 bg-black/5 p-1 rounded-full text-black">
                        <Check className="w-3 h-3" />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-auto border-t border-black/10 pt-8 space-y-6">
              {/* Quantity */}
              <div className="flex items-center gap-4">
                <span className="font-bold">الكمية:</span>
                <div className="flex items-center bg-black/5 rounded-xl border border-black/10">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center hover:bg-black/5 transition-colors font-bold text-lg"
                  >
                    -
                  </button>
                  <span className="w-12 text-center font-bold">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="w-10 h-10 flex items-center justify-center hover:bg-black/5 transition-colors font-bold text-lg"
                  >
                    +
                  </button>
                </div>
                <span className="text-sm text-black/40 font-medium">
                  {product.stock > 0 ? `متبقي ${product.stock} قطع` : 'نفذت الكمية'}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <button 
                  onClick={addToCart}
                  disabled={product.stock <= 0}
                  className="flex-1 bg-black text-white py-4 rounded-2xl font-bold text-lg hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center gap-3 shadow-xl shadow-black/10"
                >
                  <ShoppingCart className="w-6 h-6" />
                  {product.stock > 0 ? 'إضافة للسلة' : 'نفذت الكمية'}
                </button>
                <button className="w-16 h-16 flex items-center justify-center bg-black/5 rounded-2xl hover:bg-black/10 transition-colors">
                  <Share2 className="w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full Description Tabs */}
        {product.fullDescription && (
          <div className="mt-20 border border-black/10 rounded-3xl overflow-hidden">
            <div className="bg-black/5 px-8 py-6 border-b border-black/10">
              <h2 className="text-2xl font-black">تفاصيل المنتج</h2>
            </div>
            <div className="p-8 bg-white">
              <div className="prose prose-lg max-w-none text-black/80 leading-relaxed whitespace-pre-wrap font-medium">
                {product.fullDescription}
              </div>
            </div>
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
