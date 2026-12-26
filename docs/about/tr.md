# Montage Altyazı Çevirici Hakkında

Montage Altyazı Çevirici, MontageSubs topluluğu tarafından geliştirilen ve sürdürülen, ücretsiz ve açık kaynaklı bir altyazı çeviricisidir. SRT, VTT ve ASS altyazı dosyalarını 200'den fazla dil arasında çevirir, altyazıları doğrudan MKV videolardan okuyabilir. Kayıt yok, reklam yok, kullanıcı takibi yok.

## Biz Kimiz

MontageSubs; sinema ve dizi tutkunlarından, altyazı yapımcılarından ve geliştiricilerden oluşan kâr amacı gütmeyen bir topluluktur. Altyazının ayrıntılarına önem veririz: çeviri kalitesi, doğru zamanlama ve profesyonel dizgi.

Topluluğumuzun MontageSubs adlı kendi fansub grubu da var; bu grup altyazıları tamamen elle hazırlar. Bu iş titiz ve yavaştır; tek bir yapım haftalar sürebilir. Sonuç olarak birçok film ve dizi hiçbir zaman fansub alamaz; izleyiciler ya beklemek ya da düşük kaliteli makine çevirisine razı olmak zorunda kalır.

## Altyazı Çeviriciyi Neden Yaptık

Bu iki uç arasında bir seçenek istedik: karmaşık kurulum ve ücret olmadan, herkese düzgün yerleşimli, okunaklı bir çeviri veren hızlı ve basit bir araç.

Araç, kendi ekibimizdeki altyazı yapımcıları için ön çeviri taslağı hazırlayan dahili betikler olarak başladı. Gerçek altyazı işinden doğduğu için, altyazı yapımcılarının ihtiyaç duyduğu özelliklere sahip: video dosyalarından altyazı okuma, işitme engelli altyazılarını ele alma ve okuma hızı denetimi gibi. Sonra onu geliştirdik ve herkese açtık.

## Altyazı Çevirici Nasıl Çalışır

Çoğu çeviri aracı altyazıyı çeviri motoruna satır satır gönderir. Bu yöntem çevredeki bağlamı atar; birkaç altyazı satırına yayılan cümleler parça parça çevrilir ve sonuç yapay diyaloglar, tutarsız terimler ve yanlış ifadeler olur.

Sistemimiz önce ilişkili altyazı satırlarını tam cümleler halinde birleştirir, ardından sahnelere göre gruplar. Her sahne, zaman damgası ya da biçimlendirme olmadan akıcı bir metin olarak çeviri motoruna gönderilir; böylece motor konuşmanın bütününü anlar.

Daha zor kısım, çeviriyi özgün zaman çizelgesine geri koymaktır: çevrilmiş cümleleri ayırıp zamanlarıyla birlikte her altyazı satırına yeniden yerleştirmek. Bu, Çince ve Japonca gibi açık sözcük sınırı olmayan diller için özellikle karmaşıktır. Tüm dil çiftlerinde zamanlama ve yapı bozulmasın diye bu aşamaya çok emek veriyoruz.

## Altyazı Çalışmasına Yönelik Özellikler

- **Sahne bazlı çeviri.** Çeviri motoru ayrı satırlar yerine tüm sahneyi alır. Kaydırıcı, sahnelerin ne kadar ince bölüneceğini çevrilen içeriğe göre ayarlamanıza olanak tanır.
- **Zorunlu terim sözlüğü.** Belirlediğiniz adlar ve terimler, terim sözlüğünü desteklemeyen motorlarda bile çeviri boyunca tutarlı biçimde uygulanır.
- **Cihaz üzerinde ad algılama.** İngilizceden Japoncaya olduğu gibi adların farklı yazıldığı dil çiftlerinde, tarayıcıda çalışan küçük bir model adları tanır ve gözden geçirmeniz için terim sözlüğünü hazırlar.
- **Zamanlama kurtarma ve otomatik düzeltme.** Çevrilmiş cümleler özgün altyazıyla yeniden hizalanır; eksik ya da bozuk bölümler gibi motorun yol açtığı hatalar otomatik olarak algılanıp düzeltilir.
- **Altyazıya özel araçlar.** Altyazıları doğrudan MKV videolardan okuyun, SDH açıklamalarını kaldırın, şarkı sözlerini özgün dilinde tutun, iki dilli altyazı ya da biçimlendirilmiş ASS dosyası dışa aktarın.
- **Yerleşik inceleme.** Yan yana karşılaştırma görünümlü çevrimdışı altyazı düzenleyicisi eksik çevirileri, kalan özgün metni, çok uzun satırları ve çok hızlı okuma hızını işaretler. [Altyazı Düzenleyici Rehberi](../subtitle-editor/tr.md)'ne bakın.
- **Verileriniz cihazınızda kalır.** Çeviri geçmişi ve indirilen modeller tarayıcınızda saklanır, arayüz birçok dilde sunulur.

Bu özelliklerin arkasındaki teknoloji için [Çeviri Motorları ve Model Desteği](../model-access/tr.md) sayfasına bakın.

## Dil Desteği ve Neden NMT Seçtik

Araç 200'den fazla dili destekler. Geniş kapsam, her dil çiftinde aynı kalite anlamına gelmez ve bazı durumlar hâlâ iyileştirme bekliyor. Topluluğun geri bildirimlerine göre ayarlamaya devam ediyoruz.

Sıkça neden yapay zekâ tabanlı büyük dil modeli (LLM) kullanmadığımız soruluyor. LLM'ler genel olarak daha iyi çevirir, ama tipik bir altyazı dosyası yaklaşık 1.500 satırdır ve her kullanıcı için bu kadarını işlemek ücretsiz bir topluluk hizmeti için fazla pahalıdır; kazanılan kalite de maliyeti karşılamaz.

Bu yüzden sinirsel makine çevirisini (NMT) seçtik ve çevresindeki işlemeye büyük emek verdik. Günümüzün NMT motorları LLM'lerin (yapay zekâ) avantajlarının çoğunu özümsedi; hızlı yanıt veriyor, maliyeti düşük ve eski tip makine çevirisinin katılığından büyük ölçüde sıyrıldı. Zayıf nokta, altyazıların genellikle nasıl işlendiğinde yatıyor: geleneksel makine altyazı çeviri hizmetleri bağlamsız çalışır, çoğunlukla satır satır çevirir ve ifadeler sıkça yan çıkar. Bunu sahne bazlı çeviriyle; buna zorunlu terim sözlüğü, ad algılama, zamanlama kurtarma ve otomatik düzeltme ekleyerek çözüyoruz. Projenin kodunun büyük kısmını bu bölüm oluşturuyor ve sayesinde NMT kalitesini mümkün olan en yükseğe taşıyabiliyoruz. LLM maliyetleri yeterince düşerse desteklemekten memnun oluruz; API kotaları ya da başka kaynaklar da çok makbul. Ayrıntılar [Nasıl Katkıda Bulunulur](../contribute/tr.md) sayfasında.

## Gizlilik ve Şeffaflık

Araç hesap gerektirmez, reklam içermez, kullanıcı profili çıkarmaz ya da takip etmez. Çerez kullanmıyoruz. Altyazılar sunucularımızdan yalnızca çeviri motoruna ulaşmak için geçer ve asla saklanmaz.

Kod tamamen açıktır ve site doğrudan GitHub Actions ile yayımlanır; yani herkes nasıl çalıştığını doğrulayabilir. Ayrıntılar [Gizlilik Politikası](../privacy/tr.md)'nda.

## Sınırlamalar ve Hizmet Durumu

Proje gönüllüler tarafından boş zamanlarında sürdürülür. Hizmeti kararlı tutmaya çalışıyoruz, ancak kâr amacı gütmeyen bir çalışma olduğu için kesintisiz çalışacağını garanti edemeyiz. Bakım, yukarı akış sağlayıcılardaki değişiklikler ya da bakım ekibinin meşguliyeti geçici kesintilere yol açabilir; anlayışınız için teşekkürler. Ayrıntılar [Hizmet Şartları](../terms/tr.md)'nda.

Şunu açıkça söyleyelim: Bu araç profesyonel bir çevirmenin ustalığının yerini tutmaz. Amacı, iyi altyazı çevirisini mümkün olduğunca çok kişiye ulaştırmak; saniyeler içinde eksiksiz, düzgün yerleşimli ve oldukça doğru bir altyazı dosyası üretmektir. Makine çevirisi yine de yanılabilir ve karmaşık ASS dizgisi elle düzeltme gerektirebilir; bu yüzden yayımlamadan önce sonucu kontrol edin.

## Katılın

Montage Altyazı Çevirici bir topluluk projesidir ve her tür katkıya açıktır: kod, hata bildirimi, fikir, arayüz çevirisi, topluluk işleri, API kotası ya da sadece aracı başkalarına anlatmak.

- **Kaynak kodu:** [GitHub deposu](https://github.com/MontageSubs/subtitle-translator)
- **Topluluk:** [Topluluğa Katılın](../community/tr.md)
- **Nasıl yardım edilir:** [Nasıl Katkıda Bulunulur](../contribute/tr.md)
- **Topluluk kuralları:** [Davranış Kuralları](../code-of-conduct/tr.md)
- **Erişilebilirlik:** [Erişilebilirlik Beyanı](../accessibility/tr.md)
- **Güvenlik:** [Güvenlik Açığı Bildirim Rehberi](../security/tr.md)

---

<div align="center">

Sevgiyle yapıldı ❤️ MontageSubs Topluluğu

</div>
