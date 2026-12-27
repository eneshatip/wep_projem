const resim = document.getElementById('slayt-resim');
const link = document.getElementById('slayt-link');
const yazi = document.getElementById('slayt-yazi');
const baslik = document.getElementById('slayt-baslik');
const kart = document.getElementById('slayt-kart');

// Bilgisayarında "animasyonları azalt" ayarı açık olanlara hareket gösterme
const hareketAzalt = matchMedia('(prefers-reduced-motion: reduce)').matches;

const kategoriLinkleri = {
  antik: 'antik-kentler.html',
  doga: 'dogal-guzellikler.html',
  muze: 'muzeler.html',
};

let slaytlar = [];
let sira = 0;
let zamanlayici;
let otomatik = true;

// Fotoğraf slaytı büyütülmeden doldurabiliyorsa tam kaplar, küçükse gerçek boyutunda kalır
function resmiSigdir() {
  const yeterli = resim.naturalWidth >= resim.offsetWidth && resim.naturalHeight >= resim.offsetHeight;
  resim.classList.toggle('dolu', yeterli);
  link.style.setProperty('--slayt-resmi', `url("${resim.src}")`);
}

resim.addEventListener('load', resmiSigdir);
window.addEventListener('resize', resmiSigdir);

function goster(yeniSira) {
  if (slaytlar.length === 0) return;

  sira = (yeniSira + slaytlar.length) % slaytlar.length;

  resim.src = slaytlar[sira].resim;
  resim.alt = slaytlar[sira].baslik;
  link.href = slaytlar[sira].link;
  baslik.textContent = slaytlar[sira].baslik;
  yazi.textContent = slaytlar[sira].yazi;

  // Her geçişte resim yumuşakça belirir, yazı kartı aşağıdan gelir
  if (!hareketAzalt) {
    resim.animate([{ opacity: 0.2 }, { opacity: 1 }], { duration: 700, easing: 'ease-out' });
    kart.animate(
      [{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }],
      { duration: 600, easing: 'ease-out' }
    );
  }

  clearTimeout(zamanlayici);
  if (otomatik) {
    zamanlayici = setTimeout(() => goster(sira + 1), 5000);
  }
}

function elleGec(yeniSira) {
  if (slaytlar.length === 0) return;
  otomatik = false;
  goster(yeniSira);
}

async function verileriYukle() {
  try {
    const yanit = await fetch('/api/mekanlar');

    if (!yanit.ok) {
      throw new Error(`Sunucu hatası: ${yanit.status}`);
    }

    const mekanlar = await yanit.json();

    slaytlar = mekanlar.map((m) => ({
      resim: m.resim_yolu,
      baslik: m.ad,
      yazi: m.kisa_aciklama,
      link: kategoriLinkleri[m.kategori] || 'index.html',
    }));

    goster(0);
  } catch (err) {
    console.error('Mekanlar yüklenemedi:', err);
    yazi.textContent = 'Mekanlar yüklenirken bir sorun oluştu.';
  }
}

document.getElementById('geri').addEventListener('click', () => elleGec(sira - 1));
document.getElementById('ileri').addEventListener('click', () => elleGec(sira + 1));

verileriYukle();
