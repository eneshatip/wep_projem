# Gezentiler: Turizm Projesi

Türkiye'nin antik kentlerini, doğal güzelliklerini ve müzelerini tanıtan bir web sitesi. Mekan bilgileri SQLite veritabanından gelir, sayfalar bu bilgileri sunucunun API'si üzerinden gösterir.

## Kullanılan teknolojiler

- **Sunucu:** Node.js, Express
- **Veritabanı:** SQLite (`better-sqlite3`)
- **Arayüz:** HTML, CSS, JavaScript

## Kurulum ve çalıştırma

Gereken: [Node.js](https://nodejs.org) 22 veya üzeri. Veritabanı için ayrı bir kurulum gerekmez.

```powershell
git clone https://github.com/eneshatip/wep_projem.git
cd wep_projem
npm install
npm start
```

Tarayıcıda <http://localhost:3000> adresini aç. Sunucuyu kapatmak için terminalde `Ctrl+C` tuşlarına bas.

## Sayfalar

| Sayfa | İçerik |
|---|---|
| `ana-sayfa.html` | Mekanların slayt gösterisi |
| `antik-kentler.html`, `dogal-guzellikler.html`, `muzeler.html` | Kategorilere göre mekanlar, fotoğraflar ve detaylı açıklamalar |
| `gezi-rotalari.html` | Bölgelere göre tur önerileri |
| `unesco.html` | Türkiye'deki UNESCO Dünya Mirasları |
| `hakkimizda.html`, `iletisim.html` | Ekip ve iletişim bilgileri |
| `kaynakca.html` | Metinlerin ve fotoğrafların kaynakları |

Üst bardaki arama kutusu mekan adına ve şehre göre arar, seçilen mekanın kategori sayfasını açar.

## Klasör yapısı

```text
server.js             Sunucunun başlangıç dosyası
routes/mekanlar.js    API adresleri
db/database.js        Veritabanı bağlantısı ve tablo
db/seed.js            Örnek mekan verileri
turizm.db             SQLite veritabanı
public/               Sayfalar, stiller, betikler ve fotoğraflar
```

`public/js/bar.js` bütün sayfalardaki ortak üst barı ve menüyü oluşturur. Menüye link eklemek için bu dosyayı düzenle.

## API

| İstek | Açıklama |
|---|---|
| `GET /api/mekanlar` | Bütün mekanlar |
| `GET /api/mekanlar?kategori=antik` | Kategoriye göre (`antik`, `doga`, `muze`) |
| `GET /api/mekanlar?unesco=1` | UNESCO listesindeki mekanlar |
| `GET /api/mekanlar?arama=Salda` | Ada veya şehre göre arama |
| `GET /api/mekanlar/1` | Tek bir mekan |
| `POST /api/mekanlar` | Yeni mekan ekler (`ad`, `sehir` ve `kategori` zorunlu) |

## Mekan bilgilerini değiştirme

`db/seed.js` yalnızca veritabanı boşken çalışır. Dosyayı değiştirdikten sonra verileri yeniden yüklemek için:

```powershell
node -e "const db=require('./db/database'); db.exec('DELETE FROM mekanlar; DELETE FROM sqlite_sequence'); require('./db/seed')()"
```

Bu komut tablodaki bütün kayıtları siler ve `seed.js` içindekileri yükler. API ile sonradan eklenen mekanlar da silinir.

Bir mekanın ek fotoğrafları `public/js/mekanlar.js` dosyasının başındaki listeden gelir.

## Kaynaklar

Metinlerin ve fotoğrafların kaynakları ile lisans bilgileri sitedeki Kaynakça sayfasındadır.
