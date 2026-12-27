const db = require('./database');

function ornekVerileriYukle() {
  mekanlariYukle();
  ekFotograflariYukle();
  rotalariYukle();
}

function mekanlariYukle() {
  const { sayi } = db.prepare('SELECT COUNT(*) AS sayi FROM mekanlar').get();
  if (sayi > 0) return;

  const ornekMekanlar = [
    {
      ad: 'Efes Antik Kenti',
      sehir: 'İzmir',
      bolge: 'Ege',
      kategori: 'antik',
      kisa_aciklama: "Efes Antik Kenti İzmir'e yolunuz düşerse mutlaka uğramanız gereken tarihi bir Luvi şehridir. 1994 yılında UNESCO tarafından Dünya Mirası Geçici Listesi'ne dahil edilmiş sonrasında 2015'te ise Dünya Mirası olarak tescil edilmiştir. Gidenlerin pişman olmayacağı büyüleyici bir güzelliği vardır. Güzelliğinin yanında köklü bir tarihi geçmişi olan Efes Antik Kenti'ne gitmenizi öneririz.",
      detayli_aciklama: "Efes, Anadolu'nun batı kıyısında, bugünkü İzmir ilinin Selçuk ilçesinin üç kilometre güneybatısında yer alan antik bir Luvi şehriydi. Şehir Anadolu'da Yunan sömürgeciliğinin başlamasıyla birlikte İyonya ve daha sonra Roma dönemlerinde de önemini korumuştur. Kuruluşu Cilalı Taş Devri'ne yani MÖ 6000 yıllarına dayanır. MÖ 10. yüzyılda eski Arzava başkentinin yerine Attik ve İyonyalı Yunan kolonistleri tarafından inşa edilmiştir. 1994'te UNESCO tarafından Dünya Mirası Geçici Listesi'ne dâhil edilen Efes 2015'te ise Dünya Mirası olarak tescil edildi. Şehir antik Dünyanın Yedi Harikası'ndan biri olan şehrin yakınındaki Artemis Tapınağı (MÖ 550 civarında tamamlandı) ile ünlüdür. Diğer birçok anıtsal yapı arasında Celsus Kütüphanesi ve 25.000 seyirci alabilen II. Claudius zamanında başlanıp, Trajan (MS 98-117) döneminde tamamlanan antik tiyatro da vardır. Efes, Vahiy Kitabı'nda adı geçen Asya'nın yedi kilisesinden biriydi.",
      giris_ucreti: 'MüzeKart geçerli / 40 EUR (yabancı)',
      ziyaret_saatleri: '08:00 - 19:00',
      resim_yolu: 'fotograflar/efes-slayt.webp',
      unesco_mu: 1,
    },
    {
      ad: 'Göbeklitepe',
      sehir: 'Şanlıurfa',
      bolge: 'Güneydoğu Anadolu',
      kategori: 'antik',
      kisa_aciklama: "Göbeklitepe, Şanlıurfa'da görmeniz gereken çok köklü ve ilgi çekici bir arkeolojik sit alanıdır. Dünyanın şu ana kadar bilinen en eski yapısı olmasının yanında bazı kaynaklarda 'tarihin sıfır noktası' olarak da geçmektedir. Tarihi dikilitaşlarıyla ve bu dikilitaşların üzerindeki motiflerle oldukça ilgi çekici ve görülmeye değerdirler. Göbeklitepe'ye uğramanızı ve bu dikilitaşları görmenizi öneririz.",
      detayli_aciklama: `Göbeklitepe veya Göbekli Tepe, Türkiye'nin Güneydoğu Anadolu Bölgesi'ndeki Şanlıurfa ilinin 18 km kuzeydoğusunda, Haliliye ilçesine bağlı Örencik köyü yakınlarında yer alan Neolitik bir arkeolojik sit alanıdır. MÖ 9600-9500 civarına tarihlenen Göbeklitepe, dünyanın şu ana kadar bilinen en eski tarihî yapısıdır. Bazı popüler kaynaklarda "tarihin sıfır noktası" nitelendirmesiyle de anılmaktadır. Yapıt, dünyanın bilinen en eski megalitleri olan taş sütunlarla, bir dizi büyük dairesel yapıdan oluşmaktadır. Bu dikilitaşların çoğu üzerinde insan, eller ve kollar, çeşitli hayvan ve soyut semboller, kabartılarak veya oyularak betimlenmiştir. Bölgede yapılan kazılarda çıkartılan bazı heykel ve taşlar, günümüzde Şanlıurfa Arkeoloji Müzesi'nde sergilenmektedir. Söz konusu motifler, yer yer bir süsleme olmayacak kadar yoğun olarak kullanılmıştır. Bu kompozisyonun bir öykü, bir anlatım veya bir mesaj ifade ettiği düşünülmektedir. Bütün bunlar ve kazılarda ortaya çıkarılan anıtsal mimari, Göbeklitepe'yi eşsiz ve özel bir yapı kılmaktadır. Bu bağlamda, UNESCO tarafından 2011 yılında Dünya Mirası geçici listesine alındı ve 2018'de kalıcı listeye girdi.`,
      giris_ucreti: 'MüzeKart geçerli / 20 EUR (yabancı)',
      ziyaret_saatleri: '08:30 - 19:00',
      resim_yolu: 'fotograflar/gobekli-slayt.webp',
      unesco_mu: 1,
    },
    {
      ad: 'Pamukkale Travertenleri',
      sehir: 'Denizli',
      bolge: 'Ege',
      kategori: 'doga',
      kisa_aciklama: `Pamukkale, Denizli ilinin doğal güzelliklerinden biridir. Termal suyun akışından kalan karbonat mineralleriyle oluşan travertenleri ve teraslarıyla ünlü olan Pamukkale'ye oldukça fazla turist gitmektedir. Bu bölge, 1988 yılında Hierapolis kenti ile birlikte UNESCO Dünya Mirası Listesi'ne eklenmiştir. Eğer bir gün Denizli'ye giderseniz buraya özellikle gitmenizi öneririz. `,
      detayli_aciklama: `Pamukkale, Türkiye'nin güneybatısındaki Denizli ilinde yer alan doğal bir mevkidir. Kent, termal suyun akışıyla kalan karbonat mineralleriyle oluşan travertenleri ve teraslarıyla ünlüdür. Türkiye'nin Ege Bölgesi'nde, yılın büyük bölümünde ılıman bir iklime sahip olan Menderes Nehri vadisinde bulunur. Eski bir Yunan kenti olan Hierapolis, toplamda yaklaşık 2.700 metre uzunluğunda, 600 metre genişliğinde ve 160 metre yüksekliğindeki traverten oluşumunun üzerine inşa edilmiştir. Denizli merkezinin 20 km uzağındaki vadinin karşı tarafında yer alan tepelerden görülebilir.`,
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
      kisa_aciklama: `Kapadokya ve Göreme, peri bacaları, uçan balon turları ve birçok kale benzeri kaya yapılarıyla turistlerin dikkatini çeken volkanik bir bölgedir. Bazı dönemlerde Hristiyanlığın en önemli merkezlerinden biri olan bölge 60 milyon yıl öncesine dayanmaktadır. Göreme Milli Parkı ve Kapadokya olarak 1985'te UNESCO tarafından Dünya Mirası olarak kabul edilmiştir. Gidenlerin çok beğendiği özellikle gün batımında uçan balonların üstünde çok güzel bir manzarası olan bu bölgeye gitmenizi öneririz.`,
      detayli_aciklama: `Kapadokya, Türkiye'nin İç Anadolu Bölgesi'nde yer alan tarihî bölgedir. Nevşehir, Kayseri, Aksaray, Kırşehir, Sivas ve Niğde illeri sınırlarında bulunmaktadır. Nevşehir'deki Göreme Tarihî Millî Parkı'ndaki jeolojik oluşumlar 60 milyon yıl önce Erciyes, Hasandağı ve Göllüdağ'ın püskürttüğü lav ve küllerin oluşturduğu yumuşak tabakaların milyonlarca yıl boyunca yağmur ve rüzgâr tarafından aşındırılmasıyla ortaya çıkmıştır. Aynı zamanda turizm destinasyonu olan bu bölge Göreme Millî Parkı ve Kapadokya adıyla 1985'te UNESCO tarafından Dünya Mirası ilan edilmiştir. Avanos, Ürgüp, Göreme, Akvadi, Uçhisar ve Ortahisar Kaleleri, Kızılçukur Vadisi (Kızıl Vadi) içindeki Üzümlü Kilise, El Nazar Kilisesi, Aynalı Kilise, Güvercinlik Vadisi, Derinkuyu, Kaymaklı, Özkonak Yeraltı Şehirleri, Ihlara Vadisi, Selime Köyü, Çavuşin, Güllüdere Vadisi, Paşabağ-Zelve Anapınar Köyü belli başlı görülmesi gereken yerlerdir. Kayalara oyulmuş geleneksel Kapadokya evleri ve güvercinlikler yörenin özgünlüğünü gösterirler. Bu evler 19. yüzyılda yamaçlara ya kayalardan ya da kesme taştan inşa edilmişlerdir. `,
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
      kisa_aciklama: `Salda Gölü, Burdur'da bulunan ormanlar, kayalıklar ve küçük ovalarla çevrili olan hafif tuzlu karstik bir göldür. Temizliği ve turkuaz rengiyle oluşan güzel manzaranın yanı sıra gölün suyunda bulunan magnezyum, soda ve kil bulunması bazı hastalıklara ve sivilcelere iyi geldiği söylenmektedir. Türkye'nin en derin, en temiz ve en berrak gölü olarak biliniyor. Salda Gölünde ve çevresinde bulunan ormanlardaki tatlı hayvanlar da güzelliğine güzellik katıyor. Burdur'a gittiğinizde mutlaka Salda Gölüne de gitmenizi öneririz.`,
      detayli_aciklama: `Salda Gölü, Burdur'un Yeşilova ilçesinde, ilçe merkezine 4 km uzaklıkta, ormanla kaplı tepeler, kayalık araziler ve küçük alüvyal ovalarla çevrili hafif tuzlu karstik bir göldür. Göller Yöresi içinde, dışa akışı olmayan kapalı havzalı yapıdadır. Yüzölçümü yaklaşık 44 kilometrekaredir. 184 metreye varan derinliği ile Türkiye'nin en derin 4. gölüdür. Gölde oluşan hidromanyezit minerali "biyolojik mineralizasyon"un en güzel ve güncel örneklerinden biridir. Suyunun temizliği ve turkuaz rengiyle oluşan güzel manzaranın yanı sıra, güneybatı ve güneydoğu kıyılarında yer alan küçük kumsallar alanın rekreaktif amaçlı kullanımına olanak sağlamaktadır. Salda Gölü Burdur kent merkezinin yaklaşık 60 km batısında yer alır. Türkiye'nin en derin, en temiz, en berrak özelliklere sahip gölü olarak tanınıyor. Deniz seviyesinden yüksekliği 1140 m'dir. Göl suyunun terkibinde magnezyum, soda ve kil bulunması bazı cilt hastalıklarının tedavisinde yararlı sonuçlara sebep oluyor. Uzmanların yaptığı araştırmalara göre göl suyu sivilcelere iyi geliyor. Gölün arka kısmında kalan orman örtüsü keklik, tavşan, tilki, yaban domuzu, göl ise yaban ördeklerine ev sahipliği yapıyor. Göl içindeki suların çekilmesiyle görülmeye başlayan yedi beyaz ada bulunmaktadır.`,
      giris_ucreti: 'Ücretsiz',
      ziyaret_saatleri: '24 saat açık',
      resim_yolu: 'fotograflar/salda-slayt.webp',
      unesco_mu: 0,
    },
    {
      ad: 'Sümela Manastırı',
      sehir: 'Trabzon',
      bolge: 'Karadeniz',
      kategori: 'muze',
      kisa_aciklama: `Sümela Manastırı, Trabzon'da bulunan bir Rum Ortodoks manastır ve kilise kompleksidir. 1923'teki Türkiye ile Yunanistan mübadelesi yüzünden bir süre boş kalmış sonrasında da müzeye çevrilmiştir. İncilden resimler, Meryem'in ölüşü ve İsa'nın doğuşunun resimleri bulunmaktadır. Bu ilgi çekici resimleri görmek için gidilmesi gereken önemli müzelerden biridir. Bir gün Karadeniz turu yapmak isterseniz buraya da uğramanızı öneririz.`,
      detayli_aciklama: `Sümela Manastırı, Trabzon'un Maçka ilçesindeki Altındere Vadisi Millî Parkı sınırları içerisinde Meryem Ana Deresi'nin batı yamaçlarında yer alan, Kara tepesinin üzerinde ve deniz seviyesinden 1.150 m yükseklikte konumlanmış Rum Ortodoks manastır ve kilise kompleksidir. MS 386 yılında inşa edilen yapı, 1923'te Türkiye ile Yunanistan mübadelesinden dolayı bir süre boş kalmış ve bugün müzeye çevirilmiştir. Kilisenin MS 365-395 tarihleri arasında inşa edildiği sanılmaktadır. Anadolu'da sıkça rastlanılan Kapadokya kiliseleri tarzında yapılmıştır; hatta Trabzon'da Maşatlık mevkiinde benzeri bir mağara kilisesi daha vardır. Kilisenin ilk kuruluşu ile manastır haline dönüşümü arasındaki bin yıllık dönem hakkında fazla bir şey bilinmemektedir. Kilisenin içi fresklerle kaplıdır: Kilise içinde Meryem figürleri Gürcülerin kullandıkları Gürcü Madonna şeklinde resmedilmiştir. Asıl kilisenin apsis kısmında, güney duvarında yukarıda Meryem'in doğuşu ve mabede sunuluşu, tebliğ, İsa'nın doğuşu, mabede sunuluşu ve hayatı, altta İncilden resimler. Güney kapısında Meryem'in ölümü ve havariler. Kilisenin doğuya bakan yukarı kısmında 2. sırada tekvin, Ademin yaratılışı, Havva'nın yaratılışı, Tanrı'ın tembihi, İsyan (Adem ile Havva'nın yasak meyveyi yemeleri), Cennetten kovulma. 3. sırada: Dirilme, Thomas'ın şüphesi, Kabirde bir melek, Nikaia (İznik) konsili. Apsis kısmının dışında, yukarıda Mikâil, Cebrail bulunmaktadır.`,
      giris_ucreti: 'MüzeKart geçerli / 20 EUR (yabancı)',
      ziyaret_saatleri: '08:00 - 19:00',
      resim_yolu: 'fotograflar/sumela-slayt.webp',
      unesco_mu: 0,
    },
    {
      ad: 'Anadolu Medeniyetleri Müzesi',
      sehir: 'Ankara',
      bolge: 'İç Anadolu',
      kategori: 'muze',
      kisa_aciklama: `Anadolu Medeniyetleri Müzesi, Ankara'da bulunan bir tarih ve arkeoloji müzesidir. Burada Anadolu'da yaşamış uygarlıklara ait arkeolojik eserler sergilenmektedir. Ankara'ya giderseniz Anıtkabir'den sonra gidip görmeniz gereken önemli yerlerden biridir gitmenizi öneririz.`,
      detayli_aciklama: `Anadolu Medeniyetleri Müzesi, Ankara'nın Altındağ ilçesinde bulunan bir tarih ve arkeoloji müzesidir. Müzede, Anadolu'da yaşamış uygarlıklara ait arkeolojik eserler kronolojik olarak sergilenmektedir. Müze binaları, Mahmud Paşa Bedesteni ve Kurşunlu Han adlı tarihî ve mimari öneme sahip iki yapıdır. Bu binalar, Mustafa Kemal Atatürk'ün isteği ve vizyonu doğrultusunda Millî Eğitim Bakanlığı tarafından satın alınıp restore edilerek müze hâline getirilmiş, çeşitli dönemlerde restorasyonları ve düzenlemeleri yapılmıştır. Bir "Hitit Müzesi" olması niyetiyle kurulan müze, zamanla Hitit Uygarlığı dışındaki diğer Anadolu uygarlıklarına ait eserlere de ev sahipliği yapmaya başlamış ve zengin bir koleksiyon oluşmuştur. Müzede sergilenen eserler, bir “hafıza deposu” niteliği taşıyan koleksiyonun yüzde 5'inden daha azını oluşturmaktadır. `,
      giris_ucreti: 'MüzeKart geçerli / 12 EUR (yabancı)',
      ziyaret_saatleri: '08:30 - 17:30',
      resim_yolu: 'fotograflar/anadolu-slayt.webp',
      unesco_mu: 0,
    },
    {
      ad: 'Topkapı Sarayı Müzesi',
      sehir: 'İstanbul',
      bolge: 'Marmara',
      kategori: 'muze',
      kisa_aciklama: `Topkapı Sarayı Müzesi, İstanbul'da bulunan Osmanlı İmparatorluğu'nun 400 yıl boyunca, devletin idare merkezi olarak kullanılmış ve padişahların yaşadığı bir saraydır. Saray halkının Dolmabahçe ve Yıldız Sarayında yaşamaya başlamasıyla beraber boşaltılmıştır. 1985 yılında UNESCO Dünya Mirasları Listesi'ne girmiştir. Topkapı Sarayı Hazinesi'ndeki eski eserleri yabancılara göstermek amacıyla açılmış olmasına rağmen halkımızdan da giden birçok kişi vardır. Buradaki eserleri görmek isterseniz gitmenizi öneririz.`,
      detayli_aciklama: `Topkapı Sarayı, İstanbul Sarayburnu'nda, Osmanlı İmparatorluğu'nun 600 yıllık tarihinin 400 yılı boyunca, devletin idare merkezi olarak kullanılan ve Osmanlı padişahlarının yaşadığı saraydır. Başlangıçta Sarây-ı Cedîd (Yeni Saray) olarak anılan saray, bugünkü adını 19. yüzyıldaki yangında yok olan Top Kapısı Sahilsarayı'ndan almıştır. Bir zamanlar içinde 4.000'e yakın insan yaşamıştır. Topkapı Sarayı'nın ilk defa, adeta bir müze gibi ziyarete açılması Abdülmecid dönemine rastlamıştır. O dönemin İngiliz elçisine Topkapı Sarayı Hazinesi'ndeki eşyalar gösterilmiştir. Bundan sonra Topkapı Sarayı Hazinesi'ndeki eski eserleri yabancılara göstermek gelenek haline gelir ve Abdülaziz zamanında, ampir üslupta camekanlı vitrinler yaptırılır, hazinedeki eski eserler bu vitrinler içinde yabancılara gösterilmeye başlanır. Mustafa Kemal Atatürk'ün emriyle 3 Nisan 1924 tarihinde halkın ziyaretine açılmak üzere İstanbul Âsâr-ı Atika Müzeleri Müdürlüğü'ne bağlanan Topkapı Sarayı önce Hazine Kethüdalığı, sonra Hazine Müdüriyeti adıyla hizmet vermeye başlamıştır. Bugün ise Topkapı Sarayı Müzesi Müdürlüğü adıyla hizmet vermeye devam etmektedir. Günümüzde büyük turist kitlelerini kendine çeken saray 1985 yılında UNESCO Dünya Mirasları Listesi'ne giren İstanbul Tarihî yarımada içerisindeki tarihî eserlerin en başında gelmektedir. Günümüzde müze olarak hizmet vermektedir.`,
      giris_ucreti: '1.500 TL (Harem dahil)',
      ziyaret_saatleri: '09:00 - 18:00 (Salı kapalı)',
      resim_yolu: 'fotograflar/topkapisarayi1.webp',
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

// mekanlar.js içindeki güncel ek fotoğraf listesiyle birebir uyumlu (ana fotoğraf hariç)
function ekFotograflariYukle() {
  const { sayi } = db.prepare('SELECT COUNT(*) AS sayi FROM mekan_fotograflari').get();
  if (sayi > 0) return;

  const ekler = {
    'Efes Antik Kenti': ['fotograflar/efes-antik-kenti-2.webp', 'fotograflar/efesantikkenti1.webp'],
    'Göbeklitepe': ['fotograflar/gobeklitepe2.webp', 'fotograflar/gobeklitepe1.webp', 'fotograflar/gobeklitepe.webp'],
    'Pamukkale Travertenleri': ['fotograflar/pamukkale1.webp', 'fotograflar/pamukkale2.webp'],
    'Kapadokya ve Göreme': ['fotograflar/goreme.webp', 'fotograflar/goreme1.webp'],
    'Salda Gölü': ['fotograflar/saldagolu1.webp', 'fotograflar/saldagolu2.webp'],
    'Sümela Manastırı': ['fotograflar/sumelamanastiri2.webp', 'fotograflar/sumelamanastiri1.webp', 'fotograflar/sumela-manastiri.webp'],
    'Anadolu Medeniyetleri Müzesi': ['fotograflar/anadolumedeniyet1.webp', 'fotograflar/anadolu-medeniyetleri.webp'],
    'Topkapı Sarayı Müzesi': ['fotograflar/topkapi-sarayi-muzesi.webp', 'fotograflar/topkapisarayi2.webp'],
  };

  const mekanHaritasi = {};
  for (const satir of db.prepare('SELECT id, ad FROM mekanlar').all()) {
    mekanHaritasi[satir.ad] = satir.id;
  }

  const ekleStmt = db.prepare(
    'INSERT INTO mekan_fotograflari (mekan_id, resim_yolu, sira) VALUES (?, ?, ?)'
  );

  const topluEkle = db.transaction(() => {
    for (const [mekanAdi, yollar] of Object.entries(ekler)) {
      const mekanId = mekanHaritasi[mekanAdi];
      if (!mekanId) continue;
      yollar.forEach((yol, index) => ekleStmt.run(mekanId, yol, index + 1));
    }
  });

  topluEkle();
  console.log('Ek mekan fotoğrafları veritabanına yüklendi.');
}

function rotalariYukle() {
  const { sayi } = db.prepare('SELECT COUNT(*) AS sayi FROM rotalar').get();
  if (sayi > 0) return;

  const mekanHaritasi = {};
  for (const satir of db.prepare('SELECT id, ad FROM mekanlar').all()) {
    mekanHaritasi[satir.ad] = satir.id;
  }

  const ornekRotalar = [
    {
      ad: 'Ege ve Göller Yöresi Turu',
      bolge: 'Ege - Akdeniz',
      sure_gun: 3,
      aciklama: 'Antik tarih, termal travertenler ve turkuaz krater gölünü birleştiren 3 günlük batı rotası.',
      duraklar: [
        { mekan: 'Efes Antik Kenti', gun_no: 1, sira: 1, notlar: 'Sabah erken saatte Celsus Kütüphanesi ve Antik Tiyatro gezisi.' },
        { mekan: 'Pamukkale Travertenleri', gun_no: 2, sira: 1, notlar: 'Traverten yürüyüşü ve gün batımında Hierapolis.' },
        { mekan: 'Salda Gölü', gun_no: 3, sira: 1, notlar: 'Beyaz kumsallar ve göl çevresi dinlenme.' },
      ],
    },
    {
      ad: 'İç Anadolu Kültür ve Doğa Rotası',
      bolge: 'İç Anadolu',
      sure_gun: 3,
      aciklama: 'Anadolu uygarlıklarının kronolojisinden Kapadokya vadilerine uzanan kültür rotası.',
      duraklar: [
        { mekan: 'Anadolu Medeniyetleri Müzesi', gun_no: 1, sira: 1, notlar: 'Hitit ve Frig eserlerini kronolojik olarak gezin.' },
        { mekan: 'Kapadokya ve Göreme', gun_no: 2, sira: 1, notlar: 'Gün doğumunda balon manzarası ve Göreme Açık Hava Müzesi.' },
      ],
    },
    {
      ad: 'UNESCO Dünya Mirası Keşif Rotası',
      bolge: 'Türkiye Geneli',
      sure_gun: 5,
      aciklama: "Türkiye'nin UNESCO Dünya Mirası listesindeki en ikonik duraklarını kapsayan özel rota.",
      duraklar: [
        { mekan: 'Topkapı Sarayı Müzesi', gun_no: 1, sira: 1, notlar: 'Harem ve Hazine dairesi (Salı günleri kapalı olduğuna dikkat).' },
        { mekan: 'Efes Antik Kenti', gun_no: 2, sira: 1, notlar: 'Artemis Tapınağı ve antik liman kalıntıları.' },
        { mekan: 'Kapadokya ve Göreme', gun_no: 3, sira: 1, notlar: 'Vadiler ve yeraltı şehirleri.' },
        { mekan: 'Göbeklitepe', gun_no: 5, sira: 1, notlar: 'Neolitik döneme ait T biçimli dikilitaşlar.' },
      ],
    },
  ];

  const rotaEkle = db.prepare(
    'INSERT INTO rotalar (ad, bolge, sure_gun, aciklama) VALUES (?, ?, ?, ?)'
  );
  const durakEkle = db.prepare(
    'INSERT INTO rota_duraklari (rota_id, mekan_id, gun_no, sira, notlar) VALUES (?, ?, ?, ?, ?)'
  );

  const topluEkle = db.transaction(() => {
    for (const rota of ornekRotalar) {
      const sonuc = rotaEkle.run(rota.ad, rota.bolge, rota.sure_gun, rota.aciklama);
      const rotaId = sonuc.lastInsertRowid;

      for (const durak of rota.duraklar) {
        const mekanId = mekanHaritasi[durak.mekan];
        if (mekanId) {
          durakEkle.run(rotaId, mekanId, durak.gun_no, durak.sira, durak.notlar);
        }
      }
    }
  });

  topluEkle();
  console.log(`${ornekRotalar.length} örnek gezi rotası veritabanına yüklendi.`);
}

module.exports = ornekVerileriYukle;
