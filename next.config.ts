import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  
  // لازم نطفي تحسين الصور التلقائي لأنه بيحتاج سيرفر Node.js كامل
  images: {
    unoptimized: true,
  },

  // إعداد اختياري بس بيساعد في التوافق مع بيئة Edge
  experimental: {
    // الخيار ده بيخلي بعض الحاجات تشتغل أسرع على Cloudflare
  },
};

export default nextConfig;
import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
