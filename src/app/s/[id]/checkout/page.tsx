"use client";

export const runtime = 'edge';

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowRight, ShoppingBag, CheckCircle, MapPin, CreditCard, User } from "lucide-react";
import Link from "next/link";

export default function CheckoutPage() {
  const { id } = useParams();
  const router = useRouter();
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    notes: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderId, setOrderId] = useState("");

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem(`mabee3_cart_${id}`) || "[]");
    setCartItems(cart);
    const sum = cart.reduce((acc: number, item: any) => acc + item.price * item.quantity, 0);
    setTotal(sum);
    
    // Auto-fill from logged-in user
    const user = localStorage.getItem(`mabee3_user_${id}`);
    if (user) {
      const parsedUser = JSON.parse(user);
      setFormData(prev => ({
        ...prev,
        name: parsedUser.name || "",
        phone: parsedUser.phone || "",
        city: parsedUser.city || ""
      }));
    }
  }, [id]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const placeOrder = () => {
    setIsSubmitting(true);
    
    setTimeout(() => {
      const newOrderId = "#ORD-" + Math.floor(100000 + Math.random() * 900000);
      setOrderId(newOrderId);
      
      const newOrder = {
        id: newOrderId,
        date: new Date().toISOString().split('T')[0],
        customer: formData.name,
        phone: formData.phone,
        address: `${formData.city}, ${formData.address}`,
        total: total,
        status: "pending",
        items: cartItems,
        notes: formData.notes
      };

      const orders = JSON.parse(localStorage.getItem(`mabee3_orders_${id}`) || "[]");
      orders.unshift(newOrder);
      localStorage.setItem(`mabee3_orders_${id}`, JSON.stringify(orders));

      // Clear cart
      localStorage.removeItem(`mabee3_cart_${id}`);
      window.dispatchEvent(new Event('cart_updated'));
      
      setStep(3);
      setIsSubmitting(false);
    }, 1500);
  };

  if (step === 3) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-sm max-w-md w-full text-center space-y-6">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-10 h-10" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">تم الطلب بنجاح!</h1>
          <p className="text-gray-500">رقم طلبك هو <span className="font-bold text-black">{orderId}</span></p>
          <p className="text-sm text-gray-500">سنتواصل معك قريباً لتأكيد الطلب وترتيب عملية التوصيل.</p>
          
          <div className="pt-6">
            <Link href={`/s/${id}`} className="block w-full py-3 px-4 bg-black text-white rounded-xl font-medium hover:bg-gray-800 transition-colors">
              العودة للمتجر
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <header className="bg-white border-b sticky top-0 z-50">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <Link href={`/s/${id}`} className="flex items-center gap-2 text-gray-600 hover:text-black transition-colors">
              <ArrowRight className="w-5 h-5" />
              <span className="font-medium">العودة</span>
            </Link>
            <h1 className="font-bold text-lg">إتمام الطلب</h1>
            <div className="w-10"></div>
          </div>
        </header>
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="text-center space-y-4">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-10 h-10 text-gray-400" />
            </div>
            <h2 className="text-xl font-bold">السلة فارغة</h2>
            <p className="text-gray-500">لم تقم بإضافة أي منتجات للسلة بعد.</p>
            <Link href={`/s/${id}`} className="inline-block mt-4 py-2 px-6 bg-black text-white rounded-xl font-medium hover:bg-gray-800 transition-colors">
              تصفح المنتجات
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col" dir="rtl">
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href={`/s/${id}`} className="flex items-center gap-2 text-gray-600 hover:text-black transition-colors">
            <ArrowRight className="w-5 h-5" />
            <span className="font-medium">العودة للمتجر</span>
          </Link>
          <h1 className="font-bold text-lg">إتمام الطلب</h1>
          <div className="w-20"></div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-5xl flex-1">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Form Section */}
          <div className="flex-1 space-y-8">
            
            {/* Steps indicator */}
            <div className="flex items-center justify-between mb-8 relative">
              <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-gray-200 -z-10"></div>
              <div className={`flex flex-col items-center gap-2 bg-gray-50 px-2 ${step >= 1 ? 'text-black' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 1 ? 'bg-black text-white' : 'bg-gray-200'}`}>1</div>
                <span className="text-xs font-medium">البيانات</span>
              </div>
              <div className={`flex flex-col items-center gap-2 bg-gray-50 px-2 ${step >= 2 ? 'text-black' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 2 ? 'bg-black text-white' : 'bg-gray-200'}`}>2</div>
                <span className="text-xs font-medium">الشحن والدفع</span>
              </div>
              <div className={`flex flex-col items-center gap-2 bg-gray-50 px-2 ${step >= 3 ? 'text-black' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 3 ? 'bg-black text-white' : 'bg-gray-200'}`}>3</div>
                <span className="text-xs font-medium">تأكيد</span>
              </div>
            </div>

            {step === 1 && (
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <User className="w-5 h-5 text-gray-400" />
                  بيانات التواصل والتوصيل
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">الاسم الكامل *</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all"
                      placeholder="محمد أحمد"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">رقم الهاتف *</label>
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all text-left"
                      dir="ltr"
                      placeholder="05X XXX XXXX"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">المدينة *</label>
                      <input 
                        type="text" 
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all"
                        placeholder="الرياض"
                        required
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">العنوان التفصيلي *</label>
                      <input 
                        type="text" 
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all"
                        placeholder="الحي، الشارع، رقم المبنى"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">ملاحظات إضافية (اختياري)</label>
                    <textarea 
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-black transition-all min-h-[100px] resize-none"
                      placeholder="أي ملاحظات إضافية بخصوص الطلب أو التوصيل"
                    ></textarea>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    if(formData.name && formData.phone && formData.city && formData.address) {
                      setStep(2);
                    } else {
                      alert('يرجى تعبئة جميع الحقول المطلوبة');
                    }
                  }}
                  className="w-full py-4 bg-black text-white rounded-xl font-bold hover:bg-gray-800 transition-colors mt-6"
                >
                  المتابعة للشحن والدفع
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-gray-400" />
                    طريقة الشحن
                  </h2>
                  <div className="border-2 border-black rounded-xl p-4 cursor-pointer relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-2 h-full bg-black"></div>
                    <div className="flex justify-between items-center pr-4">
                      <div>
                        <h3 className="font-bold">توصيل قياسي</h3>
                        <p className="text-sm text-gray-500 mt-1">توصيل خلال 2-4 أيام عمل</p>
                      </div>
                      <span className="font-bold">مجاناً</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-gray-400" />
                    طريقة الدفع
                  </h2>
                  <div className="border-2 border-black rounded-xl p-4 cursor-pointer relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-2 h-full bg-black"></div>
                    <div className="flex items-center gap-3 pr-4">
                      <div className="w-5 h-5 rounded-full border-4 border-black bg-white"></div>
                      <div>
                        <h3 className="font-bold">الدفع عند الاستلام</h3>
                        <p className="text-sm text-gray-500 mt-1">ادفع نقداً عند استلام طلبك</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="border border-gray-200 rounded-xl p-4 cursor-not-allowed opacity-50">
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full border border-gray-300"></div>
                      <div>
                        <h3 className="font-bold">البطاقة الائتمانية (قريباً)</h3>
                        <p className="text-sm text-gray-500 mt-1">مدى، فيزا، ماستركارد</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button 
                    onClick={() => setStep(1)}
                    className="w-1/3 py-4 bg-gray-100 text-black rounded-xl font-bold hover:bg-gray-200 transition-colors"
                  >
                    رجوع
                  </button>
                  <button 
                    onClick={placeOrder}
                    disabled={isSubmitting}
                    className="w-2/3 py-4 bg-black text-white rounded-xl font-bold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>جاري تأكيد الطلب...</>
                    ) : (
                      <>تأكيد الطلب ({total} ر.س)</>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:w-[380px]">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
              <h2 className="text-xl font-bold mb-6">ملخص الطلب</h2>
              
              <div className="space-y-4 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
                {cartItems.map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                      {item.image && (
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-sm line-clamp-2">{item.name}</h3>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-gray-500 text-sm">الكمية: {item.quantity}</span>
                        <span className="font-bold text-sm">{item.price * item.quantity} ر.س</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 mt-6 pt-6 space-y-4">
                <div className="flex justify-between text-gray-600">
                  <span>المجموع الفرعي</span>
                  <span>{total} ر.س</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>الشحن</span>
                  <span className="text-green-600 font-medium">مجاناً</span>
                </div>
                <div className="flex justify-between text-lg font-bold pt-4 border-t border-gray-100">
                  <span>الإجمالي</span>
                  <span>{total} ر.س</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
