// server.js (รวม db.js ไว้ในนี้แล้ว)
require('dotenv').config(); // โหลดค่าจาก .env

const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');

const app = express();

// ==========================================
// 1. ตั้งค่า Config & Database (ส่วนที่เคยอยู่ db.js)
// ==========================================

// ใช้ Port จาก Env หรือถ้าไม่มีใช้ 3001
const PORT = Number(process.env.API_PORT || 3001);
const SECRET_KEY = process.env.JWT_SECRET || 'my_super_secret_key_1234';

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true })); // เพิ่มเพื่อให้รองรับ Form Data

// สร้าง Connection Pool (รองรับ Docker ด้วย process.env)
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'it_shop_db',
    port: Number(process.env.DB_PORT || 3306),
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// แปลงให้เป็น Promise เพื่อให้ใช้ await db.query() ได้เหมือนเดิม
const db = pool.promise();

// ==========================================
// 2. Health Check API (แนะนำให้มีสำหรับ Jenkins)
// ==========================================
app.get('/health', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT 1 AS ok');
        res.json({ status: 'ok', db_connection: rows[0].ok === 1 });
    } catch (e) {
        console.error('Health Check Error:', e.message);
        res.status(500).json({ status: 'error', message: e.message });
    }
});

// ==========================================
// 3. Authentication APIs
// ==========================================

// Register
app.post('/register', async (req, res) => {
    const { username, email, password } = req.body;
    try {
        const [existing] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
        if (existing.length > 0) {
            return res.status(400).json({ message: 'Email already exists' });
        }
        await db.query(
            'INSERT INTO users (username, email, password_hash, role) VALUES (?, ?, ?, ?)',
            [username, email, password, 'user']
        );
        res.json({ message: 'User registered successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Login
app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const [users] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
        const user = users[0];

        if (!user || password !== user.password_hash) {
            return res.status(401).json({ message: 'Invalid username or password' });
        }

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
// 4. Shop APIs
// ==========================================

// Get All Categories
app.get('/categories', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM categories');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get Products (Search & Filter)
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

// Get Single Product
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

// ==========================================
// 5. Cart APIs
// ==========================================

// Add to Cart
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

// Update Cart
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

// Remove from Cart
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

// Get Cart Items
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

// ==========================================
// 6. Checkout & Orders APIs
// ==========================================

// Checkout (Transaction)
app.post('/checkout', async (req, res) => {
    const { user_id, address } = req.body;
    const connection = await db.getConnection(); // ขอ Connection แยกเพื่อทำ Transaction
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

// Order History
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
        res.status(500).json({ error: err.message });
    }
});

// ==========================================
// 7. Product Management APIs (Create, Update, Delete)
// ==========================================

app.post('/products', async (req, res) => {
    const { category_id, name, description, price, stock, image_url, specifications } = req.body;
    try {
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

app.delete('/products/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM products WHERE id = ?', [id]);
        res.json({ message: 'Product deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Flash Sale Mockup
app.get('/flash-sale', async (req, res) => {
    try {
        const [products] = await db.query('SELECT * FROM products ORDER BY RAND() LIMIT 6');
        const flashSaleProducts = products.map(p => {
            const discountPercent = Math.floor(Math.random() * (50 - 10 + 1)) + 10;
            const originalPrice = p.price * (100 / (100 - discountPercent));
            const endTime = new Date();
            endTime.setDate(endTime.getDate() + 2);
            return {
                ...p,
                original_price: originalPrice,
                discount_percent: discountPercent,
                end_time: endTime
            };
        });
        res.json(flashSaleProducts);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ==========================================
// 8. Start Server
// ==========================================
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});