"use client";
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Lock, User, ArrowRight, AlertCircle, CheckCircle, Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  
  const [formData, setFormData] = useState({ 
    username: '', 
    password: '' 
  });
  
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const result = await login(formData.username, formData.password);

    if (result.success) {
      // แสดง success message แบบสั้น
      setError('');
      // router.push('/') จะถูกเรียกใน AuthContext
    } else {
      setError(result.message || "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
    }
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 via-white to-orange-50 px-4 py-12">
      
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-red-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Login Container */}
      <div className="relative bg-white w-full max-w-md rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
        
        {/* Header with Gradient */}
        <div className="bg-gradient-to-r from-red-600 to-red-500 px-8 py-10 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-black/5"></div>
          <div className="relative z-10">
            <div className="bg-white/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm border-2 border-white/30">
              <Lock className="text-white" size={36} />
            </div>
            <h1 className="text-3xl font-black text-white mb-2">เข้าสู่ระบบ</h1>
            <p className="text-red-100 text-sm">ยินดีต้อนรับกลับสู่ IT Shop</p>
          </div>
        </div>

        {/* Form Content */}
        <div className="p-8">
          
          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border-2 border-red-200 text-red-700 p-4 rounded-xl mb-6 flex items-start gap-3 animate-shake">
              <AlertCircle className="flex-shrink-0 mt-0.5" size={20} />
              <div className="flex-1">
                <p className="font-medium text-sm">{error}</p>
              </div>
            </div>
          )}

          <div onSubmit={handleSubmit} className="space-y-5">
            
            {/* Username Field */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                ชื่อผู้ใช้
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  <User size={20} />
                </div>
                <input 
                  type="text" 
                  required
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition bg-gray-50 focus:bg-white font-medium"
                  placeholder="กรอกชื่อผู้ใช้ของคุณ"
                  value={formData.username}
                  onChange={(e) => setFormData({...formData, username: e.target.value})}
                />
              </div>
            </div>
            
            {/* Password Field */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                รหัสผ่าน
              </label>
              <div className="relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                  <Lock size={20} />
                </div>
                <input 
                  type={showPassword ? "text" : "password"}
                  required
                  className="w-full pl-12 pr-12 py-3.5 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition bg-gray-50 focus:bg-white font-medium"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Forgot Password Link */}
            <div className="text-right">
              <Link href="#" className="text-sm text-red-600 hover:text-red-700 font-medium hover:underline">
                ลืมรหัสผ่าน?
              </Link>
            </div>

            {/* Submit Button */}
            <button 
              type="button"
              onClick={handleSubmit}
              disabled={isLoading}
              className={`w-full bg-gradient-to-r from-red-600 to-red-500 text-white font-black py-4 rounded-xl transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2 text-lg ${
                isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:from-red-700 hover:to-red-600'
              }`}
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  กำลังเข้าสู่ระบบ...
                </>
              ) : (
                <>
                  เข้าสู่ระบบ
                  <ArrowRight size={22} />
                </>
              )}
            </button>
          </div>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t-2 border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500 font-medium">หรือ</span>
            </div>
          </div>

          {/* Register Link */}
          <div className="text-center">
            <p className="text-gray-600 mb-4">ยังไม่มีบัญชี?</p>
            <Link 
              href="/register" 
              className="inline-flex items-center gap-2 border-2 border-red-600 text-red-600 font-bold px-8 py-3 rounded-xl hover:bg-red-600 hover:text-white transition-all transform hover:scale-105"
            >
              สมัครสมาชิก
              <ArrowRight size={18} />
            </Link>
          </div>

          {/* Back to Home */}
          <div className="mt-6 text-center">
            <Link href="/" className="text-sm text-gray-500 hover:text-red-600 font-medium transition">
              ← กลับหน้าแรก
            </Link>
          </div>
        </div>

        {/* Trust Badge */}
        <div className="bg-gray-50 px-8 py-4 border-t border-gray-100">
          <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
            <CheckCircle className="text-green-600" size={18} />
            <span>ข้อมูลของคุณปลอดภัย เข้ารหัส SSL</span>
          </div>
        </div>
      </div>
    </div>
  );
}