import express from 'express';
import mysql from 'mysql2/promise';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Database Connection Pool
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'noq_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test Connection
(async () => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Connected to MariaDB (noq_db)');
    connection.release();
  } catch (err) {
    console.error('❌ Database connection failed:', err.message);
  }
})();

// --- API Endpoints ---

// 1. Signup
app.post('/api/signup', async (req, res) => {
  const { name, email, phone, password } = req.body;
  
  try {
    // Check if user already exists
    const [existing] = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user
    const [result] = await pool.execute(
      'INSERT INTO users (name, email, phone, password) VALUES (?, ?, ?, ?)',
      [name, email, phone, hashedPassword]
    );

    res.status(201).json({ 
      message: 'User created successfully',
      user: { id: result.insertId, name, email } 
    });
  } catch (err) {
    res.status(500).json({ error: 'Signup failed', details: err.message });
  }
});

// 2. Login
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const [users] = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);
    if (users.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = users[0];
    const isMatch = await bcrypt.compare(password, user.password);
    
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    res.json({ 
      message: 'Login successful',
      user: { id: user.user_id, name: user.name, email: user.email }
    });
  } catch (err) {
    res.status(500).json({ error: 'Login failed', details: err.message });
  }
});

// 3. Create Order
app.post('/api/orders', async (req, res) => {
  const { userId, totalAmount, items } = req.body;

  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    // Insert into orders
    const [orderResult] = await connection.execute(
      'INSERT INTO orders (user_id, total_amount, status) VALUES (?, ?, ?)',
      [userId, totalAmount, 'Preparing']
    );
    const orderId = orderResult.insertId;

    // Insert order items
    for (const item of items) {
      await connection.execute(
        'INSERT INTO order_items (order_id, food_name, quantity, price) VALUES (?, ?, ?, ?)',
        [orderId, item.name, item.quantity, item.price]
      );
    }

    // Add to order_history
    await connection.execute(
      'INSERT INTO order_history (user_id, order_id, total_amount, status, created_at) VALUES (?, ?, ?, ?, NOW())',
      [userId, orderId, totalAmount, 'Preparing']
    );

    await connection.commit();
    res.status(201).json({ message: 'Order placed successfully', orderId });

    // --- Simulated Status Transition ---
    // Transition: Preparing -> Prepared (60s)
    setTimeout(async () => {
      try {
        await pool.execute('UPDATE orders SET status = ? WHERE order_id = ?', ['Prepared', orderId]);
        await pool.execute('UPDATE order_history SET status = ? WHERE order_id = ?', ['Prepared', orderId]);
        console.log(`Order ${orderId}: Transitioned to Prepared`);
      } catch (e) { console.error('Status transition error:', e); }
    }, 60000);

  } catch (err) {
    await connection.rollback();
    res.status(500).json({ error: 'Order placement failed', details: err.message });
  } finally {
    connection.release();
  }
});

// 4. Get Order History
app.get('/api/orders/:userId', async (req, res) => {
  const { userId } = req.params;

  try {
    const [orders] = await pool.execute(
      'SELECT h.*, o.status as current_status FROM order_history h JOIN orders o ON h.order_id = o.order_id WHERE h.user_id = ? ORDER BY h.created_at DESC',
      [userId]
    );
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch history', details: err.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
