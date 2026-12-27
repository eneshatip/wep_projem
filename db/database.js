const Database = require('better-sqlite3');
const path = require('path');
const db = new Database(path.join(__dirname, '..', 'turizm.db'));
db.pragma('foreign_keys = ON');
db.exec('CREATE TABLE IF NOT EXISTS mekanlar (id INTEGER PRIMARY KEY AUTOINCREMENT, ad TEXT NOT NULL, sehir TEXT NOT NULL, bolge TEXT, kategori TEXT NOT NULL, kisa_aciklama TEXT, detayli_aciklama TEXT, giris_ucreti TEXT, ziyaret_saatleri TEXT, resim_yolu TEXT, unesco_mu INTEGER DEFAULT 0)');
module.exports = db;
