// Kategori sayfaları: mekanları veritabanından çekip resim ve yazılarıyla listeler
const sayfa = document.getElementById('mekan-sayfasi');
const liste = document.getElementById('mekan-listesi');
const mekanAlani = document.getElementById('mekanlar');

// Mekanların fotoğrafları (public/fotograflar klasöründen). seed.js'te ana fotoğraf seçilen
// tekrar gösterilmez, kalanlardan ilk ikisi yanına eklenir
const ekFotograflar = {
  'Efes Antik Kenti': ['efes-antik-kenti-2.webp', 'efesantikkenti1.webp'],
  'Göbeklitepe': ['gobeklitepe2.webp', 'gobeklitepe1.webp', 'gobeklitepe.webp'],
  'Pamukkale Travertenleri': ['pamukkale1.webp', 'pamukkale2.webp', 'pamukkale.webp'],
  'Kapadokya ve Göreme': ['goreme.webp', 'goreme1.webp'],
  'Salda Gölü': ['saldagolu1.webp', 'saldagolu2.webp'],
  'Sümela Manastırı': ['sumelamanastiri2.webp', 'sumelamanastiri1.webp', 'sumela-manastiri.webp'],
  'Anadolu Medeniyetleri Müzesi': ['anadolumedeniyet1.webp', 'anadolu-medeniyetleri.webp'],
  'Topkapı Sarayı Müzesi': ['topkapi-sarayi-muzesi.webp', 'topkapisarayi2.webp', 'topkapisarayi1.webp'],
};

function mekanEkle(m) {
  // Soldaki isim: tıklayınca mekanın başladığı yere iner
  const isim = document.createElement('a');
  isim.href = `#mekan-${m.id}`;
  isim.textContent = m.ad;
  liste.append(isim);

  const mekan = document.createElement('article');
  mekan.className = 'mekan';
  mekan.id = `mekan-${m.id}`;

  // Üst üste binen fotoğraflar
  const resimler = document.createElement('div');
  resimler.className = 'resimler';
  const ekler = (ekFotograflar[m.ad] || [])
    .map((dosya) => `fotograflar/${dosya}`)
    .filter((yol) => yol !== m.resim_yolu)
    .slice(0, 2);
  [m.resim_yolu, ...ekler].forEach((yol) => {
    const resim = document.createElement('img');
    resim.src = yol;
    resim.alt = m.ad;
    resimler.append(resim);
  });

  const yazilar = document.createElement('div');
  const baslik = document.createElement('h2');
  baslik.textContent = m.ad;
  const aciklama = document.createElement('p');
  aciklama.textContent = m.detayli_aciklama;
  yazilar.append(baslik, aciklama);

  mekan.append(resimler, yazilar);
  mekanAlani.append(mekan);
}

async function mekanlariYukle() {
  try {
    const yanit = await fetch(`/api/mekanlar?kategori=${sayfa.dataset.kategori}`);
    if (!yanit.ok) throw new Error(`Sunucu hatası: ${yanit.status}`);

    const mekanlar = await yanit.json();
    mekanlar.forEach(mekanEkle);

    // Gezi rotalarından gelindiyse (antik-kentler.html#mekan-1) o mekana in
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  } catch (err) {
    console.error('Mekanlar yüklenemedi:', err);
    mekanAlani.textContent = 'Mekanlar yüklenirken bir sorun oluştu.';
  }
}

mekanlariYukle();
