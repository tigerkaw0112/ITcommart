// src/context/AuthContext.js
"use client";
import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // เก็บข้อมูล User ที่ล็อกอิน
  const [token, setToken] = useState(null);
  const router = useRouter();

  // โหลดข้อมูลจาก LocalStorage เมื่อเข้าเว็บ (เพื่อให้ Refresh แล้วไม่หลุด)
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      setToken(storedToken);
    }
  }, []);

  // ฟังก์ชัน Login
  const login = async (username, password) => { 
    try {
      // ส่ง username ไปให้ backend
      const res = await axios.post('http://localhost:3001/login', { username, password });
      const { token, user } = res.data;

      // บันทึกลง State และ LocalStorage
      setToken(token);
      setUser(user);
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      router.push('/'); // เด้งไปหน้าแรก
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Login failed' };
    }
  };

  // ฟังก์ชัน Register
  const register = async (username, email, password) => {
    try {
      await axios.post('http://localhost:3001/register', { username, email, password });
      return { success: true };
    } catch (error) {
      return { success: false, message: error.response?.data?.message || 'Registration failed' };
    }
  };

  // ฟังก์ชัน Logout
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);