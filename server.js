const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3000;

// Ara yazılımlar (Middleware)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// SQLite veritabanı bağlantısı
const db = new sqlite3.Database(path.join(__dirname, 'turizm.db'), (err) => {
  if (err) {
    console.error('Veritabanı bağlantı hatası:', err.message);
  } else {
    console.log('SQLite (turizm.db) bağlantısı başarılı.');
  }
});

// Yabancı anahtar (Foreign Key) desteğini aç ve tabloları oluştur
db.serialize(() => {
  db.run('PRAGMA foreign_keys = ON');

  db.run(`
    CREATE TABLE IF NOT EXISTS mekanlar (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ad TEXT NOT NULL,
      sehir TEXT NOT NULL,
      bolge TEXT NOT NULL,
      kategori TEXT NOT NULL, -- 'antik', 'muze', 'doga'
      unesco INTEGER DEFAULT 0, -- 1: Evet, 0: Hayır
      unesco_yili INTEGER,
      kisa_aciklama TEXT NOT NULL,
      aciklama TEXT NOT NULL,
      giris_ucreti TEXT DEFAULT 'Ücretsiz',
      ziyaret_saatleri TEXT DEFAULT '08:30 - 17:30',
      resim_yolu TEXT DEFAULT '/img/varsayilan.jpg'
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS yorumlar (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      mekan_id INTEGER NOT NULL,
      kullanici_adi TEXT NOT NULL,
      puan INTEGER NOT NULL CHECK(puan >= 1 AND puan <= 5),
      yorum TEXT NOT NULL,
      tarih DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (mekan_id) REFERENCES mekanlar(id) ON DELETE CASCADE
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS gezi_plani (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      mekan_id INTEGER NOT NULL UNIQUE,
      notlar TEXT DEFAULT '',
      eklenme_tarihi DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (mekan_id) REFERENCES mekanlar(id) ON DELETE CASCADE
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS mesajlar (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ad_soyad TEXT NOT NULL,
      email TEXT NOT NULL,
      konu TEXT NOT NULL,
      mesaj TEXT NOT NULL,
      tarih DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Tablo boşsa başlangıç verilerini (seed) ekle
  db.get('SELECT COUNT(*) AS sayi FROM mekanlar', (err, row) => {
    if (!err && row && row.sayi === 0) {
      const ornekMekanlar = [
        [
          'Efes Antik Kenti', 'İzmir', 'Ege', 'antik', 1, 2015,
          'Celsus Kütüphanesi ve Büyük Tiyatro ile antik dünyanın en görkemli liman kenti.',
          'Selçuk ilçesinde yer alan Efes, Helenistik ve Roma dönemlerinin en iyi korunmuş antik kentlerinden biridir. Celsus Kütüphanesi, Artemis Tapınağı kalıntıları ve Yamaç Evler başlıca duraklardır.',
          'MüzeKart Geçerli', '08:00 - 18:30', '/img/efes.jpg'
        ],
        [
          'Göbeklitepe', 'Şanlıurfa', 'Güneydoğu Anadolu', 'antik', 1, 2018,
          '12 bin yıllık tarihiyle bilinen en eski anıtsal tapınak kompleksi.',
          'Neolitik döneme ait T biçimli dikilitaşlarıyla insanlık tarihinin sıfır noktası olarak kabul edilir. Arkeolojik alan modern yürüyüş yolları ve karşılama merkeziyle gezilebilir.',
          'MüzeKart Geçerli', '08:30 - 17:00', '/img/gobeklitepe.jpg'
        ],
        [
          'Topkapı Sarayı Müzesi', 'İstanbul', 'Marmara', 'muze', 1, 1985,
          'Osmanlı İmparatorluğu’nun yaklaşık 400 yıl boyunca yönetim merkezi.',
          'Tarihi Yarımada’da yer alan saray; Harem, Kutsal Emanetler, Hazine Dairesi ve dört büyük avlusuyla Osmanlı kültür ve devlet yapısını yakından tanıma imkanı sunar.',
          'Biletli Giriş', '09:00 - 17:30 (Salı Kapalı)', '/img/topkapi.jpg'
        ],
        [
          'Anadolu Medeniyetleri Müzesi', 'Ankara', 'İç Anadolu', 'muze', 0, null,
          'Paleolitik çağdan Osmanlı dönemine uzanan eşsiz Anadolu arkeoloji koleksiyonu.',
          'Ankara Kalesi eteklerinde, tarihi Mahmut Paşa Bedesteni içinde yer alır. Hitit, Frig, Urartu ve Çatalhöyük eserleri kronolojik düzenle sergilenir.',
          'MüzeKart Geçerli', '08:30 - 17:30', '/img/anadolu-medeniyetleri.jpg'
        ],
        [
          'Sümela Manastırı', 'Trabzon', 'Karadeniz', 'muze', 0, null,
          'Karadağ’ın sarp yamacına kurulmuş, freskleriyle ünlü tarihi manastır.',
          'Maçka ilçesindeki Altındere Vadisi Milli Parkı içinde yer alır. Kaya kilisesi, şapelleri, kütüphanesi ve vadi manzarasıyla Karadeniz’in simge yapılarındandır.',
          'MüzeKart Geçerli', '08:00 - 17:00', '/img/sumela.jpg'
        ],
        [
          'Kapadokya ve Göreme', 'Nevşehir', 'İç Anadolu', 'doga', 1, 1985,
          'Peri bacaları, yeraltı şehirleri ve gün doğumu balon turlarıyla benzersiz coğrafya.',
          'Volkanik tüflerin milyonlarca yıl boyunca aşınmasıyla oluşan vadiler, kaya oyma kiliseler ve Göreme Açık Hava Müzesi bölgenin başlıca çekim noktalarıdır.',
          'Açık Alan Ücretsiz / Müzeler Biletli', '24 Saat Açık', '/img/kapadokya.jpg'
        ],
        [
          'Pamukkale Travertenleri', 'Denizli', 'Ege', 'doga', 1, 1988,
          'Termal suların oluşturduğu bembeyaz kalker teraslar ve Hierapolis kalıntıları.',
          'Doğal termal kaynakların yüzeye çıkmasıyla oluşan beyaz traverten havuzları ve hemen üzerindeki Hierapolis Antik Kenti aynı yürüyüş rotasında gezilebilir.',
          'MüzeKart Geçerli', '08:00 - 18:00', '/img/pamukkale.jpg'
        ],
        [
          'Salda Gölü', 'Burdur', 'Akdeniz', 'doga', 0, null,
          'Turkuaz suları ve beyaz kumlarıyla Türkiye’nin en derin tektonik göllerinden biri.',
          'Yeşilova ilçesinde bulunan göl, sahip olduğu hidromanyezit mineral yapısı sayesinde berrak turkuaz rengiyle dikkat çeker ve doğa fotoğrafçılığı için idealdir.',
          'Ücretsiz', '24 Saat Açık', '/img/salda.jpg'
        ]
      ];

      const stmt = db.prepare(`
        INSERT INTO mekanlar
        (ad, sehir, bolge, kategori, unesco, unesco_yili, kisa_aciklama, aciklama, giris_ucreti, ziyaret_saatleri, resim_yolu)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);

      ornekMekanlar.forEach((mekan) => stmt.run(mekan));
      stmt.finalize();
      console.log('8 örnek mekan veritabanına eklendi.');
    }
  });
});

// ==================== API UÇ NOKTALARI ====================

// 1) Ana sayfa istatistikleri
app.get('/api/istatistikler', (req, res) => {
  const sql = `
    SELECT
      (SELECT COUNT(*) FROM mekanlar) AS toplam_mekan,
      (SELECT COUNT(DISTINCT sehir) FROM mekanlar) AS toplam_sehir,
      (SELECT COUNT(*) FROM mekanlar WHERE unesco = 1) AS unesco_sayisi,
      (SELECT COUNT(*) FROM yorumlar) AS toplam_yorum
  `;
  db.get(sql, [], (err, row) => {
    if (err) return res.status(500).json({ hata: 'İstatistikler alınamadı.' });
    res.json(row);
  });
});

// 2) Mekanları listeleme ve filtreleme (?kategori=&sehir=&unesco=1&ara=)
app.get('/api/mekanlar', (req, res) => {
  const { kategori, sehir, unesco, ara } = req.query;
  let sql = 'SELECT * FROM mekanlar WHERE 1=1';
  const params = [];

  if (kategori) {
    sql += ' AND kategori = ?';
    params.push(kategori);
  }
  if (sehir) {
    sql += ' AND sehir LIKE ?';
    params.push(`%${sehir}%`);
  }
  if (unesco === '1') {
    sql += ' AND unesco = 1';
  }
  if (ara) {
    sql += ' AND (ad LIKE ? OR sehir LIKE ? OR kisa_aciklama LIKE ?)';
    params.push(`%${ara}%`, `%${ara}%`, `%${ara}%`);
  }

  sql += ' ORDER BY id DESC';

  db.all(sql, params, (err, rows) => {
    if (err) return res.status(500).json({ hata: 'Mekanlar listelenemedi.' });
    res.json(rows);
  });
});

// 3) Tek mekan detayı + o mekana ait yorumlar
app.get('/api/mekanlar/:id', (req, res) => {
  const mekanId = req.params.id;

  db.get('SELECT * FROM mekanlar WHERE id = ?', [mekanId], (err, mekan) => {
    if (err) return res.status(500).json({ hata: 'Mekan bilgisi alınamadı.' });
    if (!mekan) return res.status(404).json({ hata: 'Mekan bulunamadı.' });

    db.all(
      'SELECT * FROM yorumlar WHERE mekan_id = ? ORDER BY tarih DESC',
      [mekanId],
      (yorumErr, yorumlar) => {
        if (yorumErr) return res.status(500).json({ hata: 'Yorumlar alınamadı.' });

        const ortalamaPuan = yorumlar.length
          ? (yorumlar.reduce((t, y) => t + y.puan, 0) / yorumlar.length).toFixed(1)
          : null;

        res.json({ ...mekan, ortalama_puan: ortalamaPuan, yorumlar });
      }
    );
  });
});

// 4) Yeni mekan ekleme (mekan-ekle.html)
app.post('/api/mekanlar', (req, res) => {
  const {
    ad, sehir, bolge, kategori, unesco, unesco_yili,
    kisa_aciklama, aciklama, giris_ucreti, ziyaret_saatleri, resim_yolu
  } = req.body;

  if (!ad || !sehir || !bolge || !kategori || !kisa_aciklama || !aciklama) {
    return res.status(400).json({ hata: 'Lütfen zorunlu alanları doldurun.' });
  }

  const sql = `
    INSERT INTO mekanlar
    (ad, sehir, bolge, kategori, unesco, unesco_yili, kisa_aciklama, aciklama, giris_ucreti, ziyaret_saatleri, resim_yolu)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const params = [
    ad.trim(),
    sehir.trim(),
    bolge.trim(),
    kategori,
    unesco ? 1 : 0,
    unesco && unesco_yili ? Number(unesco_yili) : null,
    kisa_aciklama.trim(),
    aciklama.trim(),
    giris_ucreti || 'Belirtilmedi',
    ziyaret_saatleri || '08:30 - 17:30',
    resim_yolu || '/img/varsayilan.jpg'
  ];

  db.run(sql, params, function (err) {
    if (err) return res.status(500).json({ hata: 'Mekan eklenirken hata oluştu.' });
    res.status(201).json({ id: this.lastID, mesaj: 'Mekan başarıyla eklendi.' });
  });
});

// 5) Mekana yorum ekleme (mekan-detay.html)
app.post('/api/yorumlar', (req, res) => {
  const { mekan_id, kullanici_adi, puan, yorum } = req.body;

  if (!mekan_id || !kullanici_adi || !puan || !yorum) {
    return res.status(400).json({ hata: 'Tüm yorum alanları zorunludur.' });
  }

  db.run(
    'INSERT INTO yorumlar (mekan_id, kullanici_adi, puan, yorum) VALUES (?, ?, ?, ?)',
    [mekan_id, kullanici_adi.trim(), Number(puan), yorum.trim()],
    function (err) {
      if (err) return res.status(500).json({ hata: 'Yorum kaydedilemedi.' });
      res.status(201).json({ id: this.lastID, mesaj: 'Yorumunuz eklendi.' });
    }
  );
});

// 6) Kişisel gezi planını listeleme (gezi-rotalari.html)
app.get('/api/gezi-plani', (req, res) => {
  const sql = `
    SELECT gp.id AS plan_id, gp.notlar, gp.eklenme_tarihi, m.*
    FROM gezi_plani gp
    INNER JOIN mekanlar m ON gp.mekan_id = m.id
    ORDER BY gp.eklenme_tarihi DESC
  `;
  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).json({ hata: 'Gezi planı alınamadı.' });
    res.json(rows);
  });
});

// 7) Gezi planına mekan ekleme
app.post('/api/gezi-plani', (req, res) => {
  const { mekan_id, notlar } = req.body;
  if (!mekan_id) return res.status(400).json({ hata: 'Mekan ID gerekli.' });

  db.run(
    'INSERT INTO gezi_plani (mekan_id, notlar) VALUES (?, ?)',
    [mekan_id, notlar || ''],
    function (err) {
      if (err) {
        if (err.message.includes('UNIQUE')) {
          return res.status(409).json({ hata: 'Bu mekan zaten gezi planınızda var.' });
        }
        return res.status(500).json({ hata: 'Plana eklenemedi.' });
      }
      res.status(201).json({ id: this.lastID, mesaj: 'Mekan gezi planınıza eklendi.' });
    }
  );
});

// 8) Gezi planından mekan çıkarma
app.delete('/api/gezi-plani/:planId', (req, res) => {
  db.run('DELETE FROM gezi_plani WHERE id = ?', [req.params.planId], function (err) {
    if (err) return res.status(500).json({ hata: 'Silme işlemi başarısız.' });
    if (this.changes === 0) return res.status(404).json({ hata: 'Kayıt bulunamadı.' });
    res.json({ mesaj: 'Mekan gezi planından kaldırıldı.' });
  });
});

// 9) İletişim formu kaydetme (iletisim.html)
app.post('/api/iletisim', (req, res) => {
  const { ad_soyad, email, konu, mesaj } = req.body;

  if (!ad_soyad || !email || !konu || !mesaj) {
    return res.status(400).json({ hata: 'Lütfen tüm alanları doldurun.' });
  }

  db.run(
    'INSERT INTO mesajlar (ad_soyad, email, konu, mesaj) VALUES (?, ?, ?, ?)',
    [ad_soyad.trim(), email.trim(), konu.trim(), mesaj.trim()],
    function (err) {
      if (err) return res.status(500).json({ hata: 'Mesaj kaydedilemedi.' });
      res.status(201).json({ id: this.lastID, mesaj: 'Mesajınız başarıyla iletildi.' });
    }
  );
});

// Sunucuyu başlat
app.listen(PORT, () => {
  console.log(`Sunucu http://localhost:${PORT} adresinde çalışıyor.`);
});
