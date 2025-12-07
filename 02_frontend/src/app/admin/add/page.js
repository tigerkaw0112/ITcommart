// src/app/admin/add/page.js
"use client";
import { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Trash2, Save, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function AddProductPage() {
  const router = useRouter();
  const [categories, setCategories] = useState([]);
  
  // State ข้อมูลสินค้าหลัก
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: 10,
    image_url: '',
    category_id: ''
  });

  // State สำหรับ Spec แบบ Dynamic (Array ของ {key, value})
  const [specs, setSpecs] = useState([
    { key: '', value: '' } // เริ่มต้นให้ 1 แถวว่างๆ
  ]);

  // โหลดหมวดหมู่มาใส่ Dropdown
  useEffect(() => {
    axios.get('http://localhost:3001/categories')
      .then(res => setCategories(res.data));
  }, []);

  // ฟังก์ชันจัดการ Dynamic Spec
  const handleAddSpec = () => {
    setSpecs([...specs, { key: '', value: '' }]); // เพิ่มแถวใหม่
  };

  const handleRemoveSpec = (index) => {
    setSpecs(specs.filter((_, i) => i !== index)); // ลบแถว
  };

  const handleSpecChange = (index, field, value) => {
    const newSpecs = [...specs];
    newSpecs[index][field] = value;
    setSpecs(newSpecs);
  };

  // ฟังก์ชันบันทึก
  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. แปลง Array specs กลับเป็น Object { "dpi": "25k", "weight": "60g" }
    const specificationsObject = specs.reduce((acc, curr) => {
      if (curr.key && curr.value) {
        acc[curr.key] = curr.value;
      }
      return acc;
    }, {});

    try {
      await axios.post('http://localhost:3001/products', {
        ...formData,
        specifications: specificationsObject
      });
      alert("เพิ่มสินค้าเรียบร้อย!");
      router.push('/'); // กลับหน้าแรก
    } catch (error) {
      alert("เกิดข้อผิดพลาด: " + error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
        
        <div className="bg-gray-800 text-white px-6 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold flex items-center gap-2">
                <Plus size={24} /> เพิ่มสินค้าใหม่
            </h1>
            <Link href="/" className="text-gray-300 hover:text-white flex items-center gap-1 text-sm">
                <ArrowLeft size={16} /> กลับหน้าหลัก
            </Link>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
            
            {/* 1. ข้อมูลพื้นฐาน */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">ชื่อสินค้า</label>
                    <input type="text" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
                        value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">หมวดหมู่</label>
                    <select required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
                        value={formData.category_id} onChange={e => setFormData({...formData, category_id: e.target.value})}>
                        <option value="">-- เลือกหมวดหมู่ --</option>
                        {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">ราคา (บาท)</label>
                    <input type="number" required className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
                        value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
                </div>

                <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">รายละเอียดสินค้า</label>
                    <textarea rows="3" className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
                        value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
                </div>

                <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">URL รูปภาพ</label>
                    <input type="text" placeholder="https://..." className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none"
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
                                type="text" placeholder="ชื่อ (เช่น DPI, Weight)" 
                                className="flex-1 px-3 py-2 border rounded focus:outline-none focus:border-blue-500"
                                value={spec.key}
                                onChange={(e) => handleSpecChange(index, 'key', e.target.value)}
                            />
                            <span className="text-gray-400">:</span>
                            <input 
                                type="text" placeholder="ค่า (เช่น 25,600, 63g)" 
                                className="flex-1 px-3 py-2 border rounded focus:outline-none focus:border-blue-500"
                                value={spec.value}
                                onChange={(e) => handleSpecChange(index, 'value', e.target.value)}
                            />
                            <button type="button" onClick={() => handleRemoveSpec(index)} className="text-gray-400 hover:text-red-500 p-2">
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}
                    {specs.length === 0 && <div className="text-center text-gray-400 text-sm">ยังไม่มีข้อมูลจำเพาะ กดปุ่มเพิ่มด้านบน</div>}
                </div>
                <p className="text-xs text-gray-500 mt-2">* ใส่ชื่อคุณสมบัติทางซ้าย และค่าทางขวา (ระบบจะรวมเป็น JSON ให้อัตโนมัติ)</p>
            </div>

            {/* ปุ่ม Submit */}
            <button type="submit" className="w-full bg-red-600 text-white font-bold py-3 rounded-lg hover:bg-red-700 transition flex justify-center items-center gap-2 text-lg shadow-lg shadow-red-200">
                <Save size={20} /> บันทึกสินค้า
            </button>

        </form>
      </div>
    </div>
  );
}