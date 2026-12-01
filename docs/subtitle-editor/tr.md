# Altyazı Düzenleyici Rehberi

Bir çeviri bittikten sonra, sonucu satır satır okumak, kulağa yanlış gelen yerleri düzeltmek ve her satırın ekranda nerede görüneceğini ayarlamak için yerleşik altyazı düzenleyicisini açabilirsiniz. Sayfa yüklendikten sonra çevrimdışı çalışır: düzenleme tarayıcınızda gerçekleşir ve düzenleyiciye yazdığınız hiçbir şey bir yere gönderilmez.

Bu rehber, klavye kısayolları ve düzenleyicinin yapmadığı birkaç şey dâhil, düzenleyicinin her bölümünü adım adım anlatır.

## Düzenleyiciyi Açmak

Bitmiş bir dosyada **Önizle ve düzenle**'yi seçin. Düzenleyici sayfanın üstünde bir pencerede açılır. Daha fazla yer isterseniz **Büyüt**'ü kullanın; pencere ziyaretiniz boyunca boyutunu hatırlar. **Kapat** pencereyi kapatır ve uygulanmamış değişiklikleriniz varsa önce onay istenir.

Düzenlemeleriniz yalnızca **Değişiklikleri uygula**'yı seçtiğinizde indirmeye yansır. Bir şey değişene kadar bu düğme devre dışı kalır. Uyguladıktan sonra **Özgün** ve **Çeviri** sekmeleri yenilenir ve düğmenin yanındaki "Düzenlendi" notu en son ne zaman uyguladığınızı gösterir.

## Sekmelere Genel Bakış

Pencerenin üstündeki sekmeler **Düzenleyici**, **Terim sözlüğü**, **Bağlam**, **Özgün**, **Çeviri** ve **Karşılaştır**'dır. İşin büyük kısmı Düzenleyici'de yapılır. Diğerleri aşağıda kendi bölümlerinde ele alınır.

## Düzenleyici Sekmesini Okumak

Her altyazı satırı bir karttır. Her kartın üstü satır numarasını ve zamanlamasını gösterir; örneğin `#12 · 00:01:02,345 → 00:01:04,100`. Altında salt okunur özgün metin ve düzenleyebileceğiniz çeviri yer alır. Çevirisi olmayan bir satırda **Çeviri eksik** yer tutucusu görünür.

Kartlar sahnelere gruplanır; ayırıcılar **Sahne 1**, **Sahne 2** gibi etiketlenir. Bunlar, çevirmenin bağlamı bir arada tutmak için kullandığı sahne grupları ile aynıdır; bu yüzden bir konuşmanın nerede bitip sonrakinin nerede başladığına dair iyi bir kılavuzdur.

Düzenlemek için çeviri metnine tıklayıp yazın. Yapıştırma her zaman düz metin ekler. Satır sonu için Enter'a, bitirmek için Esc veya Ctrl+Enter'a basın. Bir karta Tab tuşuyla ulaştıysanız düzenlemeye başlamak için Enter'a basın.

## Vurgular ve İşaretler

Her kartın başlangıç kenarı boyunca renkli bir şerit uzanır ve birkaç ipucu daha neler olduğunu anlatır:

- **Vurgu rengi şeridi:** çeviri üretildiğinden beri bu satırı düzenlediniz.
- **Kırmızı şerit ve ton:** satırın çevirisi eksik ya da içinde özgün metin kalmış olabilir.
- **Turuncu şerit ve ton:** satır çok uzun ya da okuma hızı çok yüksek. Bazı iki dilli yerleşimlerde uzun satır uyarıları daha soluk bir ton kullanır.
- **Eşleşen metni işaretlenmiş soluk ton:** satır aramanızla eşleşiyor. Geçerli eşleşme daha güçlü bir ton ve vurgu şeridi alır.
- **Kesikli çerçeve:** satır toplu değişiklik için seçilmiş.
- **Listenin yanındaki ince işaret çubuğu:** tüm dosyanın haritası. İşaretler arama eşleşmelerini ve açtığınız sorun türlerini gösterir; birine tıklamak o satıra atlar.

Kırmızı ve turuncu yalnızca açtığınız sorun türleri için görünür; bu aşağıda anlatılıyor.

## Sorun Denetimleri

Düzenleyici sorun bulduğunda listenin üstünde, her biri bir sayıyla birlikte bir düğme sırası belirir: **Çeviri eksik**, **Özgün metin kalmış olabilir**, **Satır çok uzun** ve **Okuma hızı (CPS)**. CPS saniye başına karakter demektir; sayı yükseldikçe izleyicilerin okumaya ayırabileceği süre kısalır. Eşikler hedef dile bağlıdır.

O satırları vurgulamak ve numaralarını, her birine atlamak için tıklayabileceğiniz küçük çipler olarak görmek için bir düğmeye tıklayın. Kapatmak için yeniden tıklayın. Düzenlemeler siz yazarken yeniden denetlenir; bir satır, düzelttiğiniz anda işaretlenmeyi bırakır. **Yalnızca eşleşenleri göster** açıksa ve arama kutusu boşsa bir sorun türünü açmak listeyi yalnızca o satırlara daraltır.

## Arama

Arama kutusu hem özgün metinde hem çeviride, büyük küçük harf ayrımı yapmadan arar. Kutunun yanında bir ok **Diğer arama araçları**'nı açar: eşleşme sayısı (3/12 gibi), **Yalnızca eşleşenleri göster**, **Önceki eşleşme** ve **Sonraki eşleşme**, **Geri al** ve **Yinele** ile **Bul ve değiştir**.

Üç şekilde arama yapabilirsiniz:

- **Metin:** herhangi bir sözcük ya da ifade yazın. Eşleşmeler kartların içinde işaretlenir.
- **Zaman:** `01:02:03`, `1:02` veya `90s` gibi bir zaman damgası ya da `00:10-00:20` gibi bir aralık yazın. O anda görünen satıra ya da ona en yakın satıra gidersiniz.
- **Satır numarası:** 42. satırı bulmak için `#42` yazın.

**Yalnızca eşleşenleri göster** kapalıyken her satır yerinde kalır, eşleşmeler vurgulanır ve liste ilk eşleşmeye kayar. Açarsanız liste yalnızca eşleşen satırlara küçülür. Bu, bir örüntüyle başa çıkmanın en kolay yoludur; örneğin müzik notası içeren her satır. Seçim sayfayı yeniden yükleyene kadar hatırlanır.

Sonuçlarda gezinmek için **Sonraki eşleşme** ve **Önceki eşleşme**'yi ya da aşağıdaki kısayolları kullanın.

## Bul ve Değiştir

**Yeni metin** alanı olan ikinci bir sırayı göstermek için **Bul ve değiştir**'i seçin veya Ctrl+H'ye basın. **Değiştir** geçerli eşleşmeyi, **Tümünü değiştir** ise her eşleşmeyi değiştirir.

Değiştirme yalnızca çevirilere dokunur, asla özgün metne dokunmaz ve yazdığınız metnin, büyük küçük harf dâhil, tam olarak eşleşmesini ister. Her çalıştırmadan sonra kısa bir ileti kaç satırın değiştiğini ve eşleşme özgün metinde olduğu için kaç satırın atlandığını söyler. Tam bir değiştirme, geri alma açısından tek adım sayılır.

## Geri Alma ve Yineleme

**Geri al** ve **Yinele**, düzenlemelerinizde, değiştirmelerinizde ve konum değişikliklerinizde adım adım ilerler. Tek bir düzenleme oturumunda bir karta yazdığınız her şey tek adım sayılır. Geçmiş, düzenleyiciyi kapatana kadar sürer ve Bağlam ile Terim sözlüğü sekmelerindeki değişiklikleri kapsamaz.

## Klavye Kısayolları

macOS'ta Ctrl yerine Cmd kullanın. Kısayollar, düzenleyici en üstteki pencereyken Düzenleyici sekmesinde çalışır.

| Kısayol | Ne yapar |
| --- | --- |
| Ctrl+F | Arama kutusuna odaklanır |
| Ctrl+H | Bul ve değiştir'i açar |
| Arama kutusunda Enter veya ↓ | Sonraki eşleşmeye gider |
| Arama kutusunda Shift+Enter veya ↑ | Önceki eşleşmeye gider |
| Ctrl+Z | Geri alır |
| Ctrl+Y veya Ctrl+Shift+Z | Yineler |
| Odaklanmış kartta Enter | Düzenlemeye başlar |
| Düzenlerken Enter | Satır sonu ekler |
| Düzenlerken Esc veya Ctrl+Enter | Düzenlemeyi bitirir |
| Bir karta Shift+tıklama | Bir satır aralığı seçer |
| Esc | Değiştirme sırasını kapatır; sıra zaten kapalıysa pencereyi kapatır |

İmleç arama ya da değiştirme alanındayken Ctrl+Z ve Ctrl+Y, altyazı düzenlemelerinize değil, o alandaki metne etki eder.

## Birden Çok Satır Seçmek

Seçmek için bir kartın metinden uzak, boş bir yerine tıklayın. Seçimi kaldırmak için yeniden tıklayın. Shift'e basılı tutup başka bir karta tıklayarak ikisi arasındaki her satırı seçin. Kilitli satırlar atlanır.

Seçim, listenin gösterdiğini izler. **Yalnızca eşleşenleri göster** açıkken arama yaparsanız ilk ve son eşleşmeyi seçerek tüm eşleşen satırları tek seferde alabilirsiniz.

Toplu seçim, birçok satırın konumunu aynı anda değiştirmek için kullanılır. Sonraki bölüme bakın.

## Altyazı Konumunu Değiştirmek

Her kartın başlığının bitiş tarafında küçük bir konum simgesi vardır. Satır varsayılan konumdan farklı olduğunda vurgulanır. Tıklayın; sol üstten sağ alta dokuz yerleşimlik bir ızgarayla **Altyazı konumu** başlıklı bir pencere açılır. Birini seçin, satır taşınır.

Birçok satırı birlikte taşımak için önce yukarıda anlatıldığı gibi seçin, sonra seçili herhangi bir satırdaki konum simgesine tıklayın. Pencerenin başlığı o zaman satır sayısı olur ve seçiminiz hepsine uygulanır. Şarkılar ve ekrandaki yazılar bunu yapmanın olağan nedenleridir.

Konumlar dosyaya ASS hizalaması, WebVTT cue ayarları ya da SRT etiketleri olarak yazılır. Bir oynatıcının bunlara ne kadar uyduğu, özellikle SRT için, değişir.

## "Projeyi destekle" Kredisi

**Projeyi destekle** açıksa son altyazı satırından sonra birkaç saniye gösterilen kısa bir kredi eklenir. Düzenleyicide son kart olarak, **Özgün metin korundu** etiketiyle görünür. Düzenlenemez veya taşınamaz ve çevirinin parçası değildir. Altyazılarınızdan değil, bir ayardan üretilir.

Kaldırmak için düzenleyiciyi kapatın, çeviricide **Çıktı**'yı açın, **Diğer seçenekler**'i genişletin ve **Projeyi destekle**'yi kapatın. Düzenleyiciyi bir sonraki açışınızda kart gitmiş olur. Varsayılan olarak açıktır; çünkü insanların aracı keşfetme yollarından biridir. [Nasıl Katkıda Bulunulur](../contribute/tr.md#support-this-project) fikri ve açık tutarsanız neden çok memnun olacağımızı anlatır.

## Bağlam ve Terim Sözlüğü

Bu iki sekme, çeviriden önce de belirleyebileceğiniz ayarları barındırır. **Terim sözlüğü**, her biri için istediğiniz çeviriyle birlikte terimlerin bir listesidir. **Bağlam**, motorun hikâyeyi anlamasına yardımcı olan, karakter sayacı olan kısa bir arka plan notudur. **Geçmişten içe aktar** notu önceki bir işten kopyalar. Bazı motorlar bağlamı desteklemez ve bu durumda sekme kilitlidir.

Kaydetmek için **Değişiklikleri uygula**'yı seçin. Bu dosya bir sonraki çevrildiğinde etkili olurlar ve şu an gördüğünüz satırları değiştirmezler.

## Özgün, Çeviri ve Karşılaştır

**Özgün** kaynak altyazı dosyasını metin olarak, **Çeviri** ise çevrilmiş dosyayı indirileceği hâliyle gösterir. İkisinde de bir **İndir** düğmesi vardır. Çeviri sekmesi yalnızca **Değişiklikleri uygula**'yı seçtikten sonra değişir.

**Karşılaştır** iki dosyayı yan yana, satır satır hizalı olarak, altta dil adlarıyla koyar. Yatay kaydırma iki taraf arasında bağlantılıdır. Salt okunurdur; bu yüzden gerçek dosyanın son kontrolü için en uygunudur.

## Sınırlamalar

- Özgün metin düzenlenemez. Yalnızca çeviriler düzenlenebilir.
- Kredi satırı, yukarıda anlatıldığı gibi, kilitlidir.
- **Bölünmüş** yerleşimde konum ızgarası yalnızca çeviri için yerleşimler sunar; bunlar çevirinin kendi satırı ve orta satırdır. Diğer dilin kapladığı alan sabittir; bu yüzden diğer dilin konumunu değiştiremezsiniz. Bölünmüş yalnızca iki dilli çıktı için geçerlidir ve SRT üst üste yerleşime döner.
- Geri alma geçmişi düzenleyiciyi kapattığınızda kaybolur ve Bağlam ile Terim sözlüğü değişiklikleri onun içinde değildir.
- Zamana ya da satır numarasına göre arama satırları seçer, ancak metni vurgulamaz.

## Sağdan Sola Yazılan Diller

Sağdan sola yazılan arayüz dillerinde düzenleyicinin tamamı aynalanır. Sekmeler, arama araçları, her karttaki şerit ve konum simgesi taraf değiştirir; geri al ve yinele simgeleri yön değiştirir. Bu rehberin sol ve sağ yerine şeylerin başlangıcından ve sonundan söz etmesinin nedeni budur. Her karttaki altyazı metni kendi dilinin yönünü izler.

## Sorunları Bildirmek

Düzenleyici penceresinin altındaki **Nasıl kullanılır** bağlantısı sizi bu sayfaya getirir. Düzenleyicide bir şey burada anlatıldığı gibi davranmıyorsa duymak isteriz; [Geri Bildirim ve Öneriler](../feedback/tr.md) nasıl bildirim göndereceğinizi anlatır.

Satır numarasını (`#12` gibi), hemen öncesinde ne yaptığınızı ve sayfanın altında gösterilen sürüm numarasını eklemeniz işimizi kolaylaştırır. Düzenleyicinin erişim ve klavye yönü için [Erişilebilirlik Beyanı](../accessibility/tr.md)'na bakın.
