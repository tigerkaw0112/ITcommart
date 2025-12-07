// src/context/CartContext.js
"use client";
import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext'; // 1. ดึง AuthContext มาใช้

const CartContext = createContext();

export function CartProvider({ children }) {
  const { user } = useAuth(); // 2. ดึง user ที่ล็อกอินอยู่มา
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // 3. ใช้ user.id ถ้ามีคนล็อกอิน ถ้าไม่มีให้เป็น null
  const userId = user ? user.id : null; 

  // ฟังก์ชันดึงตะกร้า
  const fetchCart = async () => {
    if (!userId) {
        setCartItems([]); // ถ้าไม่ได้ล็อกอิน ให้ตะกร้าว่างเปล่า
        return;
    }
    try {
      const res = await axios.get(`http://localhost:3001/cart/${userId}`);
      setCartItems(res.data.items || []);
    } catch (error) {
      console.error("Error fetching cart:", error);
    }
  };

  // ฟังก์ชันเพิ่มสินค้า
  const addToCart = async (productId, quantity = 1) => {
    if (!userId) return alert("กรุณาเข้าสู่ระบบก่อนซื้อสินค้า"); // ดักไว้ถ้ายังไม่ล็อกอิน

    try {
      await axios.post('http://localhost:3001/cart', {
        user_id: userId,
        product_id: productId,
        quantity: quantity
      });
      await fetchCart();
      setIsCartOpen(true);
    } catch (error) {
      alert("เพิ่มสินค้าไม่สำเร็จ");
    }
  };

  // ฟังก์ชันอัปเดตจำนวน
  const updateQuantity = async (productId, newQuantity) => {
    if (newQuantity < 1 || !userId) return;

    try {
      setCartItems(prev => prev.map(item => 
        item.product_id === productId ? { ...item, quantity: newQuantity } : item
      ));
      await axios.put('http://localhost:3001/cart', {
        user_id: userId,
        product_id: productId,
        quantity: newQuantity
      });
    } catch (error) {
      fetchCart();
    }
  };

  // ฟังก์ชันลบสินค้า
  const removeFromCart = async (productId) => {
    if (!userId) return;
    try {
      setCartItems(prev => prev.filter(item => item.product_id !== productId));
      await axios.delete(`http://localhost:3001/cart/${userId}/${productId}`);
    } catch (error) {
      fetchCart();
    }
  };

  // ฟังก์ชันสั่งซื้อ
  const checkout = async () => {
    if (!userId) return;
    try {
      if (cartItems.length === 0) return alert("ไม่มีสินค้าในตะกร้า");

      await axios.post('http://localhost:3001/checkout', {
        user_id: userId,
        address: "ที่อยู่ตามทะเบียนบ้าน (User ID: " + userId + ")" 
      });

      setCartItems([]);
      setIsCartOpen(false);
      alert("สั่งซื้อสำเร็จ! ขอบคุณที่ใช้บริการ");
      
    } catch (error) {
      alert("เกิดข้อผิดพลาดในการสั่งซื้อ");
    }
  };

  // เมื่อ user เปลี่ยน (เช่น ล็อกอิน/ล็อกเอาท์) ให้ดึงตะกร้าใหม่
  useEffect(() => {
    fetchCart();
  }, [user]); // dependency คือ user

  const totalPrice = cartItems.reduce((sum, item) => sum + (parseFloat(item.price) * item.quantity), 0);

  return (
    <CartContext.Provider value={{ 
        cartItems, addToCart, updateQuantity, removeFromCart, checkout, isCartOpen, setIsCartOpen, totalPrice 
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);