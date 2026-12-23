

const slaytlar = [
    {
        resim: 'fotograflar/efes-antik-kenti-gezilecek-yerler-1-2.webp',
        baslik: 'Efes Antik Kenti',
        yazi: "Efes Antik Kenti İzmir'e yolunuz düşerse mutlaka uğramanız gereken tarihi bir Luvi şehridir. 1994 yılında UNESCO tarafından Dünya Mirası Geçici Listesi'ne dahil edilmiş sonrasında 2015'te ise Dünya Mirası olarak tescil edilmiştir. Gidenlerin pişman olmayacağı büyüleyici bir güzelliği vardır. Güzelliğinin yanında köklü bir tarihi geçmişi olan Efes Antik Kenti'ne gitmenizi öneririz.",
        link: 'antik-kentler.html'
    },
    {
        resim: 'fotograflar/gobeklitepe.webp',
        baslik: 'Göbeklitepe',
        yazi: "Göbeklitepe, Şanlıurfa'da görülmesi gereken yerlerden biridir. Dünya'nın en eski tarihi yapısı olmasının yanı sıra bazı kaynaklarda 'tarihin sıfır noktası' olarak da anılmaktadır. Taş sütunlar ve dikilitaşlarının üstündeki motiflerle dikkat çeken Göbeklitepe'yi ziyaret etmenizi öneririz.",
        link: 'antik-kentler.html'
    },
    {
        resim: 'fotograflar/pamukkale.webp',
        baslik: 'Pamukkale Travertenleri',
        yazi: 'Termal suların oluşturduğu bembeyaz teraslar ve Hierapolis kalıntıları.',
        link: 'dogal-guzellikler.html'
    },
    {
        resim: 'fotograflar/kapadokyavegoreme.webp',
        baslik: 'Kapadokya ve Göreme',
        yazi: "kdjsaljdla",
        link: 'dogal-guzellikler.html'
    },
    {
        resim: 'fotograflar/saldagolu.webp',
        baslik: 'Salda Gölü',
        yazi: "djslakdjlkajlka",
        link: 'dogal-guzellikler.html'
    },
    {
        resim: 'fotograflar/sumela-manastiri.webp',
        baslik: 'Sümela Manastırı',
        yazi: "djsakldjalksd",
        link: 'muzeler.html'
    },
    {
        resim: 'fotograflar/anadolu-medeniyetleri-muzesi.webp',
        baslik: 'Anadolu Medeniyetleri Müzesi',
        yazi: "kdjsalşjdşlaj",
        link: 'muzeler.html'
    },
    {
        resim: 'fotograflar/topkapi-sarayi-muzesi.webp',
        baslik: 'Topkapı Sarayı Müzesi',
        yazi: "dslkajdklajdl",
        link: 'muzeler.html'
    }
];

const resim = document.getElementById('slayt-resim');
const link = document.getElementById('slayt-link');
const yazi = document.getElementById('slayt-yazi');

let sira = 0;
let zamanlayici;
let otomatik = true;

function goster(yeniSira) {
    // Baştan sona tekrarlar
    sira = (yeniSira + slaytlar.length) % slaytlar.length;

    resim.src = slaytlar[sira].resim;
    resim.alt = slaytlar[sira].baslik;
    link.href = slaytlar[sira].link;
    yazi.textContent = slaytlar[sira].yazi;

    // Her geçiş 5 saniye sürer ve her geçişte süreyi baştan başlatır
    clearTimeout(zamanlayici);
    if (otomatik) { 
        zamanlayici = setTimeout(() => goster(sira + 1), 5000);

    }
   
}

function elleGec(yeniSira) {
    otomatik = false; // Kullanıcı oka basınca otomatik geçiş kapansın
    goster(yeniSira);
}

document.getElementById('geri').addEventListener('click', () => elleGec(sira - 1));
document.getElementById('ileri').addEventListener('click', () => elleGec(sira + 1));

goster(0);