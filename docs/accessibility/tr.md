# Erişilebilirlik Beyanı

Montage Altyazı Çevirici, daha çok insanın filmlerin ve programların tadını anladıkları dilde çıkarabilmesi için var. Bu ancak aracın kendisi mümkün olduğunca çok kişi tarafından kullanılabiliyorsa işe yarar. Bu sayfa erişilebilirlik için neler yaptığımızı, nerede hâlâ yapılacak iş olduğunu ve bir engeli bize nasıl bildireceğinizi anlatır.

## Taahhüdümüz

Aracın, ne ile gezindiğine ve bir sayfayla nasıl etkileşime girdiğine bakılmaksızın herkes için çalışmasını istiyoruz. Buna klavyeyle gezinen, ekran okuyucu kullanan, daha büyük metne ya da azaltılmış harekete ihtiyaç duyan, sağdan sola yazılan dilleri okuyan veya mütevazı bir cihaz ve bağlantı kullanan kişiler dâhildir.

Aynı fikir projenin geri kalanını da şekillendirir: kayıt yok, reklam yok, ödeme yok; böylece ne para ne de bir hesap, insanla altyazı arasına girer. Altyazılar başlı başına bir erişilebilirlik teknolojisidir. Sesi duyamayan, özgün dili konuşmayan ve diyalogları metinle daha iyi takip eden insanlara yardımcı olurlar.

Erişilebilirlik sorunlarını özellik talebi olarak değil, düzeltilmesi gereken hatalar olarak görüyoruz.

## Neler Yapıyoruz

- **Klavyeyle kullanım.** Çevirici, altyazı düzenleyicisi (**Önizle ve düzenle**) ve belgeler klavyeyle kullanılabilecek şekilde tasarlandı. Odak göstergeleri bulunur; iletişim kutuları açıkken odağı içeride tutar, arkasındaki sayfayı yardımcı teknolojilerden gizler ve kapandığında odağı bulunduğunuz yere geri verir.
- **Atlama bağlantısı.** Her sayfada ilk durak "Ana içeriğe geç" bağlantısıdır.
- **Anlamsal yapı ve ARIA.** Sayfalar uygun yer işaretleri ve başlıklar kullanır. Özel denetimler standart kalıpları izler: dil seçiciler combobox ve listbox gibi, seçenek grupları radyo grubu gibi, bölümler ok, Home ve End tuşu desteğiyle sekme listesi gibi, ilerleme ise ilerleme çubuğu olarak davranır.
- **Duyurular.** Sayfa yeniden yüklenmeden gerçekleşen değişiklikler, örneğin algılanan kaynak dil ya da hedef dilin otomatik değişmesi, canlı bölgeler aracılığıyla duyurulur.
- **Düzenleyici kısayolları.** Altyazı düzenleyicisinde Ctrl veya Cmd ile F aramayı, H bul ve değiştiri, Z ve Y ise geri almayı ve yinelemeyi açar. Tam liste için [Altyazı Düzenleyici Rehberi](../subtitle-editor/tr.md)'ne bakın.
- **Tam metin görünümleri.** Özgün, Çeviri ve Karşılaştır sekmeleri her altyazı satırını eksiksiz gösterir; böylece bir ekran okuyucu dosyanın tamamını baştan sona okuyabilir.
- **Düz, seçilebilir metin.** Arayüzün büyük bölümü kolayca seçilebilen, kopyalanabilen ve sesli okutulabilen sıradan metindir. Belgeler ve bilgi sayfaları önceden oluşturulur ve JavaScript olmadan da çalışır. Çevirici JavaScript gerektirir ve kullanılamadığında bunu belirtir.
- **Arayüz dilleri.** Arayüz birçok dilde sunuluyor ve liste büyümeye devam ediyor. Her sayfa kendi dilini ve metin yönünü belirler; yerleşim yöne duyarlı stiller kullandığı için Arapça, Farsça, İbranice ve Urduca gibi sağdan sola yazılan diller doğru biçimde aynalanır.
- **Hareket ve renk.** Sisteminiz azaltılmış hareket istediğinde animasyonlar azaltılır; açık ya da koyu görünüm sistem ayarınızı izler.
- **Açık hata iletileri.** Bir dosya ya da çeviriyle ilgili sorunlar, nedeni olan öğenin yanında sade bir dille ve bir sonraki adım için bir öneriyle açıklanır.

## Erişilebilirlik Olarak Altyazılar

Araç altyazı çalışması etrafında kurulmuştur ve birkaç seçenek özellikle erişilebilirlik açısından önemlidir:

- **SDH ve işitme engelli altyazıları.** Ses açıklamaları ve konuşmacı etiketleri sesi duyamayan kişiler için yararlıdır, ancak makine çevirisini karıştırma eğilimindedir. Bunları kaldırma seçeneği desteklenen diller için varsayılan olarak açıktır. Bu açıklamalara ihtiyaç duyuyorsanız çeviriden önce **SDH / işitme engelli altyazılarını kaldır** seçeneğini kapatın.
- **İki dilli çıktı.** Özgün metni ve çeviriyi birlikte göstermek dil öğrenenlere ve çeviriyi diyalogla karşılaştırmak isteyen herkese yardımcı olur.
- **Okunabilirlik denetimleri.** Altyazı düzenleyicisi, dile göre değişen eşikleri kullanarak çok uzun satırları ve çok hızlı okuma hızlarını işaretler; çünkü zor okunan altyazılar da bir erişim sorunudur.
- **Doğru tipografi.** Noktalama, boşluk, satır bölme ve çift yönlü metin işleme her dilin kurallarını izler; bu, Arapça veya İbranice gibi yazılar kullanan okurlar için önemlidir.

## Desteklenen Ortamlar

Standart HTML, CSS, JavaScript ve WAI-ARIA ile geliştiriyoruz ve masaüstü ile mobildeki başlıca tarayıcıların güncel sürümlerini hedefliyoruz: Chrome, Edge, Firefox ve Safari. Web standartlarını izleyen yardımcı teknolojilerin çalışması beklenir; ekran okuyucular, anahtar cihazlar, sesli denetim ve tarayıcı yakınlaştırma veya metin boyutu ayarları dâhil.

Cihaz üzerinde ad tanıma gibi bazı isteğe bağlı özellikler tarayıcının yeteneklerine bağlıdır. Araç onlar olmadan da tam olarak çalışır.

## Bilinen Sınırlamalar

Site üçüncü bir tarafça denetlenmedi; bu yüzden WCAG'ye uygunluk iddiasında bulunmuyoruz. WCAG 2.2 AA düzeyini referans alıp ona doğru çalışıyoruz. Daha fazla çalışma gerektiğini bildiğimiz alanlar şunlar:

- **Yüksek karşıtlık modları.** Windows'un zorunlu renkler modu ya da karşıtlık tercihi için henüz özel stiller eklemedik; bu yüzden bu modlardaki görünüm tarayıcınıza bağlıdır.
- **Üçüncü taraf bileşenleri.** İnsan doğrulaması adımı Cloudflare tarafından sağlanır ve tartışma sayfası GitHub Discussions'ı giscus ile gömer. Erişilebilirliklerini denetleyemiyoruz, ancak biri sizi engelliyorsa yardım etmekten memnun oluruz. Hizmet durumu sayfası kendi sınırlamaları olan ayrı bir sitedir.
- **Topluluk katkıları.** Arayüz ve belgeler topluluk katkıcıları tarafından yazılır; katılıp iyileştirmeye yardım etmeniz memnuniyetle karşılanır. [Nasıl Katkıda Bulunulur](../contribute/tr.md) sayfasına bakın.
- **Makine çevirisi.** Çıktı hatalar içerebilir ve özgün altyazının zamanlaması veya stili her oynatıcıya uymayabilir; bu yüzden kullanmadan önce kısa bir kontrol yapmak değerlidir. Bir sorun görürseniz duymak isteriz. [Geri Bildirim ve Öneriler](../feedback/tr.md) nasıl bildireceğinizi anlatır.

## Bir Engeli Bildirin

Araçtaki bir şeyi kullanmak zor ya da imkânsızsa, erişilebilirlik sorunu sayılıp sayılmadığından emin olmasanız bile lütfen bize bildirin.

- **Herkese açık bildirim:** bir [GitHub issue](https://github.com/MontageSubs/subtitle-translator/issues) açın ve ne yapmaya çalıştığınızı, ne olduğunu, hangi tarayıcıyı ve yardımcı teknolojiyi kullandığınızı anlatın.
- **Özel mesaj:** herkese açık paylaşmak istemiyorsanız [Topluluğa Katılın](../community/tr.md) üzerinden bir bakımcıya ulaşın.
- **Pull request'ler:** düzeltmeler çok makbuldür. [Nasıl Katkıda Bulunulur](../contribute/tr.md) sayfasına bakın.

Proje gönüllüler tarafından yürütülüyor. Her bildirimi okuyor ve erişilebilirlik sorunlarını özellikle ciddiye alıyoruz. Diğer hatalar ve fikirler için [Geri Bildirim ve Öneriler](../feedback/tr.md) sayfasına bakın.
