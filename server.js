const express = require('express');
const path = require('path');
const ornekVerileriYukle = require('./db/seed');
const mekanlarRouter = require('./routes/mekanlar');
const rotalarRouter = require('./routes/rotalar'); // [YENİ]

const app = express();
const PORT = process.env.PORT || 3000;

// Veritabanı boşsa örnek mekanları, ek fotoğrafları ve rotaları yükle
ornekVerileriYukle();

// [YENİ] İstek Loglama Middleware'i: gelen istekleri, durum kodunu ve süresini gösterir
app.use((req, res, next) => {
  const baslangic = Date.now();
  res.on('finish', () => {
    const sure = Date.now() - baslangic;
    const saat = new Date().toLocaleTimeString('tr-TR');
    console.log(`[${saat}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${sure} ms)`);
  });
  next();
});

// JSON gövdeli POST/PUT isteklerini req.body nesnesine çevirir
app.use(express.json());

// express.static'ten ÖNCE tanımlı ki "/" adresi her zaman ana-sayfa.html açsın
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'ana-sayfa.html'));
});

// Statik frontend dosyalarını (HTML, CSS, JS, WebP) servis eder
app.use(express.static(path.join(__dirname, 'public')));

// API Rotaları
app.use('/api/mekanlar', mekanlarRouter);
app.use('/api/rotalar', rotalarRouter); // [YENİ]

// [YENİ] Tanımsız API adresleri için standart JSON 404 yanıtı
app.use('/api', (req, res) => {
  res.status(404).json({ hata: 'İstenen API uç noktası bulunamadı.' });
});

// [YENİ] Merkezi Hata Yakalama Middleware'i (4 parametreli olmak zorunda)
app.use((err, req, res, next) => {
  console.error('Sunucu Hatası:', err.message);

  // Geçersiz JSON gönderildiyse 400 dön
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ hata: 'Geçersiz JSON formatı gönderildi.' });
  }

  // SQLite yabancı anahtar ihlali (ör. olmayan mekan_id ile rota durağı eklemek)
  if (err.code === 'SQLITE_CONSTRAINT_FOREIGNKEY') {
    return res.status(400).json({ hata: 'İlişkili kayıt bulunamadı (Foreign Key hatası).' });
  }

  res.status(500).json({ hata: 'Sunucu tarafında beklenmeyen bir hata oluştu.' });
});

app.listen(PORT, () => {
  console.log(`Sunucu çalışıyor: http://localhost:${PORT}`);
});
