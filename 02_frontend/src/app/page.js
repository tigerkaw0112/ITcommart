"use client";
import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import CartSidebar from '@/components/CartSidebar';
import { ShoppingCart, Search, LogOut, Package, ChevronLeft, ChevronRight, Zap, Clock, Star, TrendingUp } from 'lucide-react';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [flashSaleProducts, setFlashSaleProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [search, setSearch] = useState('');
  
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  const { addToCart, setIsCartOpen, cartItems } = useCart();
  const { user, logout } = useAuth();
  
  const flashSaleRef = useRef(null);

  const bannerImages = [
    "https://ihcupload.s3.ap-southeast-1.amazonaws.com/img/slidebanner/1762505535690db33fec482.",
    "https://ihcupload.s3.ap-southeast-1.amazonaws.com/img/slidebanner/1763608696691e887801264.",
    "https://storage.googleapis.com/file-computeandmore/ckeditor_upload/2020/10/05/119230720_3683966128336327_7850481878004319368_o.jpg", 
    "https://dlcdnwebimgs.asus.com/gain/5CF8B1BC-9B83-4CFF-97BD-9C7BDE0A4312/fwebp"
  ];
  const [currentBanner, setCurrentBanner] = useState(0);

  useEffect(() => {
    axios.get('http://localhost:3001/categories').then(res => setCategories(res.data));
    axios.get('http://localhost:3001/flash-sale').then(res => setFlashSaleProducts(res.data));
  }, []);

  useEffect(() => {
    const query = new URLSearchParams();
    if (search) query.append('search', search);
    if (selectedCategory) query.append('category_id', selectedCategory);
    axios.get(`http://localhost:3001/products?${query.toString()}`).then(res => setProducts(res.data));
  }, [search, selectedCategory]);

  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentBanner((prev) => (prev === bannerImages.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(slideInterval);
  }, []);

  const nextBanner = () => setCurrentBanner((prev) => (prev === bannerImages.length - 1 ? 0 : prev + 1));
  const prevBanner = () => setCurrentBanner((prev) => (prev === 0 ? bannerImages.length - 1 : prev - 1));

  useEffect(() => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 2);

    const timer = setInterval(() => {
      const now = new Date();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const scrollFlashSale = (direction) => {
      if (flashSaleRef.current) {
          const scrollAmount = 300;
          flashSaleRef.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
      }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white pb-20">
      {/* Navbar - Modern Design */}
      <nav className="bg-white shadow-lg sticky top-0 z-50 border-b-4 border-red-600">
        <div className="max-w-7xl mx-auto px-4 py-5 flex justify-between items-center gap-4">
          <Link href="/" className="flex-shrink-0 transform hover:scale-105 transition duration-300">
            <img 
              src="https://media.discordapp.net/attachments/939215965252616294/1447312508523380777/unnamed.jpg?ex=69372a4f&is=6935d8cf&hm=fcf8d474439212c8e302281b339b895d08645952a8bc49647f308201b7b037a9&=&format=webp" 
              alt="IT Shop Logo"
              className="h-10 w-auto object-contain"
            />
          </Link>
          
          <div className="flex-1 max-w-2xl relative hidden md:block">
            <input 
              type="text" placeholder="ค้นหาสินค้า Mouse, Keyboard, Monitor..." 
              className="w-full border-2 border-gray-200 rounded-full py-3 px-6 pl-14 bg-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition shadow-md hover:shadow-lg"
              value={search} onChange={(e) => setSearch(e.target.value)}
            />
            <Search className="absolute left-5 top-3.5 text-gray-400" size={22} />
          </div>

          <div className="flex items-center gap-3">
            {user ? (
                <div className="flex items-center gap-3 mr-2">
                    <span className="text-sm font-semibold text-gray-700 hidden sm:block bg-gray-100 px-4 py-2 rounded-full">สวัสดี, {user.username}</span>
                    <Link href="/orders" className="p-2.5 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-full transition-all transform hover:scale-110"><Package size={22} /></Link>
                    <button onClick={logout} className="p-2.5 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-full transition-all transform hover:scale-110"><LogOut size={22} /></button>
                </div>
            ) : (
                <div className="flex items-center gap-2 mr-2">
                    <Link href="/login" className="px-5 py-2.5 text-sm font-bold text-gray-700 hover:text-red-600 transition">เข้าสู่ระบบ</Link>
                    <Link href="/register" className="px-6 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-red-600 to-red-500 rounded-full hover:from-red-700 hover:to-red-600 transition shadow-lg hover:shadow-xl transform hover:scale-105 hidden sm:block">สมัครสมาชิก</Link>
                </div>
            )}
            <button onClick={() => setIsCartOpen(true)} className="relative p-2.5 hover:bg-red-50 rounded-full transition-all transform hover:scale-110">
                <ShoppingCart size={26} className="text-gray-700" />
                {cartItems.length > 0 && <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-600 to-red-500 text-white text-[11px] font-bold rounded-full w-6 h-6 flex items-center justify-center border-2 border-white shadow-lg">{cartItems.length}</span>}
            </button>
          </div>
        </div>
      </nav>

      {/* Banner Slider - Enhanced */}
      <div className="bg-gradient-to-b from-red-50/50 to-transparent py-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl group h-[280px] sm:h-[450px]">
            <img src={bannerImages[currentBanner]} alt="Banner" className="w-full h-full object-cover transition-all duration-700 transform group-hover:scale-105" />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            
            {/* Navigation Buttons */}
            <div className="absolute inset-0 flex justify-between items-center px-6 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <button onClick={prevBanner} className="bg-white/95 text-red-600 p-3 rounded-full hover:bg-white shadow-2xl backdrop-blur-sm transform hover:scale-110 transition-all">
                  <ChevronLeft size={28} strokeWidth={3} />
                </button>
                <button onClick={nextBanner} className="bg-white/95 text-red-600 p-3 rounded-full hover:bg-white shadow-2xl backdrop-blur-sm transform hover:scale-110 transition-all">
                  <ChevronRight size={28} strokeWidth={3} />
                </button>
            </div>
            
            {/* Dots Indicator */}
            <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2">
                {bannerImages.map((_, index) => (
                    <button 
                      key={index} 
                      onClick={() => setCurrentBanner(index)} 
                      className={`h-2 rounded-full transition-all duration-300 ${currentBanner === index ? 'bg-red-600 w-8 shadow-lg' : 'bg-white/80 w-2 hover:bg-white'}`}
                    ></button>
                ))}
            </div>
          </div>
        </div>
      </div>

      {/* Flash Sale Section - Premium Design */}
      {flashSaleProducts.length > 0 && (
          <div className="max-w-7xl mx-auto px-4 mb-12">
            <div className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100 relative overflow-hidden">
                
                {/* Background Decoration */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-red-100 to-transparent rounded-full blur-3xl opacity-30"></div>
                
                {/* Header */}
                <div className="flex flex-col md:flex-row items-center justify-between mb-8 gap-6 relative z-10">
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                        {/* Flash Sale Badge */}
                        <div className="flex items-center gap-3 bg-gradient-to-r from-red-600 via-red-500 to-orange-500 text-white px-6 py-3 rounded-2xl shadow-lg transform hover:scale-105 transition-all">
                            <Zap size={32} fill="currentColor" className="animate-pulse" />
                            <h2 className="text-3xl font-black italic tracking-wide">FLASH SALE</h2>
                        </div>
                        
                        {/* Countdown */}
                        <div className="flex items-center gap-2">
                            <div className="bg-white px-3 py-2 rounded-xl shadow-md border-2 border-red-200 min-w-[48px] text-center transform hover:scale-105 transition">
                                <div className="text-2xl font-black text-red-600">{String(timeLeft.days).padStart(2, '0')}</div>
                                <div className="text-[9px] font-semibold text-gray-500 uppercase">วัน</div>
                            </div>
                            <span className="text-red-400 text-2xl font-bold">:</span>
                            <div className="bg-white px-3 py-2 rounded-xl shadow-md border-2 border-red-200 min-w-[48px] text-center transform hover:scale-105 transition">
                                <div className="text-2xl font-black text-red-600">{String(timeLeft.hours).padStart(2, '0')}</div>
                                <div className="text-[9px] font-semibold text-gray-500 uppercase">ชม</div>
                            </div>
                            <span className="text-red-400 text-2xl font-bold">:</span>
                            <div className="bg-white px-3 py-2 rounded-xl shadow-md border-2 border-red-200 min-w-[48px] text-center transform hover:scale-105 transition">
                                <div className="text-2xl font-black text-red-600">{String(timeLeft.minutes).padStart(2, '0')}</div>
                                <div className="text-[9px] font-semibold text-gray-500 uppercase">นาที</div>
                            </div>
                            <span className="text-red-400 text-2xl font-bold">:</span>
                            <div className="bg-gradient-to-br from-red-600 to-red-500 px-3 py-2 rounded-xl shadow-lg min-w-[48px] text-center transform hover:scale-105 transition animate-pulse">
                                <div className="text-2xl font-black text-white">{String(timeLeft.seconds).padStart(2, '0')}</div>
                                <div className="text-[9px] font-semibold text-red-100 uppercase">วินาที</div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Navigation */}
                    <div className="flex gap-3 items-center">
                         <button onClick={() => scrollFlashSale('left')} className="p-2.5 rounded-full bg-gray-100 hover:bg-red-50 hover:text-red-600 transition-all shadow-md transform hover:scale-110">
                           <ChevronLeft size={20} strokeWidth={2.5} />
                         </button>
                         <button onClick={() => scrollFlashSale('right')} className="p-2.5 rounded-full bg-gray-100 hover:bg-red-50 hover:text-red-600 transition-all shadow-md transform hover:scale-110">
                           <ChevronRight size={20} strokeWidth={2.5} />
                         </button>
                        <Link href="/" className="text-sm font-bold text-gray-600 hover:text-red-600 flex items-center gap-1 px-4 py-2 hover:bg-red-50 rounded-full transition-all">
                          ดูทั้งหมด <ChevronRight size={18} />
                        </Link>
                    </div>
                </div>

                {/* Products Slider */}
                <div 
                    ref={flashSaleRef}
                    className="flex gap-5 overflow-x-auto pb-4 scroll-smooth scrollbar-hide"
                    style={{ scrollbarWidth: 'none' }}
                >
                    {flashSaleProducts.map((product) => (
                        <div key={product.id} className="min-w-[240px] max-w-[240px] bg-white rounded-2xl border-2 border-gray-100 overflow-hidden hover:shadow-2xl hover:border-red-200 transition-all duration-300 relative flex flex-col group transform hover:-translate-y-2">
                            
                            {/* Discount Badge */}
                            <div className="absolute top-3 left-3 bg-gradient-to-r from-red-600 to-red-500 text-white text-xs font-black w-12 h-12 flex items-center justify-center rounded-full z-10 shadow-xl animate-pulse">
                                -{product.discount_percent}%
                            </div>

                            {/* Product Image */}
                            <Link href={`/products/${product.id}`} className="relative h-48 p-5 bg-gradient-to-b from-gray-50 to-white flex items-center justify-center overflow-hidden">
                                <img 
                                    src={product.image_url || "https://via.placeholder.com/200"} 
                                    alt={product.name} 
                                    className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-500"
                                />
                            </Link>

                            {/* Product Info */}
                            <div className="p-4 flex-1 flex flex-col bg-white">
                                <Link href={`/products/${product.id}`} className="mb-3">
                                    <h3 className="text-sm font-bold text-gray-800 line-clamp-2 hover:text-red-600 transition leading-tight">
                                        {product.name}
                                    </h3>
                                </Link>

                                <div className="mt-auto space-y-2">
                                    {/* Time Left Badge */}
                                    <div className="bg-gradient-to-r from-red-600 to-red-500 text-white text-[11px] text-center py-1.5 rounded-full font-bold flex items-center justify-center gap-1 shadow-md">
                                        <Clock size={12} />
                                        เหลือเวลาอีก 2D 14:20:05
                                    </div>

                                    {/* Price */}
                                    <div className="flex items-end justify-between">
                                        <div>
                                            <div className="text-xl font-black text-red-600">฿{parseFloat(product.price).toLocaleString()}</div>
                                            <div className="text-xs text-gray-400 line-through font-medium">฿{parseInt(product.original_price).toLocaleString()}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
          </div>
      )}

      {/* Main Products Section */}
      <main className="max-w-7xl mx-auto px-4 py-10">
          {/* Category Filter */}
          <div className="flex gap-3 overflow-x-auto pb-8 scrollbar-hide">
              <button 
                onClick={() => setSelectedCategory('')} 
                className={`px-8 py-3 rounded-full whitespace-nowrap text-sm font-bold transition-all transform hover:scale-105 ${
                  selectedCategory === '' 
                    ? 'bg-gradient-to-r from-red-600 to-red-500 text-white shadow-lg shadow-red-200' 
                    : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-red-600 hover:text-red-600 shadow-md'
                }`}
              >
                สินค้าทั้งหมด
              </button>
              {categories.map(cat => (
                  <button 
                    key={cat.id} 
                    onClick={() => setSelectedCategory(cat.id)} 
                    className={`px-8 py-3 rounded-full whitespace-nowrap text-sm font-bold transition-all transform hover:scale-105 ${
                      selectedCategory === cat.id 
                        ? 'bg-gradient-to-r from-red-600 to-red-500 text-white shadow-lg shadow-red-200' 
                        : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-red-600 hover:text-red-600 shadow-md'
                    }`}
                  >
                    {cat.name}
                  </button>
              ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {products.length > 0 ? products.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl border-2 border-gray-100 shadow-md hover:shadow-2xl hover:border-red-200 transition-all duration-300 overflow-hidden group flex flex-col transform hover:-translate-y-2">
                
                {/* Product Image */}
                <Link href={`/products/${product.id}`} className="relative pt-[100%] bg-gradient-to-b from-gray-50 to-white overflow-hidden">
                  <img 
                    src={product.image_url || "https://via.placeholder.com/300?text=No+Image"} 
                    alt={product.name} 
                    className="absolute inset-0 w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500" 
                  />
                </Link>
                
                {/* Product Info */}
                <div className="p-4 flex-1 flex flex-col">
                  <Link href={`/products/${product.id}`}>
                    <h3 className="text-sm font-bold text-gray-800 line-clamp-2 mb-3 group-hover:text-red-600 transition min-h-[40px] leading-tight">
                      {product.name}
                    </h3>
                  </Link>
                  
                  <div className="mt-auto flex items-end justify-between">
                    <div>
                      <span className="text-xs text-gray-400 line-through font-medium">฿{(product.price * 1.1).toLocaleString()}</span>
                      <div className="text-lg font-black text-red-600">฿{parseFloat(product.price).toLocaleString()}</div>
                    </div>
                    <button 
                      onClick={() => addToCart(product.id)} 
                      className="bg-red-100 text-red-600 p-2.5 rounded-xl hover:bg-gradient-to-r hover:from-red-600 hover:to-red-500 hover:text-white transition-all shadow-md transform hover:scale-110"
                    >
                      <ShoppingCart size={18} />
                    </button>
                  </div>
                </div>
              </div>
            )) : (
              <div className="col-span-full text-center py-20">
                <div className="text-gray-400 text-6xl mb-4">📦</div>
                <div className="text-xl font-bold text-gray-600">ไม่พบสินค้าในหมวดหมู่นี้</div>
                <p className="text-gray-500 mt-2">ลองเลือกหมวดหมู่อื่นหรือค้นหาสินค้าที่ต้องการ</p>
              </div>
            )}
          </div>
      </main>

      <CartSidebar />
    </div>
  );
}