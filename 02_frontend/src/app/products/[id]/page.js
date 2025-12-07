"use client";
import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useCart } from '@/context/CartContext';
import CartSidebar from '@/components/CartSidebar';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ShoppingCart, ChevronLeft, ChevronRight, ArrowLeft, Package, Truck, Shield, Star, CheckCircle, AlertCircle, Zap } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  const scrollContainerRef = useRef(null);

  useEffect(() => {
    if(id) {
        setLoading(true);
        axios.get(`http://localhost:3001/products/${id}`)
        .then(res => {
            const currentProduct = res.data;
            setProduct(currentProduct);

            if (currentProduct.category_id) {
                axios.get(`http://localhost:3001/products?category_id=${currentProduct.category_id}`)
                .then(relatedRes => {
                    const related = relatedRes.data
                        .filter(p => p.id !== currentProduct.id)
                        .slice(0, 10); 
                    setRelatedProducts(related);
                });
            }
            setLoading(false);
        })
        .catch(err => {
            console.error(err);
            setLoading(false);
        });
    }
  }, [id]);

  const scroll = (direction) => {
    const container = scrollContainerRef.current;
    if (container) {
        const scrollAmount = 300;
        container.scrollBy({ 
            left: direction === 'left' ? -scrollAmount : scrollAmount, 
            behavior: 'smooth' 
        });
    }
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product.id);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-red-200 border-t-red-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">กำลังโหลดข้อมูล...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600 font-medium text-lg">ไม่พบสินค้า</p>
          <Link href="/" className="text-red-600 hover:underline mt-2 inline-block">กลับหน้าแรก</Link>
        </div>
      </div>
    );
  }

  let specs = {};
  try {
      specs = typeof product.specifications === 'string' 
          ? JSON.parse(product.specifications) 
          : product.specifications || {};
  } catch (e) {
      console.error("Spec Error", e);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        
        {/* Back Button */}
        <button 
            onClick={() => router.back()} 
            className="flex items-center gap-3 text-gray-600 hover:text-red-600 font-bold mb-8 transition-all group"
        >
            <div className="p-2.5 bg-white rounded-full shadow-md border-2 border-gray-200 group-hover:border-red-500 group-hover:bg-red-50 transition-all transform group-hover:scale-110">
                <ArrowLeft size={22} strokeWidth={2.5} />
            </div>
            <span className="text-lg">ย้อนกลับ</span>
        </button>

        {/* Main Product Section */}
        <div className="bg-white rounded-3xl shadow-2xl border-2 border-gray-100 overflow-hidden mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 p-8 lg:p-12">
            
            {/* Product Image */}
            <div className="relative">
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 border-2 border-gray-200 relative overflow-hidden group aspect-square flex items-center justify-center">
                 <img 
                    src={product.image_url || "https://via.placeholder.com/300?text=No+Image"} 
                    alt={product.name}
                    className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-700"
                 />
                 
                 {/* Badge */}
                 <div className="absolute top-4 left-4 bg-gradient-to-r from-red-600 to-red-500 text-white px-4 py-2 rounded-full text-sm font-black shadow-lg flex items-center gap-2">
                   <Zap size={16} fill="currentColor" />
                   HOT
                 </div>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-3 mt-6">
                <div className="bg-green-50 border-2 border-green-200 rounded-xl p-3 text-center">
                  <Shield className="text-green-600 mx-auto mb-1" size={24} />
                  <p className="text-xs font-bold text-green-700">รับประกัน<br/>ศูนย์ไทย</p>
                </div>
                <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-3 text-center">
                  <Truck className="text-blue-600 mx-auto mb-1" size={24} />
                  <p className="text-xs font-bold text-blue-700">จัดส่ง<br/>ฟรี</p>
                </div>
                <div className="bg-purple-50 border-2 border-purple-200 rounded-xl p-3 text-center">
                  <Package className="text-purple-600 mx-auto mb-1" size={24} />
                  <p className="text-xs font-bold text-purple-700">ของแท้<br/>100%</p>
                </div>
              </div>
            </div>

            {/* Product Details */}
            <div className="flex flex-col">
                <h1 className="text-4xl font-black text-gray-900 mb-4 leading-tight">{product.name}</h1>
                
                {/* Rating */}
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} size={20} className="text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <span className="text-gray-600 font-medium">(128 รีวิว)</span>
                </div>

                {/* Price */}
                <div className="bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-200 rounded-2xl p-6 mb-6">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="text-sm text-gray-500 line-through">฿{(product.price * 1.2).toLocaleString()}</span>
                    <span className="bg-red-600 text-white text-xs font-black px-2 py-1 rounded-full">-17%</span>
                  </div>
                  <div className="text-5xl text-red-600 font-black">฿{parseFloat(product.price).toLocaleString()}</div>
                  <p className="text-sm text-gray-600 mt-2">รวมภาษีมูลค่าเพิ่มแล้ว</p>
                </div>

                {/* Stock Status */}
                {product.stock > 0 ? (
                    <div className="flex items-center gap-2 bg-green-50 border-2 border-green-200 text-green-700 px-4 py-3 rounded-xl mb-6 font-bold">
                      <CheckCircle size={20} />
                      พร้อมส่ง • มีสินค้า {product.stock} ชิ้น
                    </div>
                ) : (
                    <div className="flex items-center gap-2 bg-red-50 border-2 border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6 font-bold">
                      <AlertCircle size={20} />
                      สินค้าหมด
                    </div>
                )}
                
                {/* Description */}
                <div className="mb-8">
                  <h3 className="font-black text-gray-800 mb-3 text-lg">รายละเอียดสินค้า</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {product.description || "สินค้าคุณภาพสูง รับประกันศูนย์ไทย พร้อมจัดส่งฟรีทั่วประเทศ"}
                  </p>
                </div>

                {/* Quantity Selector */}
                <div className="mb-8">
                  <h3 className="font-black text-gray-800 mb-3 text-lg">จำนวน</h3>
                  <div className="flex items-center gap-3 bg-gray-100 rounded-xl p-2 w-fit">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 flex items-center justify-center bg-white text-gray-600 hover:text-red-600 rounded-lg transition-all font-bold shadow-sm hover:shadow-md disabled:opacity-30"
                      disabled={quantity <= 1}
                    >
                      -
                    </button>
                    <span className="w-16 text-center text-2xl font-black text-gray-900">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 flex items-center justify-center bg-white text-gray-600 hover:text-red-600 rounded-lg transition-all font-bold shadow-sm hover:shadow-md"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 mt-auto">
                    <button 
                        onClick={handleAddToCart}
                        disabled={product.stock === 0}
                        className="flex-1 bg-gradient-to-r from-red-600 to-red-500 text-white py-5 rounded-xl font-black hover:from-red-700 hover:to-red-600 shadow-lg hover:shadow-xl transition-all text-xl flex justify-center items-center gap-3 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                        <ShoppingCart size={28} />
                        เพิ่มลงตะกร้า
                    </button>
                </div>
            </div>
          </div>

          {/* Specifications */}
          <div className="border-t-4 border-gray-100 p-8 lg:p-12 bg-gray-50">
            <h2 className="text-2xl font-black text-gray-800 mb-6 flex items-center gap-2">
              <Package className="text-red-600" size={28} />
              ข้อมูลจำเพาะ (Specifications)
            </h2>
            <div className="bg-white rounded-2xl overflow-hidden border-2 border-gray-200 shadow-lg">
              <table className="w-full text-sm">
                <tbody>
                  {specs && Object.entries(specs).length > 0 ? (
                    Object.entries(specs).map(([key, value], index) => (
                      <tr key={key} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                        <td className="px-6 py-4 font-bold text-gray-700 capitalize border-b-2 border-gray-100 w-1/3">
                          {key.replace(/_/g, ' ')}
                        </td>
                        <td className="px-6 py-4 text-gray-800 border-b-2 border-gray-100 font-medium">
                          {value}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="2" className="px-6 py-8 text-center text-gray-500">ไม่มีข้อมูลจำเพาะ</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
            <div className="relative">
                <div className="flex justify-between items-center mb-8">
                    <div>
                      <h2 className="text-3xl font-black text-gray-800 mb-2">สินค้าที่เกี่ยวข้อง</h2>
                      <p className="text-gray-600">จากหมวดหมู่เดียวกัน</p>
                    </div>
                    
                    <div className="flex gap-3">
                        <button 
                            onClick={() => scroll('left')}
                            className="p-3 rounded-full bg-white border-2 border-gray-200 hover:border-red-500 hover:bg-red-50 shadow-md transition-all transform hover:scale-110"
                        >
                            <ChevronLeft size={22} className="text-gray-600" strokeWidth={2.5} />
                        </button>
                        <button 
                            onClick={() => scroll('right')}
                            className="p-3 rounded-full bg-white border-2 border-gray-200 hover:border-red-500 hover:bg-red-50 shadow-md transition-all transform hover:scale-110"
                        >
                            <ChevronRight size={22} className="text-gray-600" strokeWidth={2.5} />
                        </button>
                    </div>
                </div>
                
                <div 
                    ref={scrollContainerRef}
                    className="flex gap-6 overflow-x-auto pb-8 scroll-smooth snap-x snap-mandatory scrollbar-hide"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {relatedProducts.map((relProduct) => (
                        <div 
                            key={relProduct.id} 
                            className="min-w-[280px] max-w-[280px] bg-white rounded-2xl border-2 border-gray-100 shadow-lg hover:shadow-2xl hover:border-red-200 transition-all duration-300 overflow-hidden group flex flex-col snap-start transform hover:-translate-y-2"
                        >
                            <Link href={`/products/${relProduct.id}`} className="relative h-56 bg-gradient-to-br from-gray-50 to-gray-100 p-6 overflow-hidden block">
                                <img 
                                    src={relProduct.image_url || "https://via.placeholder.com/300?text=No+Image"} 
                                    alt={relProduct.name}
                                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                                />
                            </Link>
                            
                            <div className="p-5 flex-1 flex flex-col">
                                <Link href={`/products/${relProduct.id}`}>
                                    <h3 className="text-sm font-bold text-gray-900 line-clamp-2 mb-3 group-hover:text-red-600 transition min-h-[40px] leading-tight">
                                        {relProduct.name}
                                    </h3>
                                </Link>
                                
                                <div className="mt-auto">
                                    <div className="text-2xl font-black text-red-600 mb-4">
                                      ฿{parseFloat(relProduct.price).toLocaleString()}
                                    </div>
                                    <button 
                                        onClick={() => addToCart(relProduct.id)}
                                        className="w-full bg-gray-100 text-gray-800 py-3 rounded-xl text-sm font-bold hover:bg-gradient-to-r hover:from-red-600 hover:to-red-500 hover:text-white transition-all shadow-md hover:shadow-lg transform hover:scale-105 flex items-center justify-center gap-2"
                                    >
                                        <ShoppingCart size={18} />
                                        ใส่ตะกร้า
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        )}

      </div>
      <CartSidebar />
    </div>
  );
}