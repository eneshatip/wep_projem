// Mekan ekleme formunu yakalayıp JSON olarak POST /api/mekanlar ucuna gönderir
const form = document.getElementById('mekan-formu');
const kaydetDugme = document.getElementById('kaydet-dugme');
const durumKutusu = document.getElementById('durum');

const kategoriSayfalari = {
  antik: 'antik-kentler.html',
  doga: 'dogal-guzellikler.html',
  muze: 'muzeler.html',
};

// Kullanıcıya başarı veya hata mesajını güvenli biçimde (XSS olmadan) gösterir
function durumGoster(tip, mesaj, mekanLinki = null) {
  durumKutusu.hidden = false;
  durumKutusu.className = `durum-mesaji ${tip}`;
  durumKutusu.replaceChildren();

  const metin = document.createElement('span');
  metin.textContent = mesaj;
  durumKutusu.append(metin);

  if (mekanLinki) {
    const link = document.createElement('a');
    link.href = mekanLinki;
    link.textContent = 'Eklenen mekanı gör →';
    durumKutusu.append(link);
  }
}

form.addEventListener('submit', async (e) => {
  // Tarayıcının sayfayı yenileyen varsayılan form gönderimini durdurur
  e.preventDefault();

  const ekFotoMetni = document.getElementById('ek_fotograflar').value.trim();
  const ekFotograflar = ekFotoMetni
    ? ekFotoMetni.split(',').map((yol) => yol.trim()).filter(Boolean)
    : [];

  // Backend'deki POST /api/mekanlar ucunun beklediği JSON nesnesini hazırlar
  const yeniMekan = {
    ad: document.getElementById('ad').value.trim(),
    sehir: document.getElementById('sehir').value.trim(),
    bolge: document.getElementById('bolge').value || null,
    kategori: document.getElementById('kategori').value,
    kisa_aciklama: document.getElementById('kisa_aciklama').value.trim() || null,
    detayli_aciklama: document.getElementById('detayli_aciklama').value.trim() || null,
    giris_ucreti: document.getElementById('giris_ucreti').value.trim() || null,
    ziyaret_saatleri: document.getElementById('ziyaret_saatleri').value.trim() || null,
    resim_yolu: document.getElementById('resim_yolu').value.trim() || 'fotograflar/kapadokyavegoreme.webp',
    unesco_mu: document.getElementById('unesco_mu').checked ? 1 : 0,
    ek_fotograflar: ekFotograflar,
  };

  // İstek giderken çift tıklamayla aynı kaydın 2 kez eklenmesini engeller
  kaydetDugme.disabled = true;
  kaydetDugme.textContent = 'Kaydediliyor...';

  try {
    const yanit = await fetch('/api/mekanlar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(yeniMekan),
    });

    const veri = await yanit.json();

    if (!yanit.ok) {
      durumGoster('hata', veri.hata || 'Mekan kaydedilemedi.');
      return;
    }

    // Kategori sayfasına yeni kaydın #mekan-ID çapasıyla doğrudan link üretir
    const hedefSayfa = kategoriSayfalari[yeniMekan.kategori] || 'ana-sayfa.html';
    durumGoster('basarili', `${veri.mesaj} (ID: ${veri.id})`, `${hedefSayfa}#mekan-${veri.id}`);
    form.reset();
  } catch (err) {
    console.error('Mekan ekleme hatası:', err);
    durumGoster('hata', 'Sunucuya bağlanılamadı. Sunucunun çalıştığından emin olun.');
  } finally {
    kaydetDugme.disabled = false;
    kaydetDugme.textContent = 'Mekanı Kaydet';
  }
});
