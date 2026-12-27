const express = require('express');
const router = express.Router();
const db = require('../db/database');

// Yardımcı fonksiyon: Belirli bir rotanın duraklarını mekan bilgileriyle birleştirip sıralı getirir
function rotaDuraklariniGetir(rotaId) {
  return db
    .prepare(`
      SELECT
        rd.gun_no,
        rd.sira,
        rd.notlar,
        m.id AS mekan_id,
        m.ad AS mekan_adi,
        m.sehir,
        m.kategori,
        m.resim_yolu
      FROM rota_duraklari rd
      INNER JOIN mekanlar m ON m.id = rd.mekan_id
      WHERE rd.rota_id = ?
      ORDER BY rd.gun_no ASC, rd.sira ASC
    `)
    .all(rotaId);
}

// GET /api/rotalar -> Tüm gezi rotalarını duraklarıyla birlikte listele
router.get('/', (req, res, next) => {
  try {
    const rotalar = db.prepare('SELECT * FROM rotalar ORDER BY id ASC').all();

    const detayliRotalar = rotalar.map((rota) => ({
      ...rota,
      duraklar: rotaDuraklariniGetir(rota.id),
    }));

    res.json(detayliRotalar);
  } catch (err) {
    next(err);
  }
});

// GET /api/rotalar/:id -> Tek bir rotanın detayını ve duraklarını getir
router.get('/:id', (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ hata: 'Geçersiz rota ID değeri.' });
  }

  try {
    const rota = db.prepare('SELECT * FROM rotalar WHERE id = ?').get(id);
    if (!rota) {
      return res.status(404).json({ hata: 'Gezi rotası bulunamadı.' });
    }

    res.json({
      ...rota,
      duraklar: rotaDuraklariniGetir(rota.id),
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/rotalar -> Yeni gezi rotası ve duraklarını oluştur
router.post('/', (req, res, next) => {
  const { ad, bolge, sure_gun, aciklama = null, duraklar = [] } = req.body;
  const gunSayisi = Number(sure_gun);

  if (!ad || !bolge || !Number.isInteger(gunSayisi) || gunSayisi <= 0) {
    return res.status(400).json({
      hata: 'ad, bolge ve pozitif tam sayı sure_gun alanları zorunludur.',
    });
  }

  try {
    const rotaEkle = db.prepare(
      'INSERT INTO rotalar (ad, bolge, sure_gun, aciklama) VALUES (?, ?, ?, ?)'
    );
    const durakEkle = db.prepare(
      'INSERT INTO rota_duraklari (rota_id, mekan_id, gun_no, sira, notlar) VALUES (?, ?, ?, ?, ?)'
    );

    const kaydetIslem = db.transaction(() => {
      const sonuc = rotaEkle.run(ad.trim(), bolge.trim(), gunSayisi, aciklama);
      const rotaId = sonuc.lastInsertRowid;

      if (Array.isArray(duraklar)) {
        duraklar.forEach((d, index) => {
          durakEkle.run(
            rotaId,
            Number(d.mekan_id),
            Number(d.gun_no) || 1,
            Number(d.sira) || index + 1,
            d.notlar || null
          );
        });
      }

      return rotaId;
    });

    const yeniId = kaydetIslem();
    res.status(201).json({ mesaj: 'Gezi rotası oluşturuldu.', id: yeniId });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
