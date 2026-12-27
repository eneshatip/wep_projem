const express = require('express');
const router = express.Router();
const db = require('../db/database');

router.get('/', (req, res) => {
  const { kategori, unesco, arama } = req.query;
  const kosullar = [];
  const parametreler = [];

  if (kategori) {
    kosullar.push('LOWER(kategori) = LOWER(?)');
    parametreler.push(kategori.trim());
  }

  if (unesco === '1' || unesco === 'true') {
    kosullar.push('unesco_mu = 1');
  }

  if (arama) {
    kosullar.push('(ad LIKE ? OR sehir LIKE ?)');
    const aranan = `%${arama.trim()}%`;
    parametreler.push(aranan, aranan);
  }

  let sql = 'SELECT * FROM mekanlar';
  if (kosullar.length > 0) {
    sql += ' WHERE ' + kosullar.join(' AND ');
  }
  sql += ' ORDER BY id ASC';

  try {
    const mekanlar = db.prepare(sql).all(...parametreler);
    res.json(mekanlar);
  } catch (err) {
    res.status(500).json({ hata: 'Mekanlar alınırken bir sorun oluştu.' });
  }
});

router.get('/:id', (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ hata: 'Geçersiz mekan ID değeri.' });
  }

  try {
    const mekan = db.prepare('SELECT * FROM mekanlar WHERE id = ?').get(id);
    if (!mekan) {
      return res.status(404).json({ hata: 'Mekan bulunamadı.' });
    }
    res.json(mekan);
  } catch (err) {
    res.status(500).json({ hata: 'Mekan detayı alınırken bir sorun oluştu.' });
  }
});

router.post('/', (req, res) => {
  const {
    ad,
    sehir,
    bolge = null,
    kategori,
    kisa_aciklama = null,
    detayli_aciklama = null,
    giris_ucreti = null,
    ziyaret_saatleri = null,
    resim_yolu = null,
    unesco_mu = 0,
  } = req.body;

  if (!ad || !sehir || !kategori) {
    return res.status(400).json({ hata: 'ad, sehir ve kategori alanları zorunludur.' });
  }

  try {
    const stmt = db.prepare(`
      INSERT INTO mekanlar (
        ad, sehir, bolge, kategori, kisa_aciklama,
        detayli_aciklama, giris_ucreti, ziyaret_saatleri,
        resim_yolu, unesco_mu
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const sonuc = stmt.run(
      ad.trim(),
      sehir.trim(),
      bolge,
      kategori.trim(),
      kisa_aciklama,
      detayli_aciklama,
      giris_ucreti,
      ziyaret_saatleri,
      resim_yolu,
      unesco_mu ? 1 : 0
    );

    res.status(201).json({
      mesaj: 'Mekan başarıyla eklendi.',
      id: sonuc.lastInsertRowid,
    });
  } catch (err) {
    res.status(500).json({ hata: 'Mekan eklenirken veritabanı hatası oluştu.' });
  }
});

router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ hata: 'Geçersiz mekan ID.' });
  }
  const sonuc = db.prepare('DELETE FROM mekanlar WHERE id = ?').run(id);
  if (sonuc.changes === 0) {
    return res.status(404).json({ hata: 'Silinecek mekan bulunamadı.' });
  }
  res.json({ mesaj: 'Mekan silindi.', id });
});

module.exports = router;
