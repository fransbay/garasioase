import express from 'express';
import { getDb } from '../services/database.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Create membership
router.post('/', async (req, res) => {
  try {
    const { name, phone, email, vehicleMake, vehicleModel, licensePlate, plan } = req.body;

    if (!name || !phone || !email) {
      return res.status(400).json({ error: 'Nama, telepon, dan email harus diisi' });
    }

    if (!/^\d{9,15}$/.test(phone.replace(/\D/g, ''))) {
      return res.status(400).json({ error: 'Format telepon tidak valid' });
    }

    const db = await getDb();

    const existing = await db.get('SELECT id FROM memberships WHERE email = ?', email);
    if (existing) {
      return res.status(409).json({ error: 'Email sudah terdaftar sebagai member' });
    }

    const result = await db.run(
      'INSERT INTO memberships (name, phone, email, vehicleMake, vehicleModel, licensePlate, plan) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name, phone, email, vehicleMake, vehicleModel, licensePlate, plan]
    );

    res.status(201).json({
      id: result.lastID,
      message: 'Pendaftaran member berhasil',
      membership: {
        id: result.lastID,
        name,
        email,
        plan,
        status: 'active',
        joinDate: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal membuat membership' });
  }
});

// Get all memberships (admin only)
router.get('/', authMiddleware, async (req, res) => {
  try {
    const db = await getDb();
    const memberships = await db.all('SELECT * FROM memberships ORDER BY joinDate DESC');
    res.json(memberships);
  } catch (error) {
    res.status(500).json({ error: 'Gagal mengambil data membership' });
  }
});

// Get membership by email
router.get('/email/:email', async (req, res) => {
  try {
    const db = await getDb();
    const membership = await db.get('SELECT * FROM memberships WHERE email = ?', req.params.email);
    if (!membership) {
      return res.status(404).json({ error: 'Member tidak ditemukan' });
    }
    res.json(membership);
  } catch (error) {
    res.status(500).json({ error: 'Gagal mengambil data membership' });
  }
});

// Update membership (admin)
router.patch('/:id', authMiddleware, async (req, res) => {
  try {
    const { plan, status } = req.body;
    const db = await getDb();
    const existing = await db.get('SELECT id FROM memberships WHERE id = ?', req.params.id);
    if (!existing) {
      return res.status(404).json({ error: 'Member tidak ditemukan' });
    }
    const updates = [];
    const params = [];
    if (plan) { updates.push('plan = ?'); params.push(plan); }
    if (status) { updates.push('status = ?'); params.push(status); }
    if (updates.length === 0) {
      return res.status(400).json({ error: 'Tidak ada data yang diupdate' });
    }
    params.push(req.params.id);
    await db.run(`UPDATE memberships SET ${updates.join(', ')} WHERE id = ?`, params);
    res.json({ message: 'Member berhasil diperbarui' });
  } catch (error) {
    res.status(500).json({ error: 'Gagal memperbarui member' });
  }
});

// Delete membership (admin)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const db = await getDb();
    const existing = await db.get('SELECT id FROM memberships WHERE id = ?', req.params.id);
    if (!existing) {
      return res.status(404).json({ error: 'Member tidak ditemukan' });
    }
    await db.run('DELETE FROM memberships WHERE id = ?', req.params.id);
    res.json({ message: 'Member berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ error: 'Gagal menghapus member' });
  }
});

export default router;
