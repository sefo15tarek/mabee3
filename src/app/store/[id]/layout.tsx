"use client";

export const runtime = 'edge';

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useParams } from "next/navigation";
import { 
  Home, Package, ShoppingCart, Users, BarChart2, 
  Megaphone, Tag, Palette, Settings, Truck, 
  CreditCard, Puzzle, Store, ArrowRight, Menu, X
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const sidebarLinks = [
  { name: "الرئيسية", icon: Home, path: "" },
  { name: "المنتجات", icon: Package, path: "/products" },
  { name: "الطلبات", icon: ShoppingCart, path: "/orders" },
  { name: "إعدادات المتجر", icon: Settings, path: "/settings" },
  { name: "الشحن", icon: Truck, path: "/shipping" },
  { name: "العملاء", icon: Users, path: "/customers" },
];

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const params = useParams();
  const storeId = params.id as string;
  const [storeName, setStoreName] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const stores = JSON.parse(localStorage.getItem("mabee3_stores") || "[]");
    const currentStore = stores.find((s: any) => s.id === storeId);
    if (currentStore) {
      setStoreName(currentStore.name);
    }
  }, [storeId]);

  return (
    <div className="h-[100dvh] bg-black/5 flex overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`fixed right-0 top-0 bottom-0 w-72 bg-white border-l border-black/10 z-50 lg:static lg:translate-x-0 transition-transform duration-300 ease-in-out flex flex-col ${
          isSidebarOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 border-b border-black/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-black text-white rounded-xl flex items-center justify-center">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-black text-lg truncate max-w-[140px]">{storeName || "متجري"}</h2>
              <Link href={`/s/${storeId}`} target="_blank" className="text-xs text-black/50 hover:text-black hover:underline">
                زيارة المتجر
              </Link>
            </div>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-2 hover:bg-black/5 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-1">
          {sidebarLinks.map((link) => {
            const fullPath = `/store/${storeId}${link.path}`;
            const isActive = pathname === fullPath;

            return (
              <Link
                key={link.path}
                href={fullPath}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                  isActive
                    ? "bg-black text-white shadow-md"
                    : "text-black/70 hover:bg-black/5 hover:text-black"
                }`}
              >
                <link.icon className="w-5 h-5" />
                {link.name}
              </Link>
            );
          })}
        </div>

        <div className="p-4 border-t border-black/10">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-red-600 hover:bg-red-50 transition-colors"
          >
            <ArrowRight className="w-5 h-5" />
            العودة للمتاجر
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-black/10 flex items-center justify-between px-4 lg:px-8 shrink-0">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 hover:bg-black/5 rounded-full">
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden lg:block font-bold text-lg">
              لوحة التحكم
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="px-4 py-2 bg-black/5 hover:bg-black/10 rounded-full text-sm font-bold transition-colors">
              مساعدة
            </button>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-4 lg:p-8 bg-black/5">
          <div className="max-w-6xl mx-auto pb-20">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}