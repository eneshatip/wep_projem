// UNESCO listesindeki mekanları veritabanından çekip kart olarak gösterir
const unescoAlani = document.getElementById('unesco-mekanlar');

const sayfalar = {
  antik: 'antik-kentler.html',
  doga: 'dogal-guzellikler.html',
  muze: 'muzeler.html',
};

async function unescoYukle() {
  try {
    const yanit = await fetch('/api/mekanlar?unesco=1');
    if (!yanit.ok) throw new Error(`Sunucu hatası: ${yanit.status}`);

    const mekanlar = await yanit.json();
    mekanlar.forEach((m) => {
      const kart = document.createElement('a');
      kart.href = `${sayfalar[m.kategori] || 'ana-sayfa.html'}#mekan-${m.id}`;

      const resim = document.createElement('img');
      resim.src = m.resim_yolu;
      resim.alt = '';

      const ad = document.createElement('strong');
      ad.textContent = m.ad;
      const sehir = document.createElement('small');
      sehir.textContent = m.sehir;

      kart.append(resim, ad, sehir);
      unescoAlani.append(kart);
    });
  } catch (err) {
    console.error('UNESCO mekanları yüklenemedi:', err);
    unescoAlani.textContent = 'Mekanlar yüklenirken bir sorun oluştu.';
  }
}

unescoYukle();
