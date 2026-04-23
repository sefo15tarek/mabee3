"use client";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-black mb-6">مبيع | Mabee3</h2>
        <p className="text-white/60 mb-8 max-w-md mx-auto">
          الخيار الأمثل لإنشاء متجرك الإلكتروني وإدارته بكل سهولة واحترافية.
        </p>
        <div className="flex justify-center gap-6 text-sm text-white/40">
          <a href="#" className="hover:text-white transition-colors">الشروط والأحكام</a>
          <a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a>
        </div>
        <div className="mt-12 text-white/20 text-sm">
          © {new Date().getFullYear()} منصة مبيع. جميع الحقوق محفوظة.
        </div>
      </div>
    </footer>
  );
}