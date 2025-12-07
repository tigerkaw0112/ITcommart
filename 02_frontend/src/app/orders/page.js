"use client";
import { useState, useEffect } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext'; 
import { Package, Clock, CheckCircle, AlertCircle, ArrowLeft, ShoppingBag, Calendar, CreditCard, Truck, ChevronRight } from 'lucide-react';

export default function OrderHistory() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState('all');

  useEffect(() => {
    if (user && user.id) {
        setLoading(true);
        axios.get(`http://localhost:3001/orders/${user.id}`)
        .then(res => {
            // บังคับให้ทุก order เป็นสถานะ paid
            const paidOrders = res.data.map(order => ({
                ...order,
                status: 'paid'
            }));
            setOrders(paidOrders);
            setLoading(false);
        })
        .catch(err => {
            console.error(err);
            setLoading(false);
        });
    } else {
        setLoading(false);
    }
  }, [user]);

  // Filter orders by status
  const filteredOrders = selectedStatus === 'all' 
    ? orders 
    : orders.filter(order => order.status === selectedStatus);

  // กรณี: ยังไม่ได้ล็อกอิน
  if (!user) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-red-50 to-white px-4">
            <div className="bg-white p-10 rounded-3xl shadow-2xl text-center max-w-md w-full border border-gray-100">
                <div className="bg-red-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <AlertCircle className="w-10 h-10 text-red-600" />
                </div>
                <h2 className="text-2xl font-black text-gray-800 mb-3">กรุณาเข้าสู่ระบบ</h2>
                <p className="text-gray-600 mb-8 leading-relaxed">คุณต้องเข้าสู่ระบบก่อนเพื่อดูประวัติการสั่งซื้อของคุณ</p>
                <Link href="/login" className="block w-full bg-gradient-to-r from-red-600 to-red-500 text-white font-bold py-4 rounded-full hover:from-red-700 hover:to-red-600 transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
                    เข้าสู่ระบบเลย
                </Link>
                <Link href="/" className="block mt-4 text-gray-600 hover:text-red-600 font-medium text-sm transition">
                    กลับหน้าแรก
                </Link>
            </div>
        </div>
      );
  }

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
            <Package className="animate-bounce" size={24} />
            <span className="font-black text-lg hidden sm:block">ประวัติการสั่งซื้อ</span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-10 pb-20">
        
        {/* Page Header with Stats */}
        <div className="mb-8">
          <h1 className="text-3xl font-black text-gray-800 mb-2">คำสั่งซื้อของฉัน</h1>
          <p className="text-gray-600">จัดการและติดตามคำสั่งซื้อของคุณได้ที่นี่</p>
        </div>

        {/* Status Filter Tabs */}
        <div className="bg-white rounded-2xl shadow-lg p-2 mb-8 border border-gray-100">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            <button
              onClick={() => setSelectedStatus('all')}
              className={`px-6 py-3 rounded-xl font-bold text-sm whitespace-nowrap transition-all ${
                selectedStatus === 'all'
                  ? 'bg-gradient-to-r from-red-600 to-red-500 text-white shadow-md'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              ทั้งหมด {orders.length > 0 && `(${orders.length})`}
            </button>
            <button
              onClick={() => setSelectedStatus('paid')}
              className={`px-6 py-3 rounded-xl font-bold text-sm whitespace-nowrap transition-all flex items-center gap-2 ${
                selectedStatus === 'paid'
                  ? 'bg-gradient-to-r from-green-500 to-green-400 text-white shadow-md'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <CheckCircle size={16} />
              ชำระแล้ว
            </button>
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
            <div className="text-center py-20">
              <div className="inline-block w-16 h-16 border-4 border-red-200 border-t-red-600 rounded-full animate-spin mb-4"></div>
              <p className="text-gray-600 font-medium">กำลังโหลดข้อมูล...</p>
            </div>
        ) : (
            <div className="space-y-6">
            {filteredOrders.length === 0 ? (
                // กรณี: ไม่มีคำสั่งซื้อ
                <div className="text-center py-20 bg-white rounded-3xl shadow-lg border-2 border-gray-100">
                    <div className="bg-gray-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                        <ShoppingBag className="w-12 h-12 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                        {selectedStatus === 'all' ? 'คุณยังไม่มีคำสั่งซื้อ' : 'ไม่พบคำสั่งซื้อในสถานะนี้'}
                    </h3>
                    <p className="text-gray-500 mb-6">เริ่มต้นช้อปปิ้งสินค้าคุณภาพกับเราวันนี้</p>
                    <Link href="/" className="inline-flex items-center gap-2 bg-gradient-to-r from-red-600 to-red-500 text-white font-bold px-8 py-3 rounded-full hover:from-red-700 hover:to-red-600 transition-all shadow-lg transform hover:scale-105">
                        เริ่มช้อปปิ้งเลย
                        <ChevronRight size={20} />
                    </Link>
                </div>
            ) : (
                // กรณี: มีคำสั่งซื้อ
                filteredOrders.map((order) => (
                <div key={order.id} className="bg-white rounded-2xl shadow-lg border-2 border-gray-100 overflow-hidden hover:shadow-2xl hover:border-red-200 transition-all duration-300">
                
                {/* Order Header - Enhanced Design */}
                <div className="bg-gradient-to-r from-gray-50 to-white px-6 py-5 border-b-2 border-gray-100">
                    <div className="flex flex-wrap justify-between items-center gap-4">
                        {/* Order Number */}
                        <div className="flex items-center gap-3">
                            <div className="bg-red-100 p-3 rounded-xl">
                                <Package className="text-red-600" size={24} />
                            </div>
                            <div>
                                <div className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-1">หมายเลขคำสั่งซื้อ</div>
                                <div className="font-black text-lg text-gray-900">#{order.id.toString().padStart(6, '0')}</div>
                            </div>
                        </div>

                        {/* Order Date */}
                        <div className="flex items-center gap-2">
                            <Calendar className="text-gray-400" size={18} />
                            <div>
                                <div className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-1">วันที่สั่งซื้อ</div>
                                <div className="text-gray-900 font-medium text-sm">
                                    {new Date(order.created_at).toLocaleDateString('th-TH', {
                                        year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit'
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Status Badge */}
                        <div>
                            <div className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-2">สถานะ</div>
                            <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold shadow-md ${
                                order.status === 'pending' ? 'bg-gradient-to-r from-yellow-400 to-yellow-300 text-yellow-900' : 
                                order.status === 'paid' ? 'bg-gradient-to-r from-green-500 to-green-400 text-white' : 
                                'bg-gradient-to-r from-gray-400 to-gray-300 text-gray-900'
                            }`}>
                                {order.status === 'pending' && <Clock size={16} />}
                                {order.status === 'paid' && <CheckCircle size={16} />}
                                {order.status === 'pending' ? 'รอชำระเงิน' : order.status === 'paid' ? 'ชำระแล้ว' : order.status.toUpperCase()}
                            </span>
                        </div>

                        {/* Total Price */}
                        <div className="text-right">
                            <div className="text-xs text-gray-500 uppercase tracking-wider font-bold mb-1">ยอดรวมสุทธิ</div>
                            <div className="text-2xl font-black text-red-600 flex items-center gap-1">
                                <CreditCard size={20} />
                                ฿{parseFloat(order.total_price).toLocaleString()}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Order Items - Enhanced Design */}
                <div className="p-6">
                    <div className="space-y-4">
                        {order.items && order.items.map((item, index) => (
                            <div key={index} className="flex gap-4 items-center border-b-2 border-gray-50 last:border-0 pb-4 last:pb-0 hover:bg-gray-50 p-3 rounded-xl transition-all">
                                {/* Product Image */}
                                <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-50 rounded-xl border-2 border-gray-200 overflow-hidden flex-shrink-0 shadow-md">
                                    <img 
                                        src={item.image || "https://via.placeholder.com/150"} 
                                        alt={item.name}
                                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-300" 
                                    />
                                </div>

                                {/* Product Info */}
                                <div className="flex-1 min-w-0">
                                    <div className="font-bold text-gray-900 line-clamp-2 mb-1 hover:text-red-600 transition cursor-pointer">
                                        {item.name}
                                    </div>
                                    <div className="flex items-center gap-4 text-sm text-gray-600">
                                        <span className="bg-gray-100 px-3 py-1 rounded-full font-medium">
                                            จำนวน: <span className="font-bold text-gray-900">{item.quantity}</span> ชิ้น
                                        </span>
                                        <span className="text-gray-400">×</span>
                                        <span className="font-medium">฿{parseFloat(item.price).toLocaleString()}</span>
                                    </div>
                                </div>

                                {/* Item Total */}
                                <div className="text-right">
                                    <div className="text-sm text-gray-500 mb-1">รวม</div>
                                    <div className="font-black text-lg text-gray-900 whitespace-nowrap">
                                        ฿{(parseFloat(item.price) * item.quantity).toLocaleString()}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Order Actions - แสดงเฉพาะสถานะชำระแล้ว */}
                    <div className="mt-6 pt-6 border-t-2 border-gray-100">
                        <div className="flex items-center justify-between bg-green-50 border-2 border-green-200 rounded-xl p-4">
                            <div className="flex items-center gap-3">
                                <Truck className="text-green-600" size={24} />
                                <div>
                                    <div className="font-bold text-green-800">กำลังจัดเตรียมสินค้า</div>
                                    <div className="text-sm text-green-600">คำสั่งซื้อของคุณกำลังดำเนินการ</div>
                                </div>
                            </div>
                            <button className="bg-white border-2 border-green-600 text-green-600 font-bold px-6 py-2 rounded-lg hover:bg-green-600 hover:text-white transition-all">
                                ติดตามพัสดุ
                            </button>
                        </div>
                    </div>
                </div>

                </div>
            )))}
            </div>
        )}

      </div>
    </div>
  );
}