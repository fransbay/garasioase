import express from 'express';
import bcrypt from 'bcryptjs';
import { getDb } from '../services/database.js';
import { generateToken, authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'Username dan password harus diisi' });
    }

    const db = await getDb();
    const admin = await db.get('SELECT * FROM admin_users WHERE username = ?', username);
    if (!admin) {
      return res.status(401).json({ error: 'Username atau password salah' });
    }

    const match = await bcrypt.compare(password, admin.password_hash);
    if (!match) {
      return res.status(401).json({ error: 'Username atau password salah' });
    }

    const token = generateToken({ id: admin.id, username: admin.username, role: admin.role });
    res.json({ token, admin: { id: admin.id, username: admin.username, role: admin.role } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal login' });
  }
});

router.get('/verify', authMiddleware, (req, res) => {
  res.json({ valid: true, admin: req.admin });
});

router.post('/seed', async (req, res) => {
  try {
    const db = await getDb();
    const existing = await db.get('SELECT id FROM admin_users WHERE username = ?', 'admin');
    if (existing) {
      return res.json({ message: 'Admin already exists' });
    }
    const hash = await bcrypt.hash('admin123', 10);
    await db.run('INSERT INTO admin_users (username, password_hash, role) VALUES (?, ?, ?)', ['admin', hash, 'admin']);
    res.json({ message: 'Default admin created' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
