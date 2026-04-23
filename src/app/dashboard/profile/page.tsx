"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Camera, Save, User as UserIcon, Lock, AtSign, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [user, setUser] = useState({ name: "", username: "", password: "" });

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      const parsed = JSON.parse(savedUser);
      setUser({ ...parsed, password: "" }); // Password is empty for security reasons
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("user", JSON.stringify({ name: user.name, username: user.username }));
    setIsEditing(false);
    // Here you would typically save to database
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-3xl mx-auto space-y-8"
    >
      <div className="flex items-center gap-4">
        <Link
          href="/dashboard"
          className="w-10 h-10 bg-white border border-black/10 rounded-full flex items-center justify-center hover:bg-black/5 transition-colors"
        >
          <ArrowRight className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-3xl font-black mb-1">الملف الشخصي</h1>
          <p className="text-black/60">إدارة معلومات حسابك الشخصي</p>
        </div>
      </div>

      <div className="bg-white border border-black/10 rounded-3xl p-8 sm:p-12 shadow-sm relative overflow-hidden">
        {/* Profile Header */}
        <div className="flex flex-col sm:flex-row items-center gap-8 mb-12">
          <div className="relative group cursor-pointer">
            <div className="w-32 h-32 bg-black text-white rounded-full flex items-center justify-center text-4xl font-bold shadow-lg">
              {user.name ? user.name.charAt(0) : <UserIcon className="w-12 h-12" />}
            </div>
            {isEditing && (
              <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Camera className="w-8 h-8 text-white" />
              </div>
            )}
            {isEditing && (
              <div className="absolute -bottom-2 bg-white border border-black/10 px-3 py-1 rounded-full text-xs font-bold shadow-sm left-1/2 -translate-x-1/2 whitespace-nowrap">
                تغيير الصورة
              </div>
            )}
          </div>

          <div className="text-center sm:text-right flex-1">
            <h2 className="text-2xl font-black mb-2">{user.name || "مستخدم مبيع"}</h2>
            <p className="text-black/60 font-medium mb-4 text-lg">@{user.username || "username"}</p>
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="px-6 py-2 bg-black/5 hover:bg-black/10 text-black rounded-full font-bold transition-colors text-sm"
              >
                تعديل الملف الشخصي
              </button>
            )}
          </div>
        </div>

        {/* Edit Form */}
        {isEditing ? (
          <form onSubmit={handleSave} className="space-y-6 border-t border-black/10 pt-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="flex items-center gap-2 text-sm font-bold mb-3">
                  <UserIcon className="w-4 h-4 text-black/60" />
                  الاسم الكامل
                </label>
                <input
                  type="text"
                  required
                  value={user.name}
                  onChange={(e) => setUser({ ...user, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none transition-colors"
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm font-bold mb-3">
                  <AtSign className="w-4 h-4 text-black/60" />
                  اسم المستخدم
                </label>
                <input
                  type="text"
                  required
                  value={user.username}
                  onChange={(e) => setUser({ ...user, username: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none transition-colors"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="flex items-center gap-2 text-sm font-bold mb-3">
                  <Lock className="w-4 h-4 text-black/60" />
                  كلمة السر الجديدة (اختياري)
                </label>
                <input
                  type="password"
                  value={user.password}
                  onChange={(e) => setUser({ ...user, password: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-black/10 bg-black/5 focus:bg-white focus:border-black outline-none transition-colors"
                  placeholder="اتركها فارغة إذا لم ترد التغيير"
                />
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                className="flex-1 py-3 bg-black text-white rounded-xl font-bold hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
              >
                <Save className="w-5 h-5" />
                حفظ التغييرات
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="flex-1 py-3 bg-black/5 text-black rounded-xl font-bold hover:bg-black/10 transition-colors"
              >
                إلغاء
              </button>
            </div>
          </form>
        ) : null}
      </div>
    </motion.div>
  );
}