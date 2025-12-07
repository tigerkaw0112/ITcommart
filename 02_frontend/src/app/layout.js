// src/app/layout.js
import { AuthProvider } from "@/context/AuthContext"; // Import มา
import { CartProvider } from "@/context/CartContext";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>    {/* ครอบเป็นชั้นนอกสุด */}
          <CartProvider>
            {children}
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}