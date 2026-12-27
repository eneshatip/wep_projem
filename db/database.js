const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, '..', 'turizm.db'));

// Foreign Key (yabancı anahtar) kısıtlarını aktif eder
db.pragma('foreign_keys = ON');

db.exec(`
  CREATE TABLE IF NOT EXISTS mekanlar (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ad TEXT NOT NULL,
    sehir TEXT NOT NULL,
    bolge TEXT,
    kategori TEXT NOT NULL,
    kisa_aciklama TEXT,
    detayli_aciklama TEXT,
    giris_ucreti TEXT,
    ziyaret_saatleri TEXT,
    resim_yolu TEXT,
    unesco_mu INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS mekan_fotograflari (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    mekan_id INTEGER NOT NULL,
    resim_yolu TEXT NOT NULL,
    sira INTEGER DEFAULT 1,
    FOREIGN KEY (mekan_id) REFERENCES mekanlar(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS rotalar (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ad TEXT NOT NULL,
    bolge TEXT NOT NULL,
    sure_gun INTEGER NOT NULL,
    aciklama TEXT
  );

  CREATE TABLE IF NOT EXISTS rota_duraklari (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    rota_id INTEGER NOT NULL,
    mekan_id INTEGER NOT NULL,
    gun_no INTEGER NOT NULL DEFAULT 1,
    sira INTEGER NOT NULL DEFAULT 1,
    notlar TEXT,
    FOREIGN KEY (rota_id) REFERENCES rotalar(id) ON DELETE CASCADE,
    FOREIGN KEY (mekan_id) REFERENCES mekanlar(id) ON DELETE CASCADE
  );
`);

module.exports = db;
