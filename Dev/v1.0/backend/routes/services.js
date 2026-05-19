import express from 'express';
import { getDb } from '../services/database.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Get all services
router.get('/', async (req, res) => {
  try {
    const db = await getDb();
    const services = await db.all('SELECT * FROM services ORDER BY category');
    res.json(services);
  } catch (error) {
    res.status(500).json({ error: 'Gagal mengambil layanan' });
  }
});

// Get service by ID
router.get('/:id', async (req, res) => {
  try {
    const db = await getDb();
    const service = await db.get('SELECT * FROM services WHERE id = ?', req.params.id);
    if (!service) {
      return res.status(404).json({ error: 'Layanan tidak ditemukan' });
    }
    res.json(service);
  } catch (error) {
    res.status(500).json({ error: 'Gagal mengambil detail layanan' });
  }
});

// Get services by category
router.get('/category/:category', async (req, res) => {
  try {
    const db = await getDb();
    const services = await db.all('SELECT * FROM services WHERE category = ?', req.params.category);
    res.json(services);
  } catch (error) {
    res.status(500).json({ error: 'Gagal mengambil layanan berdasarkan kategori' });
  }
});

// Create service (admin)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { name, category, shortDescription, fullDescription, priceFrom, priceTo, durationMinutes, benefits } = req.body;
    if (!name || !category) {
      return res.status(400).json({ error: 'Nama dan kategori harus diisi' });
    }
    const db = await getDb();
    const result = await db.run(
      'INSERT INTO services (name, category, shortDescription, fullDescription, priceFrom, priceTo, durationMinutes, benefits) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [name, category, shortDescription || '', fullDescription || '', priceFrom || 0, priceTo || 0, durationMinutes || 60, benefits || '']
    );
    res.status(201).json({ id: result.lastID, message: 'Layanan berhasil ditambahkan' });
  } catch (error) {
    res.status(500).json({ error: 'Gagal menambahkan layanan' });
  }
});

// Update service (admin)
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { name, category, shortDescription, fullDescription, priceFrom, priceTo, durationMinutes, benefits } = req.body;
    const db = await getDb();
    const existing = await db.get('SELECT id FROM services WHERE id = ?', req.params.id);
    if (!existing) {
      return res.status(404).json({ error: 'Layanan tidak ditemukan' });
    }
    await db.run(
      'UPDATE services SET name=?, category=?, shortDescription=?, fullDescription=?, priceFrom=?, priceTo=?, durationMinutes=?, benefits=? WHERE id=?',
      [name, category, shortDescription, fullDescription, priceFrom, priceTo, durationMinutes, benefits, req.params.id]
    );
    res.json({ message: 'Layanan berhasil diperbarui' });
  } catch (error) {
    res.status(500).json({ error: 'Gagal memperbarui layanan' });
  }
});

// Delete service (admin)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const db = await getDb();
    const existing = await db.get('SELECT id FROM services WHERE id = ?', req.params.id);
    if (!existing) {
      return res.status(404).json({ error: 'Layanan tidak ditemukan' });
    }
    await db.run('DELETE FROM services WHERE id = ?', req.params.id);
    res.json({ message: 'Layanan berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ error: 'Gagal menghapus layanan' });
  }
});

export default router;
