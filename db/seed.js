const db = require('./database');

function ornekVerileriYukle() {
  const { sayi } = db.prepare('SELECT COUNT(*) AS sayi FROM mekanlar').get();
  if (sayi > 0) return;

  const ornekMekanlar = [
    {
      ad: '',
      sehir: 'İzmir',
      bolge: 'Ege',
      kategori: 'antik',
      kisa_aciklama: "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaEfes Antik Kenti, Celsus Kütüphanesi ve antik tiyatrosuyla dünyanın en iyi korunmuş antik kentlerinden biridir.",
      detayli_aciklama: "MÖ 6000'lere uzanan tarihiyle Roma döneminin en önemli liman ve ticaret merkezi olan Efes, 2015'te UNESCO Dünya Mirası olarak tescil edilmiştir.",
      giris_ucreti: 'MüzeKart geçerli / 40 EUR (yabancı)',
      ziyaret_saatleri: '08:00 - 19:00',
      resim_yolu: 'fotograflar/efes-antik-kenti-gezilecek-yerler-1-2.webp',
      unesco_mu: 1,
    },
    {
      ad: 'Göbeklitepe',
      sehir: 'Şanlıurfa',
      bolge: 'Güneydoğu Anadolu',
      kategori: 'antik',
      kisa_aciklama: "12 bin yıllık geçmişiyle 'tarihin sıfır noktası' olarak bilinen anıtsal tapınak alanı.",
      detayli_aciklama: 'Neolitik döneme ait T biçimli dikilitaşları ve üzerindeki hayvan kabartmalarıyla insanlık tarihine dair bilinenleri değiştiren arkeolojik alan.',
      giris_ucreti: 'MüzeKart geçerli / 20 EUR (yabancı)',
      ziyaret_saatleri: '08:30 - 19:00',
      resim_yolu: 'fotograflar/gobeklitepe.webp',
      unesco_mu: 1,
    },
    {
      ad: 'Pamukkale Travertenleri',
      sehir: 'Denizli',
      bolge: 'Ege',
      kategori: 'doga',
      kisa_aciklama: 'Termal suların oluşturduğu bembeyaz kalsiyum terasları ve Hierapolis antik kenti.',
      detayli_aciklama: 'Yüksek mineral içerikli kaplıca sularının binlerce yılda oluşturduğu beyaz traverten havuzları, Antik Havuz ve Hierapolis ile bir aradadır.',
      giris_ucreti: 'MüzeKart geçerli / 30 EUR (yabancı)',
      ziyaret_saatleri: '08:00 - 20:00',
      resim_yolu: 'fotograflar/pamukkale.webp',
      unesco_mu: 1,
    },
    {
      ad: 'Kapadokya ve Göreme',
      sehir: 'Nevşehir',
      bolge: 'İç Anadolu',
      kategori: 'doga',
      kisa_aciklama: 'Peri bacaları, yeraltı şehirleri ve gün doğumu balon turlarıyla eşsiz volkanik bölge.',
      detayli_aciklama: 'Volkanik tüflerin rüzgar ve suyla aşınması sonucu oluşan vadiler, kaya oyma kiliseler ve Göreme Açık Hava Müzesi bölgenin başlıca duraklarıdır.',
      giris_ucreti: 'Açık alan ücretsiz / Müze 20 EUR',
      ziyaret_saatleri: '08:00 - 19:00',
      resim_yolu: 'fotograflar/kapadokyavegoreme.webp',
      unesco_mu: 1,
    },
    {
      ad: 'Salda Gölü',
      sehir: 'Burdur',
      bolge: 'Akdeniz',
      kategori: 'doga',
      kisa_aciklama: 'Turkuaz rengi suları ve beyaz hidromanyezit kumsallarıyla bilinen krater gölü.',
      detayli_aciklama: 'Türkiye\'nin en derin tatlı su göllerinden biri olan Salda Gölü, mineral yapısı bakımından Mars yüzeyine benzerliğiyle de tanınır.',
      giris_ucreti: 'Ücretsiz',
      ziyaret_saatleri: '24 saat açık',
      resim_yolu: 'fotograflar/saldagolu.webp',
      unesco_mu: 0,
    },
    {
      ad: 'Sümela Manastırı',
      sehir: 'Trabzon',
      bolge: 'Karadeniz',
      kategori: 'muze',
      kisa_aciklama: "Altındere Vadisi'nde sarp kayalıklara oyulmuş tarihi kaya manastırı.",
      detayli_aciklama: 'MS 4. yüzyılda kurulduğu tahmin edilen manastır, kaya kilisesi, renkli freskleri ve sisli Karadeniz orman manzarasıyla bilinir.',
      giris_ucreti: 'MüzeKart geçerli / 20 EUR (yabancı)',
      ziyaret_saatleri: '08:00 - 19:00',
      resim_yolu: 'fotograflar/sumela-manastiri.webp',
      unesco_mu: 0,
    },
    {
      ad: 'Anadolu Medeniyetleri Müzesi',
      sehir: 'Ankara',
      bolge: 'İç Anadolu',
      kategori: 'muze',
      kisa_aciklama: 'Paleolitik çağdan günümüze Anadolu uygarlıklarına ait eserleri kronolojik sunan müze.',
      detayli_aciklama: 'Tarihi Mahmut Paşa Bedesteni\'nde yer alan müze, Çatalhöyük, Hitit, Frig ve Urartu dönemlerine ait dünyaca ünlü koleksiyonlar barındırır.',
      giris_ucreti: 'MüzeKart geçerli / 12 EUR (yabancı)',
      ziyaret_saatleri: '08:30 - 17:30',
      resim_yolu: 'fotograflar/anadolu-medeniyetleri-muzesi.webp',
      unesco_mu: 0,
    },
    {
      ad: 'Topkapı Sarayı Müzesi',
      sehir: 'İstanbul',
      bolge: 'Marmara',
      kategori: 'muze',
      kisa_aciklama: "Osmanlı İmparatorluğu'na yaklaşık 400 yıl boyunca idari merkezlik yapmış tarihi saray.",
      detayli_aciklama: 'Harem dairesi, Kutsal Emanetler, Hazine bölümü ve Boğaz manzaralı avlularıyla Osmanlı tarihinin en zengin koleksiyonlarına ev sahipliği yapar.',
      giris_ucreti: '1.500 TL (Harem dahil)',
      ziyaret_saatleri: '09:00 - 18:00 (Salı kapalı)',
      resim_yolu: 'fotograflar/topkapi-sarayi-muzesi.webp',
      unesco_mu: 1,
    },
  ];

  const ekleStmt = db.prepare(`
    INSERT INTO mekanlar (
      ad, sehir, bolge, kategori, kisa_aciklama,
      detayli_aciklama, giris_ucreti, ziyaret_saatleri,
      resim_yolu, unesco_mu
    ) VALUES (
      @ad, @sehir, @bolge, @kategori, @kisa_aciklama,
      @detayli_aciklama, @giris_ucreti, @ziyaret_saatleri,
      @resim_yolu, @unesco_mu
    )
  `);

  const topluEkle = db.transaction((liste) => {
    for (const mekan of liste) ekleStmt.run(mekan);
  });

  topluEkle(ornekMekanlar);
  console.log(`${ornekMekanlar.length} örnek mekan veritabanına yüklendi.`);
}

module.exports = ornekVerileriYukle;
