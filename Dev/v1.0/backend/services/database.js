import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcryptjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let db = null;

export async function getDb() {
  if (!db) {
    db = await open({
      filename: path.join(__dirname, '../database.sqlite'),
      driver: sqlite3.Database
    });
  }
  return db;
}

export async function initDatabase() {
  const db = await getDb();
  
  // Create admin_users table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS admin_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT DEFAULT 'admin',
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create site_content table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS site_content (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      section TEXT NOT NULL,
      key TEXT NOT NULL UNIQUE,
      value TEXT,
      updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create media table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS media (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      filename TEXT NOT NULL,
      originalName TEXT NOT NULL,
      mimeType TEXT,
      size INTEGER,
      alt TEXT DEFAULT '',
      caption TEXT DEFAULT '',
      section TEXT DEFAULT 'general',
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create services table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      shortDescription TEXT,
      fullDescription TEXT,
      priceFrom REAL,
      priceTo REAL,
      durationMinutes INTEGER,
      benefits TEXT,
      image TEXT,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create bookings table (add isRead column)
  await db.exec(`
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      vehicleMake TEXT,
      vehicleModel TEXT,
      licensePlate TEXT,
      serviceId INTEGER,
      serviceName TEXT,
      preferredDate TEXT,
      preferredTime TEXT,
      status TEXT DEFAULT 'pending',
      notes TEXT,
      isRead INTEGER DEFAULT 0,
      createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create memberships table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS memberships (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      vehicleMake TEXT,
      vehicleModel TEXT,
      licensePlate TEXT,
      plan TEXT,
      status TEXT DEFAULT 'active',
      joinDate DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create inquiries table (add isRead column)
  await db.exec(`
    CREATE TABLE IF NOT EXISTS inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      message TEXT,
      sourcePage TEXT,
      isRead INTEGER DEFAULT 0,
      submittedAt DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Seed default admin user
  const adminCount = await db.get('SELECT COUNT(*) as count FROM admin_users');
  if (adminCount.count === 0) {
    const hash = await bcrypt.hash('admin123', 10);
    await db.run('INSERT INTO admin_users (username, password_hash, role) VALUES (?, ?, ?)', ['admin', hash, 'admin']);
  }

  // Seed default site content
  const contentCount = await db.get('SELECT COUNT(*) as count FROM site_content');
  if (contentCount.count === 0) {
    await seedSiteContent(db);
  }

  // Seed services if table is empty
  const serviceCount = await db.get('SELECT COUNT(*) as count FROM services');
  if (serviceCount.count === 0) {
    await seedServices(db);
  }

  // Migration: add columns to existing tables if missing
  try { await db.exec('ALTER TABLE bookings ADD COLUMN isRead INTEGER DEFAULT 0'); } catch (e) { /* already exists */ }
  try { await db.exec('ALTER TABLE inquiries ADD COLUMN isRead INTEGER DEFAULT 0'); } catch (e) { /* already exists */ }
  try { await db.exec('ALTER TABLE services ADD COLUMN image TEXT'); } catch (e) { /* already exists */ }

  console.log('Database initialized successfully');
}

async function seedSiteContent(db) {
  const content = [
    { section: 'hero', key: 'hero_title', value: 'Ahlinya Suspensi & Kaki-Kaki Mobil!' },
    { section: 'hero', key: 'hero_subtitle', value: 'Spesialis Kaki-Kaki Tangerang Selatan' },
    { section: 'hero', key: 'hero_description', value: 'Mobil bunyi gladak-gluduk? Setir bergetar atau limbung? Kami berikan diagnosa akurat, transparan, dan pengerjaan cepat agar kenyamanan mobil Anda kembali seperti baru.' },
    { section: 'about', key: 'about_title', value: 'Lebih dari Sekadar Bengkel Biasa' },
    { section: 'about', key: 'about_text', value: 'GarasiOase (CV. Langkah Bhucello Sejahtera) lahir dari dedikasi untuk memberikan solusi kaki-kaki mobil yang jujur, akurat, dan terjangkau.' },
    { section: 'about', key: 'about_text2', value: 'Dengan mekanik tersertifikasi dan peralatan memadai, misi kami adalah mengembalikan kenyamanan berkendara Anda tanpa harus menguras kantong.' },
    { section: 'benefits', key: 'benefit_1_title', value: 'Pengecekan Gratis' },
    { section: 'benefits', key: 'benefit_1_desc', value: 'Inspeksi fisik dan visual mendetail tanpa biaya untuk mengetahui akar masalah.' },
    { section: 'benefits', key: 'benefit_2_title', value: 'Transparan' },
    { section: 'benefits', key: 'benefit_2_desc', value: 'Kami jelaskan kerusakannya dan berikan estimasi biaya sebelum pengerjaan.' },
    { section: 'benefits', key: 'benefit_3_title', value: 'Kerja Cepat & Tepat' },
    { section: 'benefits', key: 'benefit_3_desc', value: 'Rata-rata pengerjaan kaki-kaki memakan waktu 4-6 jam selesai di hari yang sama.' },
    { section: 'benefits', key: 'benefit_4_title', value: 'Dipercaya Ahlinya' },
    { section: 'benefits', key: 'benefit_4_desc', value: 'Tim berpengalaman yang dipercaya oleh banyak content creator otomotif.' },
    { section: 'faq', key: 'faq_1_q', value: 'Kenapa mobil saya bunyi gladak-gluduk?' },
    { section: 'faq', key: 'faq_1_a', value: 'Biasanya disebabkan oleh komponen karet (bushing) yang sudah getas, Ball Joint yang oblak, atau Shockbreaker yang bocor.' },
    { section: 'faq', key: 'faq_2_q', value: 'Berapa lama waktu pengerjaannya?' },
    { section: 'faq', key: 'faq_2_a', value: 'Rata-rata servis kaki-kaki memakan waktu 4-6 jam. Kami usahakan selesai di hari yang sama.' },
    { section: 'faq', key: 'faq_3_q', value: 'Apakah ada garansi setelah servis?' },
    { section: 'faq', key: 'faq_3_a', value: 'Tentu! Kami memberikan garansi untuk setiap pengerjaan rekondisi dan penggantian part tertentu.' },
    { section: 'contact', key: 'contact_address', value: 'Jl. WR Supratman No 66, Kp.Utan, Ciputat Timur, Tangerang Selatan, Banten' },
    { section: 'contact', key: 'contact_phone', value: '+62 857 8005 9864' },
    { section: 'contact', key: 'contact_email', value: 'oasegarasi@gmail.com' },
    { section: 'contact', key: 'contact_hours', value: 'Senin - Jumat: 08:00 - 17:00, Sabtu: 08:00 - 14:00' },
  ];
  for (const c of content) {
    await db.run('INSERT OR IGNORE INTO site_content (section, key, value) VALUES (?, ?, ?)', [c.section, c.key, c.value]);
  }
  console.log('Site content seeded successfully');
}

async function seedServices(db) {
  const services = [
    {
      name: 'Inspeksi Suspensi Lengkap',
      category: 'Inspeksi',
      shortDescription: 'Pemeriksaan menyeluruh sistem suspensi',
      fullDescription: 'Kami melakukan diagnosa akurat untuk sistem suspensi Anda. Termasuk pemeriksaan shock absorber, spring, tie rod, dan komponen lainnya.',
      priceFrom: 150000,
      priceTo: 250000,
      durationMinutes: 60,
      benefits: 'Diagnosis akurat, laporan detail, transparansi harga',
      image: '/images/Servis Kaki-Kaki-1.jpeg'
    },
    {
      name: 'Ganti Shock Absorber',
      category: 'Penggantian',
      shortDescription: 'Penggantian shock absorber depan atau belakang',
      fullDescription: 'Mengganti shock absorber yang sudah aus dengan komponen baru berkualitas.',
      priceFrom: 500000,
      priceTo: 1500000,
      durationMinutes: 120,
      benefits: 'Kenyamanan berkendara kembali optimal, garansi spare part',
      image: '/images/Servis Kaki-Kaki-3.jpeg'
    },
    {
      name: 'Perawatan Rem',
      category: 'Perawatan',
      shortDescription: 'Inspeksi dan perawatan sistem pengereman',
      fullDescription: 'Pemeriksaan lengkap sistem rem dan penggantian kampas rem jika diperlukan.',
      priceFrom: 250000,
      priceTo: 800000,
      durationMinutes: 75,
      benefits: 'Keamanan berkendara terjamin, perpanjangan umur rem',
      image: ''
    },
    {
      name: 'Rekondisi Racksteer EPS/Hidrolik',
      category: 'Rekondisi',
      shortDescription: 'Perbaikan racksteer elektrik dan hidrolik',
      fullDescription: 'Bagian dari powersteering mobil dapat menimbulkan bunyi di jalan rusak untuk racksteer elektrik. Perbaikan kami meliputi perbaikan as steer dan pergantian Teflon/sealkit racksteer.',
      priceFrom: 500000,
      priceTo: 1500000,
      durationMinutes: 180,
      benefits: 'Setir kembali ringan, bebas bunyi, komponen awet',
      image: '/images/Servis Kaki-Kaki-2.jpeg'
    },
    {
      name: 'Rekondisi Shockbreaker',
      category: 'Rekondisi',
      shortDescription: 'Perbaikan shockbreaker bocor dan rusak',
      fullDescription: 'Shockbreaker sebagai penahan utama guncangan mobil dapat rusak seiring waktu. Apabila kerusakan masih kecil kami dapat memperbaiki shockbreaker serta penambahan angin sehingga rebound dan kompresi shock tetap bagus.',
      priceFrom: 400000,
      priceTo: 1200000,
      durationMinutes: 180,
      benefits: 'Kenyamanan berkendara kembali, handling stabil, biaya lebih hemat',
      image: '/images/Servis Kaki-Kaki-4.jpeg'
    },
    {
      name: 'Rekondisi Tie Rod, Ball Joint, Long Tie Rod, Link Stabil',
      category: 'Rekondisi',
      shortDescription: 'Perbaikan komponen kaki-kaki mobil',
      fullDescription: 'Komponen kaki-kaki ini berfungsi untuk menahan getaran yang terjadi pada mobil sehingga setir mobil tetap stabil ketika berjalan. Perbaikan kami meliputi press ulang, pemberian grease serta pergantian karet yang baru.',
      priceFrom: 350000,
      priceTo: 1000000,
      durationMinutes: 150,
      benefits: 'Setir stabil, getaran berkurang, komponen lebih awet',
      image: '/images/Servis Kaki-Kaki-5.jpeg'
    },
    {
      name: 'Penggantian Karet Suspensi Mobil',
      category: 'Penggantian',
      shortDescription: 'Ganti karet-karet suspensi yang aus',
      fullDescription: 'Karet-karet pada suspensi memiliki fungsi penting untuk menahan goncangan. Seiring berjalannya waktu karet-karet pada mobil akan mengalami kerusakan seperti pecah, getas, sobek dan kering.',
      priceFrom: 200000,
      priceTo: 600000,
      durationMinutes: 120,
      benefits: 'Getaran berkurang, suara kabin lebih senyap, handling presisi',
      image: '/images/Servis Kaki-Kaki-6.jpeg'
    },
    {
      name: 'Cuci Motor & Mobil, Car Polish & Detailing',
      category: 'Perawatan',
      shortDescription: 'Layanan cuci dan detailing profesional',
      fullDescription: 'Layanan pencucian motor dan mobil serta polish dan detailing profesional. Kami menggunakan produk berkualitas untuk hasil maksimal bagi kendaraan Anda.',
      priceFrom: 50000,
      priceTo: 500000,
      durationMinutes: 60,
      benefits: 'Kendaraan bersih maksimal, cat mengkilap, perlindungan ekstra',
      image: '/images/Polish and Coating-2.JPEG'
    }
  ];

  for (const service of services) {
    await db.run(
      'INSERT INTO services (name, category, shortDescription, fullDescription, priceFrom, priceTo, durationMinutes, benefits, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [service.name, service.category, service.shortDescription, service.fullDescription, service.priceFrom, service.priceTo, service.durationMinutes, service.benefits, service.image]
    );
  }

  console.log('Services seeded successfully');
}
