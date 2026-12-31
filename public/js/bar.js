// Bütün sayfalarda ortak üst bar. Kullanmak için <body> etiketinin hemen altına ekle:
// <script src="js/bar.js"></script>
(() => {
document.body.insertAdjacentHTML('afterbegin', `
  <header class="ust-bar">
    <nav class="ust-menu" aria-label="Ana menü">
      <a href="ana-sayfa.html">Ana Sayfa</a>
      <a href="hakkimizda.html">Hakkımızda</a>
      <a href="iletisim.html">İletişim</a>
      <a href="gezi-rotalari.html">Gezi Rotaları</a>
      <a href="unesco.html">UNESCO</a>
      <a href="kaynakca.html">Kaynakça</a>
      <a href="mekan-ekle.html">Mekan Ekle</a>
      <a href="mekan-detay.html">Mekan Detayı</a>
    </nav>

    <form id="arama-formu" role="search">
      <input id="arama" type="search" placeholder="Mekan, şehir veya sayfa ara..." aria-label="Mekan, şehir veya sayfa ara" autocomplete="off">
      <div id="arama-sonuclari" hidden></div>
    </form>
  </header>
`);

const mevcutSayfa = location.pathname.split('/').pop() || 'ana-sayfa.html';
const menuLinkleri = Array.from(document.querySelectorAll('.ust-menu a'));
menuLinkleri.forEach((a) => {
  if (a.getAttribute('href') === mevcutSayfa) a.classList.add('aktif');
});

const aramaFormu = document.getElementById('arama-formu');
const arama = document.getElementById('arama');
const sonuclar = document.getElementById('arama-sonuclari');

const sayfaLinkleri = menuLinkleri.map((a) => ({
  ad: a.textContent.trim(),
  href: a.getAttribute('href'),
}));

let mekanlar = [];

async function mekanlariGetir() {
  try {
    const yanit = await fetch('/api/mekanlar');
    if (!yanit.ok) throw new Error(`Sunucu hatası: ${yanit.status}`);
    mekanlar = await yanit.json();
    if (document.activeElement === arama && arama.value.trim()) ara();
  } catch (err) {
    console.error('Arama verileri yüklenemedi:', err);
  }
}

mekanlariGetir();

const kucult = (metin) => metin.toLocaleLowerCase('tr');

function ara() {
  const aranan = kucult(arama.value.trim());
  sonuclar.replaceChildren();
  sonuclar.hidden = aranan === '';
  if (aranan === '') return;

  mekanlar.forEach((m) => {
    if (!kucult(`${m.ad} ${m.sehir} ${m.bolge || ''}`).includes(aranan)) return;
    const sonuc = document.createElement('a');
    sonuc.href = `mekan-detay.html?id=${m.id}`;
    sonuc.textContent = `${m.ad} (${m.sehir})`;
    sonuclar.append(sonuc);
  });

  sayfaLinkleri.forEach((s) => {
    if (!kucult(s.ad).includes(aranan)) return;
    const sonuc = document.createElement('a');
    sonuc.href = s.href;
    sonuc.textContent = `${s.ad} (Sayfa)`;
    sonuclar.append(sonuc);
  });

  if (!sonuclar.hasChildNodes()) {
    const mesaj = document.createElement('p');
    mesaj.textContent = 'Sonuç bulunamadı.';
    sonuclar.append(mesaj);
  }
}

arama.addEventListener('input', ara);
arama.addEventListener('focus', () => {
  mekanlariGetir();
  ara();
});

aramaFormu.addEventListener('submit', (e) => {
  e.preventDefault();
  sonuclar.querySelector('a')?.click();
});

document.addEventListener('click', (e) => {
  if (!aramaFormu.contains(e.target)) sonuclar.hidden = true;
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') sonuclar.hidden = true;
});
})();
