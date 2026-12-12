export type ArticleCategory = 'Tümü' | 'Dark Web' | 'Siber Kültür' | 'Dijital İz' | 'Güvenlik';

export interface CyberArticle {
  id: string;
  number: string;
  category: Exclude<ArticleCategory, 'Tümü'>;
  title: string;
  summary: string;
  readTime: string;
  date: string;
  lead: string;
  paragraphs: string[];
  keyPoints: string[];
}

export interface HiddenDossier {
  id: string;
  code: string;
  title: string;
  topic: string;
  summary: string;
  details: string[];
}

export interface NetworkLayer {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  share: string;
  description: string;
  characteristics: string[];
  realityCheck: string;
}

export interface GlossaryTerm {
  term: string;
  category: string;
  definition: string;
}

export const TIMELINE_MILESTONES = [
  {
    year: '2019',
    title: 'Sanal Sahneye İlk Adım',
    description:
      '2019 yılında kapalı topluluklar ve yeraltı sohbet ağlarıyla dijital yolculuğumuza başladık. İlk günden itibaren kalabalığın içinde kaybolmak yerine kendi çizgimizi belirledik.',
  },
  {
    year: '2021',
    title: 'Karanlık Estetik ve İlk Büyük İzler',
    description:
      'Karanlık indeks tasarımları, gece toplulukları ve dijital kimlik projeleriyle adımızı geniş çevrelerde duyurmaya başladık.',
  },
  {
    year: '2023',
    title: 'Büyük İcraatler ve Yüksek Bilinirlik',
    description:
      'Sanal ortamlarda yankı uyandıran büyük projeler, unutulmaz arşivler ve disiplinli ekip duruşuyla kendi itibarımızı kalıcı hale getirdik.',
  },
  {
    year: '2026',
    title: 'Tek Merkezli Karanlık İmza',
    description:
      'Yedi yıllık sanal tecrübeyi sade, güçlü ve tavizsiz bir dijital vitrinde topladık. Gerçek adreslerimiz yalnızca bu sayfada yer alır.',
  },
];

export const CYBER_ARTICLES: CyberArticle[] = [
  {
    id: 'karanlik-sanal-ortamlar',
    number: '01',
    category: 'Dark Web',
    title: 'Dark Web’in Gerçek Mimarisi: .onion Adresleri Nasıl Çalışır?',
    summary:
      'Standart tarayıcıların göremediği örtü ağları, üç katmanlı şifreli yönlendirme düğümleri ve karanlık dizinlerin teknik çalışma mantığı.',
    readTime: '5 dk okuma',
    date: 'Aralık 2026',
    lead:
      'İnternetin arama motorlarında indekslenen kısmı yalnızca yüzeydeki vitrindir. Gerçek veri trafiğinin büyük bölümü oturum duvarları ve çok katmanlı şifreli yönlendirme ağlarının arkasında akar.',
    paragraphs: [
      'Dark Web üzerinde bir adrese bağlandığında veri doğrudan tek bir sunucuya gitmez. İstemci, veriyi birden fazla anahtarla iç içe şifreler ve dünyadaki farklı gönüllü düğümler üzerinden geçirir. Her düğüm yalnızca kendi katmanını açar; böylece paketin nereden geldiğini ve nereye gittiğini tek başına bilen hiçbir nokta kalmaz.',
      'Standart alan adlarından farklı olarak .onion adresleri kriptografik anahtarlardan türetilir. Bu yapı hem merkezi bir kayıt otoritesine bağımlılığı ortadan kaldırır hem de bağlantının gerçekten doğru hedefle kurulduğunu matematiksel olarak doğrular.',
      'Karanlık sanal ortamları efsanelerden ayırıp teknik gerçekliğiyle okumak, dijital dünyada güvenin, mahremiyetin ve ağ mimarisinin sınırlarını net biçimde anlamayı sağlar.',
    ],
    keyPoints: [
      'Çok katmanlı şifreleme (onion routing), her ara düğümde yalnızca bir sonraki adımı görünür kılar.',
      '.onion adresleri merkezi DNS yerine doğrudan açık anahtar kriptografisine dayanır.',
      'Darknet bağlantılarındaki gecikmenin temel nedeni verinin birden fazla şifreli düğümden sekmesidir.',
    ],
  },
  {
    id: 'hack-kulturu-estetik',
    number: '02',
    category: 'Siber Kültür',
    title: 'Hack Kültürü ve Yeraltı İndeks Estetiğinin Doğuşu',
    summary:
      '90’ların BBS panolarından siyah ekran üzerindeki kızıl tipografiye: yeraltı dijital estetiğin, ASCII sanatının ve unutulmaz web imzalarının hikayesi.',
    readTime: '4 dk okuma',
    date: 'Aralık 2026',
    lead:
      'Siyah zemin üzerinde parlayan kırmızı başlıklar, keskin monospace fontlar ve arka planda akan karanlık sesler tesadüf değildir; bu dil, internetin ilk yeraltı topluluklarından bugüne taşınan bir görsel mirastır.',
    paragraphs: [
      'Erken dönem bilgisayar topluluklarında bant genişliği son derece sınırlıydı. Görsel gösteriş yerine ham metin, terminal renkleri ve ASCII karakterleriyle kurulan çarpıcı kompozisyonlar ön plandaydı. Bir sayfaya girildiğinde ilk saniyede hissedilen otorite ve gizem duygusu bu minimal sadelikten doğdu.',
      'Zamanla IRC odaları, yeraltı forumları ve kişisel imza sayfaları bu kültürü kendi görsel kodlarına dönüştürdü: yüksek kontrastlı siyah-kırmızı renk paleti, soğuk terminal vurguları, karanlık siluetler ve gece atmosferini tamamlayan elektronik ritimler.',
      'Bugün bu estetik yalnızca teknik bir alt kültür değil, dijital kimliğini kalabalıktan ayırmak isteyenlerin tercih ettiği güçlü bir görsel duruş haline geldi. Az öğeyle yüksek etki bırakmak bu tarzın değişmeyen kuralıdır.',
    ],
    keyPoints: [
      'Monospace tipografi ve saf siyah zemin, erken dönem terminal ekranlarının doğrudan mirasıdır.',
      'Kırmızı vurgu rengi, düşük ışıklı karanlık arayüzlerde en yüksek görsel gerilimi üretir.',
      'Kişisel imza sayfaları, tek bir ekranda karakter ve kimlik beyanı yapma geleneğidir.',
    ],
  },
  {
    id: 'karanlik-dizinler-efsaneler',
    number: '03',
    category: 'Dark Web',
    title: 'Karanlık Web Efsaneleri ve Gerçekler: Kapalı Forum Dünyası',
    summary:
      'Filmlerde anlatılan abartılı şehir efsanelerinin ötesinde, kapalı ağ forumları, davetiye sistemleri ve anonim itibar kültürü gerçekte nasıl işler?',
    readTime: '6 dk okuma',
    date: 'Aralık 2026',
    lead:
      'Karanlık ağ hakkında anlatılan hikayelerin büyük bölümü abartılı kurgulardan ibarettir; gerçek yeraltı sanal ortamları çok daha sessiz, yavaş ve katı güven kurallarına bağlıdır.',
    paragraphs: [
      'Kapalı sanal forumlarda en değerli para birimi gösteriş değil itibardır. Bir üyenin sözünün ağırlığı, yıllar boyunca koruduğu tutarlılık, paylaştığı teknik bilginin doğruluğu ve dijital izini ne kadar temiz tuttuğuyla ölçülür.',
      'Açık sosyal medyada herkes her an görünür olmaya çalışırken, karanlık sanal topluluklarda tam tersi geçerlidir: seçici davetiyeler, PGP imzalı duyurular ve yalnızca belirli çevrelerin bildiği arşiv bağlantıları ön plandadır.',
      'Bu kültürün en önemli kuralı basittir: doğrulanmamış kaynağa güvenme, gereksiz bilgi paylaşma ve kendi dijital sınırlarını her zaman kontrol altında tut.',
    ],
    keyPoints: [
      'Kapalı topluluklarda kimlik doğrulaması çoğu zaman kriptografik PGP imzalarıyla yapılır.',
      'Şehir efsanelerinin aksine karanlık ağların büyük kısmı teknik arşivler ve metin tabanlı forumlardır.',
      'İtibar ve sessiz disiplin, yeraltı dijital kültüründe gürültülü popülerlikten daha değerlidir.',
    ],
  },
  {
    id: 'dijital-ayak-izi-opsec',
    number: '04',
    category: 'Dijital İz',
    title: 'Dijital Ayak İzi ve Görünmezlik Sanatı: OPSEC Temelleri',
    summary:
      'Her tıklama, her fotoğraf metaverisi ve her yeniden kullanılan kullanıcı adı geride bir iz bırakır. Sanal dünyada kimlik ayrımı ve gizlilik disiplini nasıl kurulur?',
    readTime: '6 dk okuma',
    date: 'Kasım 2026',
    lead:
      'İnternette tamamen görünmez olmak sanılandan çok daha zordur; çünkü çoğu iz teknik açıklarla değil, dikkatsiz alışkanlıklarla ortaya çıkar.',
    paragraphs: [
      'OPSEC (Operasyonel Güvenlik), yalnızca sistemleri değil insan davranışlarını da koruma disiplinidir. Aynı takma adı farklı platformlarda kullanmak, paylaşılan görsellerdeki konum ve cihaz bilgilerini (EXIF) temizlememek veya tarayıcı parmak izini göz ardı etmek birbirinden bağımsız görünen hesapları kolayca birleştirir.',
      'Açık kaynak istihbaratı (OSINT) yöntemleri tam olarak bu küçük kırıntıları bir araya getirmeye dayanır. Bir profil fotoğrafının arka planındaki tabela, gönderi saatlerinin düzeni ya da yazım alışkanlıkları bile tek başına bir profilin haritasını çıkarabilir.',
      'Gerçek dijital farkındalık paranoyak olmak değil, hangi verinin nerede paylaşıldığını bilinçli biçimde yönetmektir. Kimlik bölümlendirme, güçlü parolalar ve sade bir çevrimiçi iz bu disiplinin temel taşlarıdır.',
    ],
    keyPoints: [
      'Kullanıcı adı tekrarları, farklı mecralardaki profilleri saniyeler içinde birbirine bağlar.',
      'Tarayıcı parmak izi (fingerprinting), çerezler silinse bile cihaz profilini tanıyabilir.',
      'Paylaşılan dosya ve görsellerdeki metadata alanları beklenmedik cihaz bilgileri taşıyabilir.',
    ],
  },
  {
    id: 'sosyal-muhendislik',
    number: '05',
    category: 'Güvenlik',
    title: 'Sosyal Mühendislik: Koddan Önce İnsan Zihnini Okumak',
    summary:
      'En güçlü güvenlik duvarları bile tek bir ikna cümlesiyle aşılabilir. Sanal ortamlarda güven manipülasyonu, sahte kimlikler ve zihinsel savunma refleksleri.',
    readTime: '5 dk okuma',
    date: 'Kasım 2026',
    lead:
      'Siber dünyadaki en kritik zafiyet çoğu zaman yazılımların satırlarında değil, acele karar veren insan psikolojisinde saklıdır.',
    paragraphs: [
      'Sosyal mühendislik; merak, korku, aciliyet veya güven duygusunu tetikleyerek hedef kişiyi kendi eliyle bilgi paylaşmaya yönlendirme sanatıdır. Sahte destek mesajları, klonlanmış giriş ekranları veya taklit edilen tanıdık hesaplar bu yaklaşımın en yaygın yüzleridir.',
      'Karanlık sanal ortamlarda itibar taklidi özellikle sık görülür. Bir kullanıcının adına benzer tek harflik değişikliklerle açılan sahte hesaplar, doğrulanmamış bağlantılar üzerinden insanları yanıltmaya çalışır. Bu yüzden resmi hesapların tek bir güvenilir merkezden doğrulanması hayati önem taşır.',
      'Etkili savunma, duygusal aciliyet oluşturan her mesaja karşı birkaç saniye durup doğrulama yapma alışkanlığıyla başlar. Kaynağı doğrulanmamış hiçbir bağlantı veya dosya, ne kadar tanıdık görünürse görünsün güvenilir kabul edilmemelidir.',
    ],
    keyPoints: [
      'Aciliyet ve panik hissi, sosyal mühendislik senaryolarının en sık kullandığı tetikleyicidir.',
      'Tek harflik kullanıcı adı benzerlikleri (typosquatting) hesap taklitlerinde sıkça kullanılır.',
      'İki aşamalı doğrulama ve resmi profil doğrulaması riskin büyük kısmını ortadan kaldırır.',
    ],
  },
  {
    id: 'sifreleme-gece-protokolleri',
    number: '06',
    category: 'Güvenlik',
    title: 'Şifreleme, PGP İmzaları ve Gece Protokolleri',
    summary:
      'Uçtan uca şifreleme, açık-gizli anahtar dengesi ve karanlık ağ iletişiminde kriptografik doğrulamanın neden vazgeçilmez olduğuna dair yalın bir rehber.',
    readTime: '5 dk okuma',
    date: 'Ekim 2026',
    lead:
      'Modern internetin görünmeyen zırhı kriptografidir. Doğru kurulmuş bir matematiksel anahtar, milyonlarca satır veriyi dışarıdan bakan herkes için anlamsız gürültüye çevirir.',
    paragraphs: [
      'Asimetrik şifreleme modelinde herkesin görebileceği bir açık anahtar ile yalnızca sahibinin bildiği bir gizli anahtar birlikte çalışır. Mesaj açık anahtarla kilitlenir, ancak kilidi yalnızca doğru gizli anahtar açabilir. Aynı mekanizma dijital imza üretmek ve bir mesajın gerçekten o kişiden geldiğini kanıtlamak için de kullanılır.',
      'Uçtan uca şifreleme (E2EE) uygulandığında, iletiyi taşıyan sunucular dahi mesajın içeriğini okuyamaz; yalnızca şifreli paketleri bir uçtan diğerine aktarır. Sıfır bilgi (Zero-Knowledge) mimarileri ise sistem sahibinin bile kullanıcı verisine erişemeyeceği şekilde tasarlanır.',
      'Karanlık ağlardan günlük mesajlaşma uygulamalarına kadar her yerde güvenlik, gizli kalması gereken verinin matematikle korunmasına dayanır. Teknoloji değişse de güçlü kriptografi dijital özgürlüğün omurgası olmaya devam eder.',
    ],
    keyPoints: [
      'PGP dijital imzaları, taklit hesaplara karşı mesajın gerçek sahibini kanıtlar.',
      'Uçtan uca şifreleme, aracı sunucuların mesaj içeriğini görmesini engeller.',
      'Güçlü şifreleme kadar anahtarların ve cihaz güvenliğinin korunması da kritik önemdedir.',
    ],
  },
];

export const HIDDEN_DOSSIERS: HiddenDossier[] = [
  {
    id: 'dossier-onion',
    code: 'DİZİN-01',
    title: 'Örtü Ağları ve Düğüm Zinciri',
    topic: 'Ağ Mimarisi',
    summary: 'Giriş, orta ve çıkış düğümleri arasında verinin şifreli katmanlarla nasıl taşındığı.',
    details: [
      'Giriş düğümü (Guard Node) bağlantının kaynağını bilir ancak hedef adresi göremez.',
      'Orta aktarım düğümü (Relay) yalnızca önceki ve sonraki düğümü bilir; içeriği okuyamaz.',
      'Çıkış düğümü (Exit Node) hedefi görür ancak bağlantının gerçek kaynağını bilmez.',
    ],
  },
  {
    id: 'dossier-pgp',
    code: 'DİZİN-02',
    title: 'PGP Güven Ağı ve İmza Doğrulama',
    topic: 'Kriptografi',
    summary: 'Anonim topluluklarda sahte profillere karşı kimliğin matematiksel olarak kanıtlanması.',
    details: [
      'Açık anahtar parmak izi (fingerprint) profil doğrulamasında temel referanstır.',
      'İmzalı metin bloğu en küçük bir karakter değişiminde bile geçersiz hale gelir.',
      'Merkezi otorite olmadan kişiler arası güven zinciri (Web of Trust) kurulabilir.',
    ],
  },
  {
    id: 'dossier-osint',
    code: 'DİZİN-03',
    title: 'OSINT ve Dijital İz Haritalama',
    topic: 'İstihbarat Farkındalığı',
    summary: 'Halka açık kırıntıların nasıl birleşerek tam bir çevrimiçi profil oluşturduğu.',
    details: [
      'Farklı platformlarda aynı takma ad veya profil görseli kullanmak çapraz eşleşmeyi kolaylaştırır.',
      'Zaman damgaları ve yazım kalıpları aktif saat dilimini ve alışkanlıkları ortaya çıkarabilir.',
      'Bilinçli paylaşım alışkanlığı, teknik araçlardan bile daha etkili bir ilk savunma hattıdır.',
    ],
  },
  {
    id: 'dossier-archive',
    code: 'DİZİN-04',
    title: 'Yeraltı İndeks ve Gece Toplulukları',
    topic: 'Siber Kültür',
    summary: '1990’lardan 2026’ya kadar siyah-kızıl web imzalarının ve kapalı toplulukların evrimi.',
    details: [
      'Minimal metin, yüksek kontrastlı renk vurgusu ve atmosferik ses bu kültürün ortak dilidir.',
      'Büyük topluluk geçmişi ve süreklilik, geçici trendlerden çok daha fazla saygı görür.',
      'Kapalı sohbet kanalları ve doğrudan sosyal kanallar günümüzün modern yeraltı buluşma noktalarıdır.',
    ],
  },
];

export const NETWORK_LAYERS: NetworkLayer[] = [
  {
    id: 'surface',
    index: '01',
    name: 'Yüzey Ağı (Surface Web)',
    subtitle: 'Herkese Açık ve İndekslenmiş Katman',
    share: '~%5 Görünür Alan',
    description:
      'Standart tarayıcılarla erişilen, arama motorlarının taradığı haber siteleri, sosyal medya platformları ve halka açık web sayfalarının tamamı bu katmandadır.',
    characteristics: [
      'Arama motorları tarafından düzenli olarak dizine eklenir.',
      'Standart DNS ve HTTPS protokolleri üzerinden doğrudan erişilir.',
      'Yüksek görünürlük nedeniyle dijital ayak izinin en hızlı oluştuğu alandır.',
    ],
    realityCheck:
      'İnternetin en kalabalık vitrini burasıdır; ancak küresel veri hacminin yalnızca küçük bir dilimini temsil eder.',
  },
  {
    id: 'deep',
    index: '02',
    name: 'Derin Ağ (Deep Web)',
    subtitle: 'Oturum ve Yetki Arkasındaki Özel Katman',
    share: '~%90 Kapalı Veri',
    description:
      'Arama motoru botlarının giremediği tüm özel hesaplar, bulut depoları, e-posta kutuları, kapalı sunucu panelleri ve abonelik duvarı arkasındaki arşivler bu katmanda yer alır.',
    characteristics: [
      'Erişim için kullanıcı doğrulaması, davet bağlantısı veya özel anahtar gerekir.',
      'Kurumsal veritabanları ve kişisel özel mesajlaşmaların tamamı buradadır.',
      'Yasa dışı değil; günlük internet güvenliğinin doğal ve zorunlu bir parçasıdır.',
    ],
    realityCheck:
      'E-postana veya özel bir Discord sunucusuna girdiğin her an aslında Derin Ağ içinde hareket ediyorsun.',
  },
  {
    id: 'dark',
    index: '03',
    name: 'Karanlık Ağ (Darknet)',
    subtitle: 'Çok Katmanlı Şifreli Örtü Ağları',
    share: '~%5 Örtülü Ağ',
    description:
      'Standart internet altyapısının üzerinde çalışan ama özel yönlendirme yazılımları olmadan açılamayan, anonimlik odaklı kapalı ağ ekosistemidir.',
    characteristics: [
      'Trafik birden fazla şifreli düğümden sekerek yönlendirilir (onion routing).',
      'Standart .com yerine kriptografik olarak üretilmiş .onion adresleri kullanılır.',
      'Mahremiyet araçlarından sansüre dayanıklı arşivlere ve kapalı forumlara kadar geniş bir ekosistem barındırır.',
    ],
    realityCheck:
      'Filmlerdeki abartılı efsanelerin aksine yavaş, teknik ve son derece dikkat gerektiren bir ağ katmanıdır.',
  },
  {
    id: 'shadow',
    index: '04',
    name: 'Dijital Gölge ve Yeraltı Kültürü',
    subtitle: '2019’dan Bugüne Kapalı Topluluklar ve Siber Estetik',
    share: 'Kültürel Katman',
    description:
      'Sadece teknik protokollerden değil; gece aktif olan kapalı sohbet odaları, siber kültür arşivleri, minimal imza siteleri ve dijital iz bırakan ekiplerden oluşan kültürel alandır.',
    characteristics: [
      'Takma ad kültürü, yüksek kontrastlı karanlık görsel dil ve sade tipografi öne çıkar.',
      'İletişim davet bazlı Discord odaları ve doğrudan resmi sosyal kanallar üzerinden yürür.',
      'Ana akım kalabalıktan uzak, yıllar içinde olgunlaşan kendine özgü bir itibar barındırır.',
    ],
    realityCheck:
      'Bu katmanı tanımlayan şey yalnızca teknoloji değil, dijital dünyada yıllar boyunca koruduğun duruştur.',
  },
];

export const CYBER_GLOSSARY: GlossaryTerm[] = [
  {
    term: 'Tor / .onion',
    category: 'Dark Web',
    definition:
      'Trafiği gönüllü düğümler üzerinden çok katmanlı şifreleyerek ileten anonimlik ağı ve bu ağ içindeki kriptografik gizli servis uzantısı.',
  },
  {
    term: 'PGP',
    category: 'Kriptografi',
    definition:
      'Pretty Good Privacy. Metinleri uçtan uca şifrelemek ve dijital imza ile mesaj sahibinin kimliğini doğrulamak için kullanılan açık anahtar sistemi.',
  },
  {
    term: 'OPSEC',
    category: 'Gizlilik',
    definition:
      'Operasyonel Güvenlik. Hassas bilgilerin ve dijital kimlik bağlantılarının yanlışlıkla sızmasını önlemek için uygulanan davranış ve güvenlik disiplini.',
  },
  {
    term: 'OSINT',
    category: 'İstihbarat',
    definition:
      'Açık Kaynak İstihbaratı. Herkese açık web sayfaları, sosyal profiller ve metadata kayıtlarından sistematik biçimde bilgi analiz etme yöntemi.',
  },
  {
    term: 'Zero-Day',
    category: 'Güvenlik',
    definition:
      'Yazılım üreticisinin henüz fark etmediği veya düzeltme yaması yayınlamadığı, yeni keşfedilmiş güvenlik zafiyeti.',
  },
  {
    term: 'Onion Routing',
    category: 'Ağ Mimarisi',
    definition:
      'Veri paketlerini bir soğanın katmanları gibi art arda şifreleyip birden fazla ara düğüm üzerinden geçirerek trafik kaynağını gizleyen yönlendirme tekniği.',
  },
  {
    term: 'Fingerprinting',
    category: 'Dijital İz',
    definition:
      'Tarayıcı sürümü, ekran çözünürlüğü, font listesi ve donanım özelliklerini birleştirerek bir cihazı çerez olmadan bile tanıma tekniği.',
  },
  {
    term: 'Air-Gap',
    category: 'Savunma',
    definition:
      'Kritik bir bilgisayar veya veritabanının fiziksel olarak hiçbir ağa ve internete bağlanmadan tamamen yalıtılması güvenlik modeli.',
  },
  {
    term: 'Honeypot',
    category: 'Savunma',
    definition:
      'Saldırgan davranışlarını incelemek ve gerçek sistemlerden uzaklaştırmak amacıyla bilerek savunmasız gibi gösterilen tuzak sistem.',
  },
  {
    term: 'Metadata (EXIF)',
    category: 'Dijital İz',
    definition:
      'Bir fotoğraf, belge veya ses dosyasının içinde gizli duran; çekim tarihi, cihaz modeli ve konum gibi veriyi tanımlayan arka plan bilgileri.',
  },
  {
    term: 'Sandboxing',
    category: 'Savunma',
    definition:
      'Güvenilmeyen bir dosya veya kodu ana sistemden tamamen yalıtılmış kontrollü bir test alanında çalıştırma mekanizması.',
  },
  {
    term: 'Phishing',
    category: 'Sosyal Mühendislik',
    definition:
      'Güvenilir bir kurum veya kişi taklit edilerek kullanıcıdan parola, oturum veya hassas bilgi elde etmeye çalışan oltalama yöntemi.',
  },
];
