# Güvenlik Açığı Bildirim Rehberi

Montage Altyazı Çevirici, kayıt ya da giriş gerektirmeden erişilebilecek şekilde, gizliliği merkezine alarak tasarlanmış kamusal bir hizmettir. Herkes kullanabildiği için dayandığı kaynakların, herkes için adil biçimde erişilebilir kalması amacıyla korunması gerekir. Bunu, denetimleri kademeli uygulayan kendi kötüye kullanım korumamızla yapıyoruz ve güvenliğini ciddiye alıyoruz.

Olası güvenlik açıklarını belirlemek ve sorumlu biçimde bildirmek için zaman ayıran herkese minnettarız. Çabalarınız hizmetin tüm topluluk için güvenli ve güvenilir kalmasına yardımcı oluyor.

Bu rehber hangi tür sorunların bildirilmesi gerektiğini, bunların özel olarak nasıl bildirileceğini ve bildirim gönderdikten sonra neyle karşılaşacağınızı anlatır.

## Güvenlik Sorunu Sayılan Durumlar

Güvenlik sorunu, kullanıcıları ya da hizmeti riske atabilecek bir açıktır. Kötüye kullanım korumasındaki zayıflıklar bizim için özellikle önemlidir; çünkü herkesin ortak kullandığı kaynakları korur. Örnekler:

- Dahili sistemlere yetkisiz erişim sağlamak.
- Hız sınırlarını ya da kötüye kullanım korumasını aşmak veya zayıflatmak, örneğin hizmetten adil payından fazlasını kullanmak için.
- Meşru kullanıcıların yanlışlıkla kısıtlanmasına yol açmak.
- Küçük isteklerle ortak kaynakların orantısız bir bölümünü tüketmek.
- Bir sayfaya, altyazı önizlemesine ya da çeviri sonucuna betik veya başka zararlı içerik enjekte etmek (örneğin siteler arası betik çalıştırma yoluyla).
- API anahtarları veya erişim belirteçleri gibi hassas bilgileri açığa çıkarmak.
- Ciddi güvenlik sonuçları doğurabilecek bir mantık hatasından yararlanmak.

Bir şeyin kapsama girip girmediğinden emin değil misiniz? Bizim duymamız daha iyi. Lütfen aşağıda anlatılan özel bildirim kanalını kullanın.

## Bir Açığı Özel Olarak Nasıl Bildirirsiniz

Lütfen güvenlik sorunlarını GitHub Issues, GitHub Discussions ya da herkese açık sohbet kanalları üzerinden açıklamayın. Herkese açık bildirimler, düzeltme hazır olmadan kullanıcıları ve hizmeti riske atabilir.

Bunun yerine [topluluğumuza katılın](../community/tr.md) ve bir ana bakımcıyla ya da topluluk yöneticisiyle özel mesajla iletişime geçin. Bize ulaşmanın en hızlı yolu budur. Tüm ayrıntıları hemen paylaşmanız gerekmiyor. Bir güvenlik kaygınız olduğunu bildiren kısa bir mesaj, konuşmayı başlatmaya yeter. Özel olarak konuşabileceklerini onayladıklarında tam bildirimi paylaşabilirsiniz.

Sohbet sizin için uygun değilse ya da GitHub'ı tercih ediyorsanız [özel güvenlik açığı bildirimi](https://github.com/MontageSubs/subtitle-translator/security/advisories/new)ni de kullanabilirsiniz. Daha erken fark edebilmemiz için lütfen sohbette de kısa bir mesaj bırakın.

## Bildiriminizde Neler Olmalı

Sorunu anlamamıza ve incelememize yardımcı olmak için lütfen aşağıdakilerden mümkün olduğunca çoğunu ekleyin:

- **Sorunun açıklaması:** Ne buldunuz ve bunun neden bir güvenlik riski oluşturduğuna inanıyorsunuz?
- **Yeniden üretme adımları:** İlgili örneklerle birlikte açık adımlar ekleyin. Bir altyazı dosyası ya da istek gerekiyorsa lütfen başkasına ait değil, kendi oluşturduğunuz içeriği kullanın.
- **Etkilenen sürüm ve ortam:** Güncel sürümü uygulamanın altındaki sürüm numarasına tıklayarak bulabilirsiniz. Mümkünse tarayıcınızı ve sürümünü de belirtin.
- **Olası etki:** Bir saldırgan bu sorundan yararlanarak neler yapabilir?
- **Anılma tercihi:** Nasıl anılmak istediğinizi ya da anonim kalmayı tercih edip etmediğinizi bize bildirin.

Her ayrıntıyı veremiyorsanız endişelenmeyin. Paylaşabildiğiniz her şey incelememize yardımcı olacaktır.

## Bildirimden Sonra Ne Olur

Topluluğun sürdürdüğü bir proje olarak sabit bir yanıt süresi garanti edemeyiz. Bildiriminizi kabul etmek, sorunu incelemek ve mümkün olan en kısa sürede bir düzeltme üzerinde çalışmak için elimizden geleni yapacağız.

Düzeltme hazır olduğunda yayımlayıp size haber vereceğiz. Süreç boyunca ek bilgiye ya da açıklamaya ihtiyaç duyarsak sizinle iletişime de geçebiliriz.

Bu arada, düzeltme yayımlanana kadar açığı ve onu tanımlayabilecek veya yeniden üretebilecek her ayrıntıyı gizli tutmanızı rica ederiz.

## Kamuya Açıklama ve Anılma

Bir düzeltme çıktığında açığın ve nasıl giderildiğinin kısa bir açıklamasını yayımlayabiliriz.

Anılmak isterseniz katkınızı açıklamada memnuniyetle belirtiriz. Bunu yalnızca izninizle yaparız ve rızanız olmadan kişisel bilgilerinizi asla yayımlamayız. Anılma, yine yalnızca isterseniz, [Teşekkürler](../acknowledgements/tr.md) sayfamızda bir yer olarak da gerçekleşebilir.

## Test Yönergeleri

Lütfen testlerinizi sorunu doğrulamak için gerekli olanla sınırlı tutun. Diğer kullanıcıları ya da hizmetin kararlılığını etkileyebilecek eylemlerden kaçınmanızı rica ediyoruz.

Özellikle şunları yapmayın:

- Otomatik taramalar çalıştırmayın ya da hizmete çok sayıda istek göndermeyin; bu, ortak kaynakları tüketebilir. Kötüye kullanım korumasını test etmek hacim gerektiriyor gibi görünüyorsa yaklaşımınızı açıklayın ve önce bize sorun.
- Hizmeti aksatmayın ya da diğer kullanıcıların onu kullanmasını engellemeyin.
- Bakımcılara ya da diğer topluluk üyelerine karşı sosyal mühendislik kullanmayın.

Belirli bir testin uygun olup olmadığından emin değilseniz devam etmeden önce lütfen bize özel olarak sorun.

## Desteklenen Sürümler

Güvenlik düzeltmeleri web uygulamasının ve hizmetin en son sürümü için yayımlanır. Eski sürümleri etkin olarak sürdürmüyoruz; bu yüzden bildirim göndermeden önce en son sürümü kullandığınızdan ve sorunun hâlâ var olup olmadığından emin olun.

## Kapsam Dışı

Aşağıdaki sorunlar bu bildirim sürecinin kapsamı dışındadır:

- Bağımlı olduğumuz üçüncü taraf hizmetlerdeki açıklar; barındırma sağlayıcıları, çeviri motorları ve topluluk platformları dâhil. Bu sorunları doğrudan ilgili sağlayıcılara bildirin.
- Yeniden üretilebilir bir güvenlik sorununu ya da anlamlı bir etkiyi göstermeyen otomatik araç bulguları.
- Hizmet reddi saldırıları ve diğer yüksek hacimli saldırılar tek başına. Bunlardan birinin ortaya çıkardığı, korumalarımızdaki bir zayıflık yine kapsam içindedir.
- Sosyal mühendislik ve fiziksel saldırılar.

---

## Teşekkür Ederiz

Güvenlik ortak bir sorumluluktur ve yardım edecek kadar önemseyen insanlar olmadan bunu yapamazdık.

Bir açık bulmuş, bir sorunu incelememize yardım etmiş ya da sadece yanlış görünen bir şeyi bildirmek için zaman ayırmış olun, katkınız için içtenlikle teşekkür ederiz.

Montage Altyazı Çevirici'yi herkes için daha güvenli ve daha iyi bir yer yapmamıza yardım ettiğiniz için teşekkürler.
