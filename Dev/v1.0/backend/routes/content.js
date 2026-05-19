import express from 'express';
import { getDb } from '../services/database.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const db = await getDb();
    const { section } = req.query;
    let content;
    if (section) {
      content = await db.all('SELECT * FROM site_content WHERE section = ? ORDER BY id', section);
    } else {
      content = await db.all('SELECT * FROM site_content ORDER BY section, id');
    }
    res.json(content);
  } catch (error) {
    res.status(500).json({ error: 'Gagal mengambil konten' });
  }
});

router.put('/', authMiddleware, async (req, res) => {
  try {
    const db = await getDb();
    const { items } = req.body;
    if (!Array.isArray(items)) {
      return res.status(400).json({ error: 'items harus berupa array' });
    }
    for (const item of items) {
      if (item.id) {
        await db.run('UPDATE site_content SET value = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?', [item.value, item.id]);
      } else if (item.key) {
        await db.run('INSERT OR REPLACE INTO site_content (section, key, value, updatedAt) VALUES (?, ?, ?, CURRENT_TIMESTAMP)', [item.section, item.key, item.value]);
      }
    }
    const content = await db.all('SELECT * FROM site_content ORDER BY section, id');
    res.json({ message: 'Konten berhasil diperbarui', content });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal memperbarui konten' });
  }
});

export default router;
