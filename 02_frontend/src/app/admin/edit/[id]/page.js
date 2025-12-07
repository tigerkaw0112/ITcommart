// src/app/admin/edit/[id]/page.js
"use client";
import { useState, useEffect } from 'react';
import axios from 'axios';
import { Save, Trash2, Plus, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useRouter, useParams } from 'next/navigation';

export default function EditProductPage() {
  const params = useParams(); // รับ ID จาก URL
  const id = params.id;
  
  const router = useRouter();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // State เก็บข้อมูลสินค้า
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: 0,
    image_url: '',
    category_id: ''
  });

  // State สำหรับ Spec (Array ของ {key, value})
  const [specs, setSpecs] = useState([]);

  // 1. ดึงข้อมูลสินค้าเดิม และ หมวดหมู่
  useEffect(() => {
    const fetchData = async () => {
      try {
        // ดึงหมวดหมู่
        const catRes = await axios.get('http://localhost:3001/categories');
        setCategories(catRes.data);

        // ดึงข้อมูลสินค้า
        const prodRes = await axios.get(`http://localhost:3001/products/${id}`);
        const product = prodRes.data;

        // เติมข้อมูลลงฟอร์ม
        setFormData({
          name: product.name,
          description: product.description || '',
          price: product.price,
          stock: product.stock,
          image_url: product.image_url || '',
          category_id: product.category_id
        });

        // *** แปลง JSON Spec กลับเป็น Array เพื่อแสดงในช่อง input ***
        // (Database อาจส่งมาเป็น Object หรือ String แล้วแต่ Driver)
        let specsObj = product.specifications;
        if (typeof specsObj === 'string') {
            try { specsObj = JSON.parse(specsObj); } catch(e) {}
        }
        
        if (specsObj) {
            const specsArray = Object.entries(specsObj).map(([key, value]) => ({ key, value }));
            setSpecs(specsArray);
        }

        setLoading(false);
      } catch (error) {
        console.error(error);
        alert("ไม่พบสินค้า หรือเกิดข้อผิดพลาด");
        router.push('/admin');
      }
    };

    if (id) fetchData();
  }, [id]);

  // ฟจัดการ Spec (เพิ่ม/ลบ/แก้ไข)
  const handleAddSpec = () => setSpecs([...specs, { key: '', value: '' }]);
  const handleRemoveSpec = (index) => setSpecs(specs.filter((_, i) => i !== index));
  const handleSpecChange = (index, field, value) => {
    const newSpecs = [...specs];
    newSpecs[index][field] = value;
    setSpecs(newSpecs);
  };

  // ฟังก์ชันบันทึกการแก้ไข (Update)
  const handleSubmit = async (e) => {
    e.preventDefault();

    // แปลง Array กลับเป็น Object เพื่อส่งให้ API
    const specificationsObject = specs.reduce((acc, curr) => {
      if (curr.key && curr.value) acc[curr.key] = curr.value;
      return acc;
    }, {});

    try {
      await axios.put(`http://localhost:3001/products/${id}`, {
        ...formData,
        specifications: specificationsObject
      });
      alert("แก้ไขข้อมูลสำเร็จ!");
      router.push('/admin'); // กลับหน้า Dashboard
    } catch (error) {
      alert("บันทึกไม่สำเร็จ: " + error.message);
    }
  };

  if (loading) return <div className="p-10 text-center">กำลังโหลดข้อมูล...</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
        
        <div className="bg-gray-800 text-white px-6 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold flex items-center gap-2">
                <Save size={24} /> แก้ไขสินค้า (ID: {id})
            </h1>
            <Link href="/admin" className="text-gray-300 hover:text-white flex items-center gap-1 text-sm">
                <ArrowLeft size={16} /> ยกเลิก
            </Link>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
            {/* 1. ข้อมูลพื้นฐาน */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">ชื่อสินค้า</label>
                    <input type="text" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">หมวดหมู่</label>
                    <select required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        value={formData.category_id} onChange={e => setFormData({...formData, category_id: e.target.value})}>
                        <option value="">-- เลือกหมวดหมู่ --</option>
                        {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">ราคา (บาท)</label>
                    <input type="number" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">จำนวนสต็อก</label>
                    <input type="number" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} />
                </div>

                <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">รายละเอียดสินค้า</label>
                    <textarea rows="3" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
                </div>

                <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">URL รูปภาพ</label>
                    <input type="text" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        value={formData.image_url} onChange={e => setFormData({...formData, image_url: e.target.value})} />
                    {formData.image_url && (
                        <img src={formData.image_url} alt="Preview" className="mt-2 h-32 object-contain border rounded bg-gray-50" />
                    )}
                </div>
            </div>

            <hr />

            {/* 2. ส่วนกำหนด Spec (Dynamic) */}
            <div>
                <div className="flex justify-between items-center mb-4">
                    <label className="text-lg font-bold text-gray-800">ข้อมูลจำเพาะ (Specifications)</label>
                    <button type="button" onClick={handleAddSpec} className="text-sm bg-blue-50 text-blue-600 px-3 py-1 rounded-full hover:bg-blue-100 font-bold flex items-center gap-1">
                        <Plus size={16} /> เพิ่มคุณสมบัติ
                    </button>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                    {specs.map((spec, index) => (
                        <div key={index} className="flex gap-2 items-center">
                            <input 
                                type="text" placeholder="Key" 
                                className="flex-1 px-3 py-2 border rounded focus:outline-none focus:border-blue-500"
                                value={spec.key}
                                onChange={(e) => handleSpecChange(index, 'key', e.target.value)}
                            />
                            <span className="text-gray-400">:</span>
                            <input 
                                type="text" placeholder="Value" 
                                className="flex-1 px-3 py-2 border rounded focus:outline-none focus:border-blue-500"
                                value={spec.value}
                                onChange={(e) => handleSpecChange(index, 'value', e.target.value)}
                            />
                            <button type="button" onClick={() => handleRemoveSpec(index)} className="text-gray-400 hover:text-red-500 p-2">
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}
                    {specs.length === 0 && <div className="text-center text-gray-400 text-sm">ไม่มีข้อมูล Spec เพิ่มเติม</div>}
                </div>
            </div>

            {/* ปุ่มบันทึก */}
            <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition flex justify-center items-center gap-2 text-lg shadow-lg shadow-blue-200">
                <Save size={20} /> บันทึกการแก้ไข
            </button>

        </form>
      </div>
    </div>
  );
}