import express from 'express';
import { getDb } from '../services/database.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Create booking
router.post('/', async (req, res) => {
  try {
    const { name, phone, email, vehicleMake, vehicleModel, licensePlate, serviceId, preferredDate, preferredTime, notes } = req.body;

    if (!name || !phone || !email) {
      return res.status(400).json({ error: 'Nama, telepon, dan email harus diisi' });
    }

    if (!/^\d{9,15}$/.test(phone.replace(/\D/g, ''))) {
      return res.status(400).json({ error: 'Format telepon tidak valid' });
    }

    const db = await getDb();
    const service = await db.get('SELECT name FROM services WHERE id = ?', serviceId);

    const result = await db.run(
      'INSERT INTO bookings (name, phone, email, vehicleMake, vehicleModel, licensePlate, serviceId, serviceName, preferredDate, preferredTime, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [name, phone, email, vehicleMake, vehicleModel, licensePlate, serviceId, service?.name || '', preferredDate, preferredTime, notes]
    );

    res.status(201).json({
      id: result.lastID,
      message: 'Booking berhasil dibuat',
      booking: {
        id: result.lastID,
        name,
        phone,
        email,
        vehicleMake,
        vehicleModel,
        licensePlate,
        serviceName: service?.name || '',
        preferredDate,
        preferredTime,
        status: 'pending'
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Gagal membuat booking' });
  }
});

// Get all bookings (admin only)
router.get('/', authMiddleware, async (req, res) => {
  try {
    const db = await getDb();
    const bookings = await db.all('SELECT * FROM bookings ORDER BY createdAt DESC');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: 'Gagal mengambil data booking' });
  }
});

// Get booking by email
router.get('/email/:email', async (req, res) => {
  try {
    const db = await getDb();
    const bookings = await db.all('SELECT * FROM bookings WHERE email = ? ORDER BY createdAt DESC', req.params.email);
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: 'Gagal mengambil booking' });
  }
});

// Update booking status (admin)
router.patch('/:id/status', authMiddleware, async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'confirmed', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ error: 'Status tidak valid' });
    }
    const db = await getDb();
    const existing = await db.get('SELECT id FROM bookings WHERE id = ?', req.params.id);
    if (!existing) {
      return res.status(404).json({ error: 'Booking tidak ditemukan' });
    }
    await db.run('UPDATE bookings SET status = ? WHERE id = ?', [status, req.params.id]);
    res.json({ message: 'Status berhasil diperbarui', status });
  } catch (error) {
    res.status(500).json({ error: 'Gagal memperbarui status' });
  }
});

// Delete booking (admin)
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const db = await getDb();
    const existing = await db.get('SELECT id FROM bookings WHERE id = ?', req.params.id);
    if (!existing) {
      return res.status(404).json({ error: 'Booking tidak ditemukan' });
    }
    await db.run('DELETE FROM bookings WHERE id = ?', req.params.id);
    res.json({ message: 'Booking berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ error: 'Gagal menghapus booking' });
  }
});

export default router;
