// Bütün sayfalarda ortak üst bar. Kullanmak için <body> etiketinin hemen altına ekle:
// <script src="js/bar.js"></script>
(() => {
document.body.insertAdjacentHTML('afterbegin', `
  <header class="ust-bar">
    <button id="menu-dugme" type="button" aria-label="Menü" aria-expanded="false" aria-controls="menu">
      <span></span>
      <span></span>
      <span></span>
    </button>
    <form id="arama-formu" role="search">
      <input id="arama" type="search" placeholder="Mekan veya şehir ara..." aria-label="Mekan veya şehir ara" autocomplete="off">
      <div id="arama-sonuclari" hidden></div>
    </form>
  </header>

  <nav id="menu" aria-label="Ana menü">
    <a href="ana-sayfa.html">Ana Sayfa</a>
    <a href="hakkimizda.html">Hakkımızda</a>
    <a href="iletisim.html">İletişim</a>
    <a href="gezi-rotalari.html">Gezi Rotaları</a>
    <a href="unesco.html">UNESCO</a>
    <a href="kaynakca.html">Kaynakça</a>
    <a href="mekan-ekle.html">Mekan Ekle</a>
    <a href="mekan-ekle.html">Mekan Ekle</a>
    <a href="mekan-detay.html">Mekan Detayı</a>
  </nav>
`);

// Üç çizgi menüsü
const menu = document.getElementById('menu');
const menuDugme = document.getElementById('menu-dugme');

function menuAyarla(acik) {
  menu.classList.toggle('acik', acik);
  menuDugme.setAttribute('aria-expanded', acik);
}

menuDugme.addEventListener('click', () => menuAyarla(!menu.classList.contains('acik')));

// Arama: mekan adı veya şehre göre süzer, seçilen mekanın kategori sayfasına gider
const aramaFormu = document.getElementById('arama-formu');
const arama = document.getElementById('arama');
const sonuclar = document.getElementById('arama-sonuclari');

const kategoriSayfalari = {
  antik: 'antik-kentler.html',
  doga: 'dogal-guzellikler.html',
  muze: 'muzeler.html',
};

let mekanlar = [];
fetch('/api/mekanlar')
  .then((yanit) => {
    if (!yanit.ok) throw new Error(`Sunucu hatası: ${yanit.status}`);
    return yanit.json();
  })
  .then((veri) => { mekanlar = veri; })
  .catch((err) => console.error('Arama verileri yüklenemedi:', err));

const kucult = (metin) => metin.toLocaleLowerCase('tr');

function ara() {
  const aranan = kucult(arama.value.trim());
  sonuclar.replaceChildren();
  sonuclar.hidden = aranan === '';
  if (aranan === '') return;

  mekanlar.forEach((m) => {
    if (!kucult(`${m.ad} ${m.sehir}`).includes(aranan)) return;

    const sonuc = document.createElement('a');
    sonuc.href = kategoriSayfalari[m.kategori] || 'ana-sayfa.html';
    sonuc.textContent = `${m.ad} (${m.sehir})`;
    sonuclar.append(sonuc);
  });

  if (!sonuclar.hasChildNodes()) {
    const mesaj = document.createElement('p');
    mesaj.textContent = 'Sonuç bulunamadı.';
    sonuclar.append(mesaj);
  }
}

arama.addEventListener('input', ara);
arama.addEventListener('focus', ara);

// Enter'a basınca ilk sonuca gider
aramaFormu.addEventListener('submit', (e) => {
  e.preventDefault();
  sonuclar.querySelector('a')?.click();
});

// Dışarı tıklayınca veya Esc'ye basınca menü ve sonuçlar kapanır
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target) && !menuDugme.contains(e.target)) menuAyarla(false);
  if (!aramaFormu.contains(e.target)) sonuclar.hidden = true;
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  menuAyarla(false);
  sonuclar.hidden = true;
});
})();
