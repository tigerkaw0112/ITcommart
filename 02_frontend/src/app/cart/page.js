"use client";
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { Trash2, Plus, Minus, ShoppingCart, ArrowLeft, Package, Truck, Shield, CreditCard, Tag, CheckCircle } from 'lucide-react';

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, checkout, totalPrice } = useCart();
  const { user } = useAuth();

  const vatAmount = totalPrice * 0.07;
  const netTotal = totalPrice * 1.07;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      
      {/* Enhanced Navbar */}
      <nav className="bg-white shadow-lg sticky top-0 z-40 border-b-4 border-red-600">
        <div className="max-w-7xl mx-auto px-4 py-5 flex justify-between items-center gap-4">
          <Link href="/" className="flex items-center gap-3 group">
             <div className="p-2 rounded-full bg-red-50 group-hover:bg-red-100 transition">
               <ArrowLeft className="text-red-600" size={20} />
             </div>
             <img 
               src="https://media.discordapp.net/attachments/939215965252616294/1447312508523380777/unnamed.jpg?ex=69372a4f&is=6935d8cf&hm=fcf8d474439212c8e302281b339b895d08645952a8bc49647f308201b7b037a9&=&format=webp" 
               alt="IT Shop Logo"
               className="h-10 w-auto object-contain"
             />
          </Link>
          
          <div className="flex items-center gap-3 bg-gradient-to-r from-red-600 to-red-500 text-white px-6 py-3 rounded-full shadow-lg">
            <ShoppingCart size={24} />
            <span className="font-black text-lg hidden sm:block">ตะกร้าสินค้า</span>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-10 pb-20">
        
        {cartItems.length === 0 ? (
           <div className="bg-white p-16 rounded-3xl text-center shadow-2xl border-2 border-gray-100">
              <div className="bg-gray-100 w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-8">
                <ShoppingCart size={64} className="text-gray-400" />
              </div>
              <h2 className="text-3xl font-black text-gray-800 mb-4">ตะกร้าสินค้าว่างเปล่า</h2>
              <p className="text-gray-600 mb-8 text-lg">เริ่มต้นเลือกสินค้าคุณภาพจากเราวันนี้</p>
              <Link href="/" className="inline-flex items-center gap-2 bg-gradient-to-r from-red-600 to-red-500 text-white font-bold px-10 py-4 rounded-full hover:from-red-700 hover:to-red-600 transition-all shadow-lg transform hover:scale-105 text-lg">
                เริ่มช้อปปิ้งเลย
              </Link>
           </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Left Side: Product List */}
            <div className="flex-1 space-y-5">
              {/* Header */}
              <div className="bg-white p-6 rounded-2xl shadow-md border-2 border-gray-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Package className="text-red-600" size={28} />
                    <div>
                      <h2 className="text-2xl font-black text-gray-800">รายการสินค้า</h2>
                      <p className="text-sm text-gray-500">{cartItems.length} รายการในตะกร้า</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => cartItems.forEach(item => removeFromCart(item.product_id))}
                    className="text-sm text-gray-500 hover:text-red-600 font-medium underline"
                  >
                    ล้างตะกร้า
                  </button>
                </div>
              </div>

              {/* Product Cards */}
               {cartItems.map((item) => (
                 <div key={item.product_id} className="bg-white p-6 rounded-2xl shadow-lg border-2 border-gray-100 hover:shadow-2xl hover:border-red-200 transition-all duration-300">
                    <div className="flex gap-6 items-center">
                    
                    {/* Product Image */}
                    <div className="w-28 h-28 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl overflow-hidden flex-shrink-0 border-2 border-gray-200 shadow-md">
                        <img 
                            src={item.image_url || "https://via.placeholder.com/150"} 
                            alt={item.name} 
                            className="w-full h-full object-contain p-3 hover:scale-110 transition-transform duration-300"
                        />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-gray-900 line-clamp-2 mb-2 text-base hover:text-red-600 transition cursor-pointer">
                          {item.name}
                        </h3>
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-2xl font-black text-red-600">฿{parseFloat(item.price).toLocaleString()}</span>
                          <span className="text-sm text-gray-400">/ ชิ้น</span>
                        </div>
                        
                        {/* Quantity + Subtotal */}
                        <div className="flex items-center gap-4">
                          {/* Quantity Controls */}
                          <div className="flex items-center gap-2 bg-gray-100 rounded-xl p-1.5">
                              <button 
                                  onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                                  disabled={item.quantity <= 1}
                                  className="w-9 h-9 flex items-center justify-center text-gray-600 hover:bg-white hover:text-red-600 rounded-lg transition-all disabled:opacity-30 disabled:hover:bg-transparent disabled:cursor-not-allowed font-bold shadow-sm"
                              >
                                  <Minus size={18} strokeWidth={3} />
                              </button>
                              <span className="w-12 text-center text-lg font-black text-gray-900">
                                  {item.quantity}
                              </span>
                              <button 
                                  onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                                  className="w-9 h-9 flex items-center justify-center text-gray-600 hover:bg-white hover:text-red-600 rounded-lg transition-all font-bold shadow-sm"
                              >
                                  <Plus size={18} strokeWidth={3} />
                              </button>
                          </div>

                          {/* Subtotal */}
                          <div className="flex-1 text-right">
                            <div className="text-xs text-gray-500 mb-1">รวม</div>
                            <div className="text-xl font-black text-gray-900">
                              ฿{(parseFloat(item.price) * item.quantity).toLocaleString()}
                            </div>
                          </div>
                        </div>
                    </div>

                    {/* Delete Button */}
                    <button 
                        onClick={() => removeFromCart(item.product_id)}
                        className="p-3 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all transform hover:scale-110 self-start"
                        title="ลบสินค้า"
                    >
                        <Trash2 size={22} strokeWidth={2} />
                    </button>
                    </div>
                 </div>
               ))}
            </div>

            {/* Right Side: Order Summary */}
            <div className="lg:w-[420px]">
                <div className="bg-white rounded-3xl shadow-2xl border-2 border-gray-100 sticky top-24 overflow-hidden">
                    
                    {/* Header */}
                    <div className="bg-gradient-to-r from-red-50 to-white p-6 border-b-2 border-gray-100">
                      <h2 className="text-2xl font-black text-gray-800 flex items-center gap-2">
                        <CreditCard className="text-red-600" size={28} />
                        สรุปยอดชำระ
                      </h2>
                    </div>

                    {/* Price Breakdown */}
                    <div className="p-6 space-y-4">
                        
                        <div className="flex justify-between items-center py-3 border-b border-gray-100">
                            <span className="text-gray-600 flex items-center gap-2">
                              <Package size={18} className="text-gray-400" />
                              ราคาสินค้า ({cartItems.length} รายการ)
                            </span>
                            <span className="font-bold text-gray-900">฿{totalPrice.toLocaleString()}</span>
                        </div>
                        
                        <div className="flex justify-between items-center py-3 border-b border-gray-100">
                            <span className="text-gray-600 flex items-center gap-2">
                              <Truck size={18} className="text-gray-400" />
                              ค่าจัดส่ง
                            </span>
                            <span className="font-bold text-green-600 flex items-center gap-1">
                              <CheckCircle size={16} />
                              ฟรี
                            </span>
                        </div>
                        
                        <div className="flex justify-between items-center py-3 border-b border-gray-100">
                            <span className="text-gray-600 flex items-center gap-2">
                              <Tag size={18} className="text-gray-400" />
                              ส่วนลด
                            </span>
                            <span className="font-bold text-gray-900">฿0.00</span>
                        </div>
                        
                        <div className="flex justify-between items-center py-3 border-b-2 border-gray-200">
                            <span className="text-gray-600">ภาษี VAT 7%</span>
                            <span className="font-bold text-gray-900">฿{vatAmount.toFixed(0).toLocaleString()}</span>
                        </div>

                        {/* Total */}
                        <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl p-5 border-2 border-red-100">
                          <div className="flex justify-between items-center mb-1">
                              <span className="font-black text-gray-800 text-xl">ยอดรวมสุทธิ</span>
                              <span className="font-black text-red-600 text-3xl">฿{netTotal.toFixed(0).toLocaleString()}</span>
                          </div>
                          <div className="text-xs text-gray-500 text-right">(รวมภาษีมูลค่าเพิ่ม)</div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="p-6 space-y-3 border-t-2 border-gray-100">
                        <button 
                            onClick={checkout}
                            className="w-full bg-gradient-to-r from-red-600 to-red-500 text-white py-4 rounded-xl font-black hover:from-red-700 hover:to-red-600 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 text-lg flex items-center justify-center gap-2"
                        >
                            <CreditCard size={24} />
                            ดำเนินการชำระเงิน
                        </button>
                        
                        <Link href="/" className="block w-full text-center border-2 border-gray-300 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-50 hover:border-gray-400 transition-all">
                            เลือกซื้อสินค้าต่อ
                        </Link>
                    </div>

                    {/* Trust Badges */}
                    <div className="px-6 pb-6 pt-2 border-t border-gray-100 bg-gray-50">
                      <div className="grid grid-cols-3 gap-3 text-center">
                        <div className="flex flex-col items-center gap-1">
                          <Shield className="text-green-600" size={24} />
                          <span className="text-[10px] text-gray-600 font-medium">ชำระเงิน<br/>ปลอดภัย</span>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                          <Truck className="text-blue-600" size={24} />
                          <span className="text-[10px] text-gray-600 font-medium">จัดส่ง<br/>ฟรี</span>
                        </div>
                        <div className="flex flex-col items-center gap-1">
                          <CheckCircle className="text-purple-600" size={24} />
                          <span className="text-[10px] text-gray-600 font-medium">รับประกัน<br/>คุณภาพ</span>
                        </div>
                      </div>
                    </div>
                </div>
            </div>

          </div>
        )}
      </main>
    </div>
  );
}