# Montage Altyazı Çevirici'yi Yerelleştirmeye Yardım Edin

Montage Altyazı Çevirici, topluluğun birlikte sahip çıktığı açık kaynaklı bir proje. Dilin, insanlarla altyazılar ya da başka kültürlerin hikâyeleri arasında bir duvar olmaması gerektiğine inanıyoruz. Çevirmen, altyazı yapımcısı, geliştirici ya da sadece dili seven biri olun, burada size bir yer var. Küçük büyük her katkı, bu aracı herkes için biraz daha iyi yapıyor.

## Çeviriye Nasıl Bakıyoruz

İyi bir yerelleştirme kelimeleri çevirmekten ibaret değildir. Kullanıcı hangi dili konuşursa konuşsun aracın doğal ve rahat kullanılmasını sağlamaktır. Bağlı kaldığımız birkaç ilke:

* **Sözcüğü değil anlamı çevirin.** Bir düğmenin ya da seçeneğin gerçekte ne yaptığını anlamak için biraz zaman ayırın, sonra o fikri kendi dilinizde açık ve doğal biçimde ifade edin.
* **Yapay zekâ bir yardımcıdır, insan incelemesinin yerini tutmaz.** Yapay zekâ hızlı çeviri yapmaya yardım eder ama ton, nüans ve bağlamı kolayca kaçırır. İnsan gözünden geçmemiş, tamamen makine çevirisi katkıları kabul etmiyoruz.
* **Emin değilseniz sorun.** Altyazı araçlarında epeyce teknik terim var. Bir özelliğin ya da seçeneğin ne anlama geldiğinden emin değilseniz toplulukta ya da GitHub Discussions'ta sorun, birlikte uygun ifadeyi bulalım.
* **Dil kodlarında tutarlı olun.** [ISO 639](https://en.wikipedia.org/wiki/ISO_639) ve [BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag) standartlarını izliyoruz. Mümkünse iki harfli dil kodlarını kullanın; örneğin İngilizce için `en`. Bölgesel varyantlar için BCP 47 etiketlerini kullanın; örneğin Brezilya Portekizcesi için `pt-BR`.
* **Lisansı bilin.** Tüm katkılar MIT Lisansı kapsamındadır. Katkıda bulunmadan önce [Davranış Kuralları](../code-of-conduct/tr.md)'nı okuyun.

---

## Katkı Yolları

Yerelleştirme, katılmanın birçok yolundan yalnızca biri. Sözcüklerle uğraşmayı, belge yazmayı ya da kod yazmayı seviyor olabilirsiniz; yardım edebileceğiniz bir yer mutlaka var. Diğer yollar için [katkı sayfasına](../contribute/tr.md) göz atın.

### 1. Kullanıcı Arayüzü

Arayüz çevirileri GitHub'da dosyaları doğrudan düzenleyerek değil, Weblate ve Crowdin üzerinden yönetilir. Mevcut çevirileri iyileştirebilir ya da yeni bir dil ekleyebilirsiniz.

* **Nerede katkı verilir:** Aşağıdaki platformlardan birini kullanın.
    * [Weblate](https://hosted.weblate.org/projects/subtitle-translator/web-interface/)
    * [Crowdin](https://crowdin.com/project/montage-subtitle-translator)
* **Nasıl başlanır:** Bu platformları ilk kez mi kullanıyorsunuz? [Topluluğa katılın](../community/tr.md), başlamanıza yardım edelim.
* **Yeni diller:** Platformlardan birinde doğrudan başlayabilir ya da [GitHub Issues](https://github.com/MontageSubs/subtitle-translator/issues/) veya [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions) üzerinden bize haber verebilirsiniz.
* **İş akışı:** Platformda gönderin → takım arkadaşları inceleyip onaylar → `beta` dalında test edilir → `main` dalından yayımlanır.

### 2. Belgeler

Rehberler ve topluluk belgeleri [Markdown](https://en.wikipedia.org/wiki/Markdown) ile yazılır ve deponun `docs/` klasöründe tutulur.

* **Nerede katkı verilir:** Belgeleri doğrudan GitHub'da düzenleyip PR gönderin.
* **Hızlı düzenleme:** Sayfanın üstündeki ya da başlığın yanındaki "Bu sayfayı geliştir" bağlantısına tıklayarak GitHub'da ilgili dosyayı açın.
    * Belge sizin dilinizde henüz yoksa bağlantı İngilizce sürüme gider. İlgili dil koduyla yeni bir dosya oluşturun; örneğin `pt-BR.md`.
* **Çifte iş yapmayın:** Başlamadan önce `beta` dalındaki `docs/` klasörüne bakıp aynı belge üzerinde çalışan başka birinin olmadığından emin olun.
* **Dosya yapısı:** `about/` gibi klasör adları sayfa URL'sinin parçasıdır ve yol tüm dillerde aynıdır.
* **İş akışı:** PR gönderin → ana geliştiriciler inceler → yayın için `main` ile birleştirilir (bazı belgeler önce ince ayar için `beta`'dan geçer).

### 3. Web Sitesi Üstverisi

Web sitesi üstverisi `app/src/metadata/` içinde, her dil için ayrı bir dosyada (`en.json` gibi) bulunur. İnsanların web'de gezinirken, sosyal medyada ya da yapay zekâ araçlarına sorarken projenin ne olduğunu, ne yapabildiğini ve bilgiyi nerede bulacaklarını anlamasına yardımcı olur.

İyi üstveri, birebir çeviriden fazlasını ister. Dilinizi konuşan kullanıcıların projeyi ve özelliklerini doğal olarak nasıl anlatacağını düşünün. Adı, açıklamayı ve özellik özetlerini yerel kullanıcılara açık ve tanıdık gelecek şekilde uyarlayın. Doğru ISO 639 veya BCP 47 dil kodunu kullanın. Değişiklikler PR ile gönderilir, `beta` dalında test edilir, sonra yayın için `main` dalıyla birleştirilir.

### 4. Model Tanıtım Kartları

Cihazda çalışan her modelin açıklaması `app/src/model-catalog/` içinde yer alır. Her modelin kendi [JSON](https://en.wikipedia.org/wiki/JSON) dosyası vardır ve çevrilmiş içeriği işaretlemek için dil kodları kullanılır.

Bir modelin JSON dosyasını düzenleyip PR göndererek açıklamasının daha anlaşılır olmasına yardım edebilirsiniz. Amaç, her modelin yeteneklerinin ve özelliklerinin kullanıcılar için kolay anlaşılır olmasıdır.

### 5. Dile Özgü Altyazı İşleme

Dile özgü kurallar `app/src/lib/subtitle/language/` içindedir. Altyazı sunum kurallarını, işleme kurallarını ve öncelik sırasını kapsar.

Kendi dilinizdeki altyazı yapım yöntemlerini ya da izleyici topluluğunun normlarını biliyorsanız bu kuralları gerçeğe daha uygun hâle getirmemize yardım etmenizi çok isteriz. Kod yazmayı bilmeniz gerekmiyor. Bildiklerinizi toplulukla paylaşmanız yeter; bakım ekibi ve geliştiriciler bunu koda dökmenize yardım eder.

---

## Birlikte Üretelim

Biz altyazıyı seven ve birbirinden öğrenmeyi sevenleriz. Deneyimli bir çevirmen, altyazı araçlarıyla ilgilenen bir geliştirici ya da sadece özenle yapılmış altyazıdan hoşlanan biri olun, burada hoş geldiniz.

Uğrayıp selam verin, fikirlerinizi paylaşın ve altyazı çevirisini herkes için biraz daha kolaylaştırmaya yardım edin. Katılmanın başka yolları için [katkı sayfasına](../contribute/tr.md) da bakabilirsiniz.

* **Topluluk:** [Topluluğa Katılın](../community/tr.md)
* **Proje bağlantıları:** [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions) | [Kaynak kodu](https://github.com/MontageSubs/subtitle-translator)

**Teşekkürler**

Katkıda bulunanlar [Teşekkürler](../acknowledgements/tr.md) sayfasında anılabilir. Orada yer almak isteyip istemediğiniz ve hangi adla yer alacağınız tamamen size kalmış: adınızın görünmesini ya da görünmemesini istiyorsanız bakım ekibinden birine ya da toplulukta söylemeniz yeterli. Onayınız olmadan kişisel bilgilerinizi asla yayımlamayız.
