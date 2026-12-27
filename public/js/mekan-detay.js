// Mekan detaylarını (GET /api/mekanlar/:id) gösterir, düzenleme (PUT) ve silme (DELETE) işlemlerini yönetir
const mekanSecici = document.getElementById('mekan-secici');
const durumKutusu = document.getElementById('durum');
const detayIcerik = document.getElementById('detay-icerik');
const mekanBaslik = document.getElementById('mekan-baslik');
const rozetler = document.getElementById('rozetler');
const galeri = document.getElementById('galeri');
const bilgiIzgara = document.getElementById('bilgi-izgara');
const detayAciklama = document.getElementById('detay-aciklama');
const rotalarBolumu = document.getElementById('rotalar-bolumu');
const rotalarListesi = document.getElementById('rotalar-listesi');

const duzenleAcDugme = document.getElementById('duzenle-ac-dugme');
const silDugme = document.getElementById('sil-dugme');
const duzenleKart = document.getElementById('duzenle-kart');
const duzenleFormu = document.getElementById('duzenle-formu');
const duzenleIptal = document.getElementById('duzenle-iptal');
const guncelleDugme = document.getElementById('guncelle-dugme');

const kategoriAdlari = {
  antik: 'Antik Kentler',
  doga: 'Doğal Güzellikler',
  muze: 'Müzeler',
};

let aktifMekan = null;

function durumGoster(tip, mesaj) {
  durumKutusu.hidden = false;
  durumKutusu.className = `durum-mesaji ${tip}`;
  durumKutusu.textContent = mesaj;
}

function durumGizle() {
  durumKutusu.hidden = true;
}

function bilgiKutusuOlustur(etiket, deger) {
  const kutu = document.createElement('div');
  kutu.className = 'bilgi-kutusu';

  const baslik = document.createElement('strong');
  baslik.textContent = etiket;

  const yazi = document.createElement('span');
  yazi.textContent = deger || 'Belirtilmemiş';

  kutu.append(baslik, yazi);
  return kutu;
}

function mekaniEkranaBas(m) {
  aktifMekan = m;
  detayIcerik.hidden = false;
  mekanBaslik.textContent = m.ad;

  // Rozetler (kategori, şehir, UNESCO)
  rozetler.replaceChildren();
  [kategoriAdlari[m.kategori] || m.kategori, m.sehir, m.bolge].filter(Boolean).forEach((metin) => {
    const rozet = document.createElement('span');
    rozet.className = 'rozet';
    rozet.textContent = metin;
    rozetler.append(rozet);
  });

  if (m.unesco_mu) {
    const unesco = document.createElement('span');
    unesco.className = 'rozet unesco';
    unesco.textContent = 'UNESCO Dünya Mirası';
    rozetler.append(unesco);
  }

  // Galeri (ana fotoğraf + ek fotoğraflar, tekrar etmeden)
  galeri.replaceChildren();
  const tumFotolar = [...new Set([m.resim_yolu, ...(m.ek_fotograflar || [])].filter(Boolean))];
  tumFotolar.forEach((yol) => {
    const img = document.createElement('img');
    img.src = yol;
    img.alt = m.ad;
    galeri.append(img);
  });

  // Bilgi kartları
  bilgiIzgara.replaceChildren(
    bilgiKutusuOlustur('Şehir / Bölge', [m.sehir, m.bolge].filter(Boolean).join(' - ')),
    bilgiKutusuOlustur('Giriş Ücreti', m.giris_ucreti),
    bilgiKutusuOlustur('Ziyaret Saatleri', m.ziyaret_saatleri)
  );

  detayAciklama.textContent = m.detayli_aciklama || m.kisa_aciklama || 'Açıklama bulunmuyor.';

  // Bağlı gezi rotaları (varsa)
  rotalarListesi.replaceChildren();
  const rotalar = m.bagli_rotalar || [];
  if (rotalar.length > 0) {
    rotalarBolumu.hidden = false;
    rotalar.forEach((r) => {
      const li = document.createElement('li');
      li.textContent = `${r.ad} (${r.sure_gun} gün — ${r.gun_no}. gün durağı)`;
      rotalarListesi.append(li);
    });
  } else {
    rotalarBolumu.hidden = true;
  }

  formuDoldur(m);
}

function formuDoldur(m) {
  document.getElementById('d-ad').value = m.ad || '';
  document.getElementById('d-sehir').value = m.sehir || '';
  document.getElementById('d-bolge').value = m.bolge || '';
  document.getElementById('d-kategori').value = m.kategori || 'antik';
  document.getElementById('d-kisa_aciklama').value = m.kisa_aciklama || '';
  document.getElementById('d-detayli_aciklama').value = m.detayli_aciklama || '';
  document.getElementById('d-giris_ucreti').value = m.giris_ucreti || '';
  document.getElementById('d-ziyaret_saatleri').value = m.ziyaret_saatleri || '';
  document.getElementById('d-resim_yolu').value = m.resim_yolu || '';
  document.getElementById('d-unesco_mu').checked = Boolean(m.unesco_mu);
}

async function mekanDetayiniYukle(id) {
  durumGizle();
  duzenleKart.hidden = true;

  try {
    const yanit = await fetch(`/api/mekanlar/${id}`);
    const veri = await yanit.json();

    if (!yanit.ok) {
      detayIcerik.hidden = true;
      durumGoster('hata', veri.hata || 'Mekan detayı alınamadı.');
      return;
    }

    mekaniEkranaBas(veri);
    // Sayfa yenilendiğinde aynı mekanın açık kalması için URL'i güncelle
    history.replaceState(null, '', `?id=${id}`);
  } catch (err) {
    console.error('Detay yükleme hatası:', err);
    durumGoster('hata', 'Sunucuya bağlanılamadı.');
  }
}

async function listeyiYukle(seciliId = null) {
  try {
    const yanit = await fetch('/api/mekanlar');
    if (!yanit.ok) throw new Error(`Sunucu hatası: ${yanit.status}`);

    const mekanlar = await yanit.json();
    mekanSecici.replaceChildren();

    if (mekanlar.length === 0) {
      detayIcerik.hidden = true;
      duzenleKart.hidden = true;
      durumGoster('hata', 'Henüz kayıtlı mekan bulunmuyor.');
      return;
    }

    mekanlar.forEach((m) => {
      const secenek = document.createElement('option');
      secenek.value = m.id;
      secenek.textContent = `${m.ad} (${m.sehir})`;
      mekanSecici.append(secenek);
    });

    const urlId = new URLSearchParams(location.search).get('id');
    const hedefId = seciliId || urlId || mekanlar[0].id;
    const varMi = mekanlar.some((m) => String(m.id) === String(hedefId));
    const finalId = varMi ? hedefId : mekanlar[0].id;

    mekanSecici.value = String(finalId);
    await mekanDetayiniYukle(finalId);
  } catch (err) {
    console.error('Liste yükleme hatası:', err);
    durumGoster('hata', 'Mekan listesi alınırken bir hata oluştu.');
  }
}

mekanSecici.addEventListener('change', () => {
  mekanDetayiniYukle(mekanSecici.value);
});

duzenleAcDugme.addEventListener('click', () => {
  if (!aktifMekan) return;
  formuDoldur(aktifMekan);
  duzenleKart.hidden = false;
  duzenleKart.scrollIntoView({ behavior: 'smooth' });
});

duzenleIptal.addEventListener('click', () => {
  duzenleKart.hidden = true;
});

duzenleFormu.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!aktifMekan) return;

  const guncelVeri = {
    ad: document.getElementById('d-ad').value.trim(),
    sehir: document.getElementById('d-sehir').value.trim(),
    bolge: document.getElementById('d-bolge').value || null,
    kategori: document.getElementById('d-kategori').value,
    kisa_aciklama: document.getElementById('d-kisa_aciklama').value.trim() || null,
    detayli_aciklama: document.getElementById('d-detayli_aciklama').value.trim() || null,
    giris_ucreti: document.getElementById('d-giris_ucreti').value.trim() || null,
    ziyaret_saatleri: document.getElementById('d-ziyaret_saatleri').value.trim() || null,
    resim_yolu: document.getElementById('d-resim_yolu').value.trim() || null,
    unesco_mu: document.getElementById('d-unesco_mu').checked ? 1 : 0,
  };

  guncelleDugme.disabled = true;
  guncelleDugme.textContent = 'Kaydediliyor...';

  try {
    const yanit = await fetch(`/api/mekanlar/${aktifMekan.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(guncelVeri),
    });

    const veri = await yanit.json();
    if (!yanit.ok) {
      durumGoster('hata', veri.hata || 'Mekan güncellenemedi.');
      return;
    }

    duzenleKart.hidden = true;
    await listeyiYukle(aktifMekan.id);
    durumGoster('basarili', veri.mesaj || 'Mekan başarıyla güncellendi.');
  } catch (err) {
    console.error('Güncelleme hatası:', err);
    durumGoster('hata', 'Sunucuya bağlanılamadı.');
  } finally {
    guncelleDugme.disabled = false;
    guncelleDugme.textContent = 'Değişiklikleri Kaydet';
  }
});

silDugme.addEventListener('click', async () => {
  if (!aktifMekan) return;
  const onay = confirm(`"${aktifMekan.ad}" kaydını silmek istediğinize emin misiniz?`);
  if (!onay) return;

  silDugme.disabled = true;
  try {
    const yanit = await fetch(`/api/mekanlar/${aktifMekan.id}`, { method: 'DELETE' });
    const veri = await yanit.json();

    if (!yanit.ok) {
      durumGoster('hata', veri.hata || 'Mekan silinemedi.');
      return;
    }

    await listeyiYukle();
    durumGoster('basarili', veri.mesaj || 'Mekan silindi.');
  } catch (err) {
    console.error('Silme hatası:', err);
    durumGoster('hata', 'Sunucuya bağlanılamadı.');
  } finally {
    silDugme.disabled = false;
  }
});

listeyiYukle();
