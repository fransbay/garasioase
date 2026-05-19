import express from 'express';
import { getDb } from '../services/database.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Create inquiry
router.post('/', async (req, res) => {
  try {
    const { name, phone, email, message, sourcePage } = req.body;

    if (!name || !phone || !email || !message) {
      return res.status(400).json({ error: 'Semua field harus diisi' });
    }

    const db = await getDb();
    const result = await db.run(
      'INSERT INTO inquiries (name, phone, email, message, sourcePage) VALUES (?, ?, ?, ?, ?)',
      [name, phone, email, message, sourcePage]
    );

    res.status(201).json({
      id: result.lastID,
      message: 'Pertanyaan berhasil dikirim'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal mengirim pertanyaan' });
  }
});

// Get all inquiries (admin only)
router.get('/', authMiddleware, async (req, res) => {
  try {
    const db = await getDb();
    const inquiries = await db.all('SELECT * FROM inquiries ORDER BY submittedAt DESC');
    res.json(inquiries);
  } catch (error) {
    res.status(500).json({ error: 'Gagal mengambil data pertanyaan' });
  }
});

// Mark inquiry as read (admin)
router.patch('/:id/read', authMiddleware, async (req, res) => {
  try {
    const db = await getDb();
    const existing = await db.get('SELECT id FROM inquiries WHERE id = ?', req.params.id);
    if (!existing) {
      return res.status(404).json({ error: 'Pertanyaan tidak ditemukan' });
    }
    await db.run('UPDATE inquiries SET isRead = 1 WHERE id = ?', req.params.id);
    res.json({ message: 'Pertanyaan ditandai sudah dibaca' });
  } catch (error) {
    res.status(500).json({ error: 'Gagal memperbarui pertanyaan' });
  }
});

// Delete inquiry (admin)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const db = await getDb();
    const existing = await db.get('SELECT id FROM inquiries WHERE id = ?', req.params.id);
    if (!existing) {
      return res.status(404).json({ error: 'Pertanyaan tidak ditemukan' });
    }
    await db.run('DELETE FROM inquiries WHERE id = ?', req.params.id);
    res.json({ message: 'Pertanyaan berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ error: 'Gagal menghapus pertanyaan' });
  }
});

export default router;
