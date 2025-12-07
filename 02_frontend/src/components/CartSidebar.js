"use client";
import { useCart } from "@/context/CartContext";
import { X, Trash2, ShoppingBag, CreditCard, Package, Plus, Minus } from "lucide-react";
import Link from 'next/link';

export default function CartSidebar() {
  const { isCartOpen, setIsCartOpen, cartItems, totalPrice, checkout, updateQuantity, removeFromCart } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Background Overlay with Blur */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={() => setIsCartOpen(false)}
      ></div>

      {/* Sidebar */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-slide-in">
        
        {/* Header - Enhanced */}
        <div className="p-6 border-b-2 border-gray-100 bg-gradient-to-r from-red-50 to-white">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-red-600 to-red-500 p-3 rounded-xl shadow-lg">
                <ShoppingBag className="text-white" size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-black text-gray-800">ตะกร้าสินค้า</h2>
                <p className="text-sm text-gray-500">
                  {cartItems.length > 0 ? `${cartItems.length} รายการ` : 'ว่างเปล่า'}
                </p>
              </div>
            </div>
            <button 
              onClick={() => setIsCartOpen(false)} 
              className="p-2.5 hover:bg-red-50 rounded-full transition-all transform hover:scale-110 text-gray-600 hover:text-red-600"
            >
              <X size={26} strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
          {cartItems.length === 0 ? (
            <div className="text-center py-20">
              <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingBag className="text-gray-400" size={48} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">ตะกร้าว่างเปล่า</h3>
              <p className="text-gray-500 mb-6">เริ่มต้นเลือกสินค้าที่คุณชอบกันเลย</p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-red-600 to-red-500 text-white font-bold px-8 py-3 rounded-full hover:from-red-700 hover:to-red-600 transition-all shadow-lg transform hover:scale-105"
              >
                เริ่มช้อปปิ้ง
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl shadow-md border-2 border-gray-100 p-4 hover:shadow-xl hover:border-red-200 transition-all duration-300">
                <div className="flex gap-4">
                  {/* Product Image */}
                  <div className="w-24 h-24 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl overflow-hidden flex-shrink-0 border-2 border-gray-200 shadow-sm">
                    <img 
                      src={item.image_url || "https://via.placeholder.com/150"} 
                      alt={item.name} 
                      className="w-full h-full object-contain p-2 hover:scale-110 transition-transform duration-300" 
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 line-clamp-2 mb-2 text-sm leading-tight hover:text-red-600 transition cursor-pointer">
                      {item.name}
                    </h3>
                    <div className="text-xl font-black text-red-600 mb-3">
                      ฿{parseFloat(item.price).toLocaleString()}
                    </div>
                    
                    {/* Quantity Controls + Delete Button */}
                    <div className="flex justify-between items-center">
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
                        <button 
                          onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-white hover:text-red-600 rounded-md transition-all disabled:opacity-30 disabled:hover:bg-transparent disabled:cursor-not-allowed font-bold shadow-sm"
                          disabled={item.quantity <= 1}
                        >
                          <Minus size={16} strokeWidth={3} />
                        </button>
                        
                        <span className="w-10 text-center text-base font-black text-gray-900">
                          {item.quantity}
                        </span>
                        
                        <button 
                          onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-white hover:text-red-600 rounded-md transition-all font-bold shadow-sm"
                        >
                          <Plus size={16} strokeWidth={3} />
                        </button>
                      </div>

                      {/* Delete Button */}
                      <button 
                        onClick={() => removeFromCart(item.product_id)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all transform hover:scale-110"
                        title="ลบสินค้า"
                      >
                        <Trash2 size={20} strokeWidth={2} />
                      </button>
                    </div>

                    {/* Item Subtotal */}
                    <div className="mt-2 pt-2 border-t border-gray-100 flex justify-between items-center">
                      <span className="text-xs text-gray-500 font-medium">รวม</span>
                      <span className="text-base font-black text-gray-900">
                        ฿{(parseFloat(item.price) * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer - Enhanced */}
        {cartItems.length > 0 && (
          <div className="p-6 bg-white border-t-4 border-gray-100 shadow-2xl">
            {/* Price Summary */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between items-center text-gray-600">
                <span className="flex items-center gap-2">
                  <Package size={16} />
                  ราคาสินค้า
                </span>
                <span className="font-bold">฿{totalPrice.toLocaleString()}</span>
              </div>
              
              <div className="flex justify-between items-center text-gray-600">
                <span>VAT 7%</span>
                <span className="font-bold">฿{(totalPrice * 0.07).toFixed(0).toLocaleString()}</span>
              </div>
              
              <div className="pt-3 border-t-2 border-gray-200"></div>
              
              <div className="flex justify-between items-center text-2xl font-black text-gray-900">
                <span>ยอดรวมสุทธิ</span>
                <span className="text-red-600">฿{(totalPrice * 1.07).toFixed(0).toLocaleString()}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Link 
                href="/cart"
                onClick={() => setIsCartOpen(false)}
                className="flex items-center justify-center gap-3 w-full bg-gradient-to-r from-red-600 to-red-500 text-white py-4 rounded-xl font-black hover:from-red-700 hover:to-red-600 transition-all shadow-lg hover:shadow-xl transform hover:scale-105 text-lg"
              >
                <CreditCard size={24} />
                ดำเนินการชำระเงิน
              </Link>
              
              <button
                onClick={() => setIsCartOpen(false)}
                className="w-full border-2 border-gray-300 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-50 hover:border-gray-400 transition-all"
              >
                เลือกสินค้าต่อ
              </button>
            </div>

            {/* Trust Badge */}
            <div className="mt-4 pt-4 border-t border-gray-200 text-center">
              <p className="text-xs text-gray-500 flex items-center justify-center gap-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                ชำระเงินปลอดภัย SSL Encryption
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}