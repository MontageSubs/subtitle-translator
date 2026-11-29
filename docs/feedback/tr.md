# Geri Bildirim ve Öneriler

Bir hata mı buldunuz, aracı daha iyi yapacak bir fikriniz mi var? Bize söyleyin.

<div align="center">

| [Hata Bildir](https://github.com/MontageSubs/subtitle-translator/issues/) | [Tartışmaya Katıl](https://github.com/MontageSubs/subtitle-translator/discussions/) |
| :---: | :---: |

</div>

Aşağıdaki bölümler sık karşılaşılan durumları ve bildirim yaparken nelerin eklenmesi gerektiğini anlatıyor.

---

## Çeviri Sorunları

Çeviri sorunları genellikle iki gruba ayrılır.

**1. Çeviri okurken doğal gelmiyor**

Kalıp cümleler, yerini bulmayan sözcükler ya da dil bilgisi hataları çoğunlukla çeviri motoruna ve motorun aldığı bağlama bağlıdır. Şunları deneyebilirsiniz:

- **Terim sözlüğü**: Özel isimlerin ve terimlerin nasıl çevrileceğini önceden belirleyin; dosya boyunca tutarlı kalsınlar. Bu özelliği farklı çeviri motorlarıyla çalışacak şekilde uyarladık.
- **Özel adları algıla**: Desteklenen diller için yerleşik model karakter adlarını çıkarır ve sizin için terim sözlüğü oluşturur; böylece adlar tutarlı kalır. (Not: Latin alfabesi kullanan diller arasında özel adlar genelde değişmez, bu yüzden bu dil çiftlerinde özellik sunulmaz.)
- **Bağlam**: Çeviri motoruna arka plan olarak sahneyi ya da konuşmanın konusunu anlatın (örneğin: "Bu, bir annenin sevgisi ve bir kurtarma hikâyesi. Rachel oğlunu kurtarmak için her şeyi yapıyor."). Bu alan arka plan bilgisi içindir, yapay zekâya talimat vermek için değil. "Daha doğal çevir" gibi komutlar yazmayın.
- **Sahne aralığı (sahne bazlı çeviri)**: Çeviri motorları uzun metinlerde önceki ayrıntıları unutabilir. Bunu önlemek için sahne bazında çeviriyoruz; altyazıyı Sahne aralığı değerine göre bölümlere ayırıyoruz (varsayılan 30 saniye). 500 satırdan kısa diyaloglu bölümlerde 15 saniyeye indirmek çoğu zaman daha iyi sonuç verir. 0 ile 99.999 saniye arasında ayarlayabilirsiniz. 0'da her altyazı satırı ayrı çevrildiğinden çeviri kopuk kalabilir. Aralık çok büyükse de motor odağını kaybedebilir ve kalite düşer.
- **Çeviri motorunu değiştirin**: Belki başka bir motor bu dili ya da üslubu daha iyi karşılıyordur.

**2. Çeviri bozuk çıkıyor**

Orijinal metin çeviriye sızıyorsa, noktalama yanlış yerdeyse ya da çevrilmeden kalan satırlar varsa sorun bizim kodumuzda olabilir.

Çeviriden önce ilişkili altyazı satırlarını tam cümleler halinde birleştiriyor, sonra çeviriyi özgün altyazı bölümlerine geri bölüyoruz. Farklı cümle yapıları ve altyazı biçimleri bu adımı zaman zaman zorlayabiliyor.

Altyazı dosyalarını ya da çevrilmiş içeriği sunucuda saklamadığımız için sorunu yeniden üretebilmek amacıyla özgün altyazı dosyasına ihtiyacımız var. Bildirim yaparken lütfen şunları ekleyin:

- Özgün altyazı dosyası.
- Hedef dil ve ekrandaki ayarların ekran görüntüsü.
- İndirme düğmesinin altındaki çeviri günlüğü.
- Sorunlu satırlar ve beklediğiniz sonuç.

**Çeviri günlüğü hakkında:** Günlük alanı, geçerli çeviri işinin tanılama bilgilerini içerir. Gizlilik nedeniyle günlük doğrudan çeviri motorundan tarayıcınıza gönderilir ve geliştirme ekibi tarafından görülemez. Bildirime eklemeniz sorunu bulmamızı çok kolaylaştırır.

Günlük kalıcı olarak saklanmaz. Sayfayı yenilemek ya da yeni bir çeviri başlatmak onu siler; bu yüzden önce kopyalayın ya da kaydedin.

**İçeriğin bir kısmı çevrilmediğinde**

Özgün altyazıda birden fazla dil karışıksa çeviri motoru giriş dilini belirlemekte zorlanıp içeriğin bir kısmını atlayabilir.

Örneğin İngilizce ile İspanyolca arasında gidip gelen bir diyaloğu Fransızcaya çevirirken "Otomatik algıla (çevrim içi)" bile iki dili ayırt edemeyebilir. Motor bir dili anlar, diğerini atlar ve çevrilmemiş satırlar kalır.

Birçok yöntem denedik ama diller sürekli değiştiğinde sorun devam edebiliyor. Sahne aralığını küçültmek ve aynı anda "Otomatik algıla (çevrim içi)" kullanmak yardımcı olabilir. Yine de aralığı çok düşürmek, motorun konuşmanın akışını izlemesini zorlaştırır.

**İpucu:** Esas olarak İngilizce için tasarlanmış çeviri motorları diğer dillerde sıklıkla zayıf kalır; diğer diller için tasarlananlar ise genellikle İngilizceyi anlar. Altyazınızda hem İngilizce hem başka bir dil varsa (örneğin İngilizce ve İspanyolca) giriş dilini o diğer dil (örneğin İspanyolca) olarak ayarlamayı deneyin. Motor iki dili de daha iyi işleyebilir.

## Hizmet Bağlantı Sorunları

Bazı kullanıcılar hizmete erişemediğini ya da kullanamadığını bildiriyor. Bu sorunlar genellikle iki nedenden birine dayanır.

Birincisi ağdır. Bağlantı zaman aşımına uğrayabilir ya da sunucularımıza ulaşılamayabilir. Veri miktarını ve bağlantı gecikmesini azaltmaya çalıştık, ancak bazı bölgelerdeki ağ koşulları yine de sorun çıkarabilir.

İkincisi reklam engelleyiciler ve DNS filtreleridir. Bu araçların bazıları arka uç sunucumuzun kullandığı alt alan adlarını yanlışlıkla engelleyip hizmetin çalışmasını durdurabilir.

Bağlanamıyorsanız çözüm adımları için [Hizmete Ulaşamıyor musunuz? Sebebi DNS Filteriniz Olabilir](../service-access/tr.md) sayfasına bakın.

## Arayüz ve İşlevler

Bir şey beklediğiniz gibi çalışmıyorsa ya da bir düğme yanıt vermiyorsa bize bildirin.

Altyazı önizlemesi aslında tarayıcıda çalışan küçük bir [düzenleyici](../subtitle-editor/tr.md)dir; altyazı biçim dönüşümünü ve uyumluluğunu gerçek zamanlı olarak ele alır. Bildirim yapmadan önce en son sürümü kullandığınızdan emin olun: sayfanın altındaki sürüm numarasına tıklayıp güncellemelerin denetlenmesi için birkaç saniye bekleyin. Sorun yeni sürümde düzelmiş olabilir. Hâlâ sürüyorsa bildiriminize sürüm numarasını ekleyin.

## Güvenlik Açıkları

Bir güvenlik açığı ya da ciddi bir mantık hatası bulduysanız ana geliştiricilerle özel olarak iletişime geçin. GitHub Issues'a veya herkese açık topluluk kanallarına yazmayın; böylece ayrıntılar yayılmadan önce inceleyip düzeltmek için zamanımız olur. Ayrıntılar [Güvenlik Açığı Bildirim Rehberi](../security/tr.md)'nde.

---

## Nereye Bildirmeli?

**GitHub Issues**

[GitHub Issues](https://github.com/MontageSubs/subtitle-translator/issues/) hata bildirimleri ve düzeltmelerin takibi için ana kanalımızdır.

**Topluluk Platformları**

GitHub hesabınız yoksa topluluk sohbet gruplarından da bize ulaşabilirsiniz. [Topluluğa Katılın](../community/tr.md) sayfasına bakın.

**GitHub Discussions**

Deneyimlerinizi paylaşmak, fikir alışverişi yapmak ve iyileştirme önerilerinde bulunmak için [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions/)'ı kullanın. Hata bildirimleri Issues'a aittir.

Toplulukta aktif olmayı düşünüyorsanız [Davranış Kuralları](../code-of-conduct/tr.md)'nı okumak için biraz zaman ayırın.

---

## Yardımınız İçin Teşekkürler

Sorunları bildirmek ve projeyi iyileştirmek için zaman ayırdığınız için teşekkür ederiz.

Düzeltilen her hata, verilen her öneri projeyi bir adım ileri taşıyor. Bu iş yalnızca bakım ekibinin sırtında değil. Sorun bildiren, deneyimini paylaşan ve fikir sunan kullanıcılar da bu aracı şekillendiriyor. Açık kaynaklı bir projeyi tüm topluluğun emeği yapan şey de bu.
