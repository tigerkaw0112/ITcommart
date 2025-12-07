// src/app/admin/page.js
"use client";
import { useState, useEffect } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { Plus, Edit, Trash2, Package, Search } from 'lucide-react';

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');

  // ฟังก์ชันดึงสินค้า
  const fetchProducts = async () => {
    try {
        const res = await axios.get(`http://localhost:3001/products?search=${search}`);
        setProducts(res.data);
    } catch (error) {
        console.error(error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [search]);

  // ฟังก์ชันลบสินค้า
  const handleDelete = async (id) => {
    if (!confirm("คุณแน่ใจหรือไม่ที่จะลบสินค้านี้?")) return;

    try {
        await axios.delete(`http://localhost:3001/products/${id}`);
        fetchProducts(); // ดึงข้อมูลใหม่หลังลบเสร็จ
    } catch (error) {
        alert("ลบสินค้าไม่สำเร็จ");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
            <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                <Package className="text-red-600" /> จัดการสินค้า (Admin)
            </h1>
            
            <div className="flex gap-3 w-full md:w-auto">
                <div className="relative flex-1 md:w-64">
                    <input 
                        type="text" 
                        placeholder="ค้นหาสินค้า..." 
                        className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                </div>
                
                <Link href="/admin/add" className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold hover:bg-red-700 flex items-center gap-2 whitespace-nowrap shadow-md shadow-red-200">
                    <Plus size={20} /> เพิ่มสินค้า
                </Link>
            </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
                            <th className="py-3 px-6 text-left">รูปภาพ</th>
                            <th className="py-3 px-6 text-left">ชื่อสินค้า</th>
                            <th className="py-3 px-6 text-center">ราคา</th>
                            <th className="py-3 px-6 text-center">สต็อก</th>
                            <th className="py-3 px-6 text-center">จัดการ</th>
                        </tr>
                    </thead>
                    <tbody className="text-gray-600 text-sm font-light">
                        {products.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="py-10 text-center text-gray-400">ไม่พบสินค้า</td>
                            </tr>
                        ) : products.map((product) => (
                            <tr key={product.id} className="border-b border-gray-200 hover:bg-gray-50">
                                <td className="py-3 px-6 text-left">
                                    <div className="w-12 h-12 rounded overflow-hidden border">
                                        <img src={product.image_url || "https://via.placeholder.com/50"} alt={product.name} className="w-full h-full object-cover" />
                                    </div>
                                </td>
                                <td className="py-3 px-6 text-left font-medium text-gray-800">
                                    {product.name}
                                </td>
                                <td className="py-3 px-6 text-center font-bold text-red-600">
                                    ฿{parseFloat(product.price).toLocaleString()}
                                </td>
                                <td className="py-3 px-6 text-center">
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${product.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                        {product.stock}
                                    </span>
                                </td>
                                <td className="py-3 px-6 text-center">
                                    <div className="flex item-center justify-center gap-3">
                                        <Link href={`/admin/edit/${product.id}`} className="text-blue-500 hover:text-blue-700 p-1 hover:bg-blue-50 rounded">
                                            <Edit size={18} />
                                        </Link>
                                        <button 
                                            onClick={() => handleDelete(product.id)}
                                            className="text-red-500 hover:text-red-700 p-1 hover:bg-red-50 rounded"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
        
        <div className="mt-6 text-center">
            <Link href="/" className="text-gray-500 hover:text-red-600 text-sm underline">
                กลับหน้าร้านค้า
            </Link>
        </div>

      </div>
    </div>
  );
}