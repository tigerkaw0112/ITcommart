// server.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./db'); 
const jwt = require('jsonwebtoken'); // ใช้แค่ jwt

const app = express();
const PORT = 3001;
const SECRET_KEY = 'my_super_secret_key_1234'; 

// Middleware
app.use(cors());
app.use(bodyParser.json());

// ==========================================
// 🔐 Authentication APIs (แบบไม่ Hash)
// ==========================================

// 1. Register (สมัครสมาชิก)
app.post('/register', async (req, res) => {
    const { username, email, password } = req.body;
    try {
        // เช็คอีเมลซ้ำ
        const [existing] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
        if (existing.length > 0) {
            return res.status(400).json({ message: 'Email already exists' });
        }

        // บันทึกลง Database ตรงๆ (ไม่ Hash)
        await db.query(
            'INSERT INTO users (username, email, password_hash, role) VALUES (?, ?, ?, ?)',
            [username, email, password, 'user']
        );

        res.json({ message: 'User registered successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. Login (เข้าสู่ระบบ)
app.post('/login', async (req, res) => {
    const { username, password } = req.body; // รับ username แทน email

    try {
        // แก้ SQL ให้หาจาก username
        const [users] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
        const user = users[0];

        if (!user) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        // เช็ครหัสผ่านตรงๆ (String Comparison)
        if (password !== user.password_hash) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        // สร้าง Token
        const token = jwt.sign(
            { id: user.id, username: user.username, role: user.role }, 
            SECRET_KEY, 
            { expiresIn: '1h' }
        );

        res.json({ message: 'Login successful', token, user });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ==========================================
// 🛒 Shop APIs (เหมือนเดิม)
// ==========================================

app.get('/categories', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM categories');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/products', async (req, res) => {
    const { search, category_id } = req.query;
    let sql = 'SELECT * FROM products WHERE 1=1'; 
    let params = [];

    if (search) {
        sql += ' AND name LIKE ?';
        params.push(`%${search}%`);
    }
    if (category_id) {
        sql += ' AND category_id = ?';
        params.push(category_id);
    }
    try {
        const [rows] = await db.query(sql, params);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/products/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [id]);
        if (rows.length === 0) return res.status(404).json({ message: 'Product not found' });
        res.json(rows[0]); 
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Cart APIs
app.post('/cart', async (req, res) => {
    const { user_id, product_id, quantity } = req.body;
    try {
        const [existing] = await db.query(
            'SELECT * FROM cart_items WHERE user_id = ? AND product_id = ?', 
            [user_id, product_id]
        );
        if (existing.length > 0) {
            await db.query(
                'UPDATE cart_items SET quantity = quantity + ? WHERE id = ?',
                [quantity, existing[0].id]
            );
        } else {
            await db.query(
                'INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?)',
                [user_id, product_id, quantity]
            );
        }
        res.json({ message: 'Item added' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put('/cart', async (req, res) => {
    const { user_id, product_id, quantity } = req.body;
    try {
        await db.query(
            'UPDATE cart_items SET quantity = ? WHERE user_id = ? AND product_id = ?',
            [quantity, user_id, product_id]
        );
        res.json({ message: 'Cart updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/cart/:user_id/:product_id', async (req, res) => {
    const { user_id, product_id } = req.params;
    try {
        await db.query(
            'DELETE FROM cart_items WHERE user_id = ? AND product_id = ?',
            [user_id, product_id]
        );
        res.json({ message: 'Item removed' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/cart/:user_id', async (req, res) => {
    const { user_id } = req.params;
    try {
        const sql = `
            SELECT c.id, c.quantity, p.name, p.price, p.image_url, c.product_id 
            FROM cart_items c
            JOIN products p ON c.product_id = p.id
            WHERE c.user_id = ?
        `;
        const [rows] = await db.query(sql, [user_id]);
        const total = rows.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        res.json({ items: rows, total_price: total });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Checkout API
app.post('/checkout', async (req, res) => {
    const { user_id, address } = req.body; 
    const connection = await db.getConnection();
    try {
        await connection.beginTransaction(); 
        const [cartItems] = await connection.query(
            'SELECT c.product_id, c.quantity, p.price FROM cart_items c JOIN products p ON c.product_id = p.id WHERE c.user_id = ?',
            [user_id]
        );
        if (cartItems.length === 0) throw new Error('Cart is empty');

        const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const [orderResult] = await connection.query(
            'INSERT INTO orders (user_id, total_price, shipping_address, status) VALUES (?, ?, ?, ?)',
            [user_id, totalPrice, address || 'Default Address', 'pending']
        );
        const orderId = orderResult.insertId;

        const orderDetailsValues = cartItems.map(item => [orderId, item.product_id, item.quantity, item.price]);
        await connection.query(
            'INSERT INTO order_details (order_id, product_id, quantity, price_at_purchase) VALUES ?',
            [orderDetailsValues]
        );
        await connection.query('DELETE FROM cart_items WHERE user_id = ?', [user_id]);
        await connection.commit(); 
        res.json({ message: 'Order placed', order_id: orderId });
    } catch (err) {
        await connection.rollback(); 
        res.status(500).json({ error: err.message });
    } finally {
        connection.release();
    }
});

// Orders History API
app.get('/orders/:user_id', async (req, res) => {
    const { user_id } = req.params;
    try {
        const sql = `
            SELECT o.id AS order_id, o.total_price, o.status, o.created_at,
                   od.quantity, od.price_at_purchase,
                   p.name AS product_name, p.image_url
            FROM orders o
            JOIN order_details od ON o.id = od.order_id
            JOIN products p ON od.product_id = p.id
            WHERE o.user_id = ?
            ORDER BY o.created_at DESC
        `;
        const [rows] = await db.query(sql, [user_id]);
        const ordersMap = new Map();
        rows.forEach(row => {
            if (!ordersMap.has(row.order_id)) {
                ordersMap.set(row.order_id, {
                    id: row.order_id,
                    total_price: row.total_price,
                    status: row.status,
                    created_at: row.created_at,
                    items: []
                });
            }
            ordersMap.get(row.order_id).items.push({
                name: row.product_name,
                quantity: row.quantity,
                price: row.price_at_purchase,
                image: row.image_url
            });
        });
        res.json(Array.from(ordersMap.values()));
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

// 10. API เพิ่มสินค้าใหม่ (Create Product)
app.post('/products', async (req, res) => {
    // รับค่า specifications เป็น Object จากหน้าบ้าน
    const { category_id, name, description, price, stock, image_url, specifications } = req.body;

    try {
        // แปลง Object เป็น JSON String ก่อนยัดลง Database
        const specsJSON = JSON.stringify(specifications || {});

        const [result] = await db.query(
            'INSERT INTO products (category_id, name, description, price, stock, image_url, specifications) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [category_id, name, description, price, stock, image_url, specsJSON]
        );

        res.json({ message: 'Product created successfully', id: result.insertId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put('/products/:id', async (req, res) => {
    const { id } = req.params;
    const { category_id, name, description, price, stock, image_url, specifications } = req.body;

    try {
        const specsJSON = JSON.stringify(specifications || {});

        await db.query(
            'UPDATE products SET category_id=?, name=?, description=?, price=?, stock=?, image_url=?, specifications=? WHERE id=?',
            [category_id, name, description, price, stock, image_url, specsJSON, id]
        );

        res.json({ message: 'Product updated successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 12. API ลบสินค้า (Delete Product)
app.delete('/products/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM products WHERE id = ?', [id]);
        res.json({ message: 'Product deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 13. API สำหรับ Flash Sale (จำลองข้อมูลลดราคา)
app.get('/flash-sale', async (req, res) => {
    try {
        // ดึงสินค้ามาสุ่มสัก 6 ชิ้น (ORDER BY RAND() อาจช้าถ้าระบบใหญ่มาก แต่สำหรับ Demo ใช้ได้ครับ)
        const [products] = await db.query('SELECT * FROM products ORDER BY RAND() LIMIT 6');
        
        // จำลองข้อมูล Flash Sale (เพราะ Database เราไม่มี column ส่วนลด)
        const flashSaleProducts = products.map(p => {
            // สุ่มเปอร์เซ็นต์ลดราคา 10% - 50%
            const discountPercent = Math.floor(Math.random() * (50 - 10 + 1)) + 10;
            const originalPrice = p.price * (100 / (100 - discountPercent));
            
            // ตั้งเวลาจบ Flash Sale (สมมติว่าจบในอีก 2 วัน)
            const endTime = new Date();
            endTime.setDate(endTime.getDate() + 2); 

            return {
                ...p,
                original_price: originalPrice, // ราคาเต็ม (ปลอม)
                discount_percent: discountPercent,
                end_time: endTime
            };
        });

        res.json(flashSaleProducts);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});