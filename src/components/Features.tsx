"use client";

import { motion } from "framer-motion";
import { ShoppingBag, Zap, Shield, Smartphone, BarChart3, Globe } from "lucide-react";

const features = [
  {
    icon: <ShoppingBag className="w-8 h-8" />,
    title: "إدارة منتجات سهلة",
    description: "أضف، عدل، ونظم منتجاتك بكل سهولة مع واجهة تحكم بسيطة وذكية.",
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: "سرعة فائقة",
    description: "متاجرك تعمل بسرعة البرق لتضمن أفضل تجربة مستخدم وتزيد من مبيعاتك.",
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: "أمان وموثوقية",
    description: "حماية تامة لبياناتك وبيانات عملائك مع أحدث تقنيات التشفير.",
  },
  {
    icon: <Smartphone className="w-8 h-8" />,
    title: "متوافق مع الهواتف",
    description: "تصميم متجاوب بالكامل يبدو رائعاً على جميع الأجهزة الذكية.",
  },
  {
    icon: <BarChart3 className="w-8 h-8" />,
    title: "تحليلات دقيقة",
    description: "راقب أداء متجرك وتتبع مبيعاتك من خلال تقارير وإحصائيات مفصلة.",
  },
  {
    icon: <Globe className="w-8 h-8" />,
    title: "نطاق مخصص",
    description: "اربط متجرك بنطاقك الخاص لتعزيز علامتك التجارية واحترافيتك.",
  },
];

export default function Features() {
  return (
    <section className="py-32 bg-black text-white px-4 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl sm:text-5xl font-black mb-6"
          >
            كل ما تحتاجه للنجاح
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-white/60 text-lg max-w-2xl mx-auto"
          >
            نقدم لك أحدث التقنيات وأفضل الأدوات لضمان نمو تجارتك الإلكترونية بأسهل الطرق.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: "easeOut",
              }}
              className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors group"
            >
              <div className="bg-white text-black w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-white/60 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}