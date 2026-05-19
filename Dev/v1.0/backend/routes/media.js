import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';
import { getDb } from '../services/database.js';
import { authMiddleware } from '../middleware/auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadsDir = path.join(__dirname, '..', '..', 'frontend', 'public', 'images', 'uploads');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${uuidv4()}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only JPEG, PNG, GIF, WebP allowed'));
    }
  }
});

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const db = await getDb();
    const { section } = req.query;
    let media;
    if (section) {
      media = await db.all('SELECT * FROM media WHERE section = ? ORDER BY createdAt DESC', section);
    } else {
      media = await db.all('SELECT * FROM media ORDER BY createdAt DESC');
    }
    res.json(media);
  } catch (error) {
    res.status(500).json({ error: 'Gagal mengambil media' });
  }
});

router.post('/', authMiddleware, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'File tidak ditemukan' });
    }
    const db = await getDb();
    const { alt, caption, section } = req.body;
    const result = await db.run(
      'INSERT INTO media (filename, originalName, mimeType, size, alt, caption, section) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [req.file.filename, req.file.originalname, req.file.mimetype, req.file.size, alt || '', caption || '', section || 'general']
    );
    res.status(201).json({
      id: result.lastID,
      filename: req.file.filename,
      originalName: req.file.originalname,
      url: `/images/uploads/${req.file.filename}`
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal upload file' });
  }
});

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const db = await getDb();
    const media = await db.get('SELECT * FROM media WHERE id = ?', req.params.id);
    if (!media) {
      return res.status(404).json({ error: 'File tidak ditemukan' });
    }
    const fs = await import('fs');
    const filePath = path.join(uploadsDir, media.filename);
    try { fs.unlinkSync(filePath); } catch (e) { /* file may not exist */ }
    await db.run('DELETE FROM media WHERE id = ?', req.params.id);
    res.json({ message: 'File berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ error: 'Gagal menghapus file' });
  }
});

export default router;
