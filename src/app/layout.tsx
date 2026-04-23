import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "700", "800", "900"],
  variable: "--font-tajawal",
});

export const metadata: Metadata = {
  title: "مبيع | Mabee3 - أنشئ متجرك الإلكتروني",
  description: "منصة مبيع لإنشاء المتاجر الإلكترونية بسهولة وسرعة",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={`${tajawal.variable} font-sans`} suppressHydrationWarning>
      <body className="bg-background text-foreground antialiased selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black" suppressHydrationWarning>
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}