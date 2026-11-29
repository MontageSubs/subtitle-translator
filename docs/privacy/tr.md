# Gizlilik Politikası

Bu gizlilik politikası **Montage Altyazı Çevirici** için geçerlidir. MontageSubs topluluğunun genel gizlilik politikası değildir; ancak aynı temel ilkeleri benimsiyoruz: **tasarımdan itibaren gizlilik, açıklık ve şeffaflık**.

## Bu Aracın Arkasındaki Gizlilik Felsefesi

Biz, sevgiyle çalışan açık kaynaklı bir altyazı topluluğuyuz. Bu çeviri aracı, topluluktaki katkıcıların gönüllü olarak ayırdıkları zaman, beceri ve kaynaklarla sürdürülüyor ve altyazıyı seven herkese hizmet etmek için var.

"Tasarımdan itibaren gizlilik"i bu aracın en önemli öncülü sayıyoruz: **hesap yok, kullanıcı profili yok, altyazı içeriği saklanmaz**. Amacımız, kaliteli çeviri sunmaya devam ederken gizliliğinizi olabildiğince korumaktır.

## Verilerinizi Nasıl İşliyoruz

### 1. Varsayılan durum: yalnızca çevirinin gerektirdiğini işleriz

Tüm kullanıcılara en yüksek standartta gizlilik koruması sağlamayı taahhüt ediyoruz. **Aşağıda açıklanan otomatik koruma mekanizması olağandışı bir etkinliği işaretlemediği sürece, veritabanımızda sizinle ilişkili hiçbir kayıt bırakmayız.**

Uygulamada bu şu anlama gelir:

- **Kayıt ya da giriş gerekmez**: Hizmet giriş veya kayıt istemez. E-posta adresinizi, adınızı ya da benzeri bilgileri toplamayız.
- **Kullanıcı profili oluşturulmaz**: Kâr amacı gütmeyen bir kuruluşuz; kâr için kullanıcı profili çıkarma ya da davranış verisi analiz etme gibi bir motivasyonumuz yok.
- **Ticari reklam yok**: Her türlü ticari reklam gizlilik riski taşır. Hiçbir ticari reklam entegre etmiyoruz; böylece reklam takibinden doğan gizlilik riskini kökünden ortadan kaldırıyoruz.
- **Çerez yok**: Çerez, tarayıcıda kalıcı olarak saklanan ve genellikle oturum durumunu korumak ya da siteler arası takip için kullanılan küçük bir veri parçasıdır. Çeviri hizmetimiz çerezlere dayanmaz; çünkü giriş yok, profil yok, reklam yok taahhütleri onları gereksiz kılıyor.
- **Altyazılar saklanmaz**: Altyazılarınız sunucularımızdan geçer ve yukarı akıştaki hizmet sağlayıcılara iletilir. **Veritabanımıza asla yazılmazlar**; işlendikten sonra size geri gönderilirler. Bugün kaç çevirinin tamamlandığını biliriz, ne çevrildiğini bilmeyiz.
- **Altyazı geçmişi sizin elinizde**: Çeviri geçmişiniz yalnızca tarayıcınızın yerel depolamasında (IndexedDB ve localStorage ile) tutulur; buluta ya da sunucularımıza senkronize edilmez. Bu kayıtları istediğiniz zaman silebilirsiniz.

**Yukarıdaki taahhütler doğrultusunda sunucularımızdan yalnızca gerekli en az bilgi geçer:**

- **Çevirdiğiniz altyazılar**: Saklamayız. Sunucu bunları yukarı akıştaki hizmet sağlayıcılara iletir ve işlem bitince size geri gönderir.
- **Kötüye kullanım önleme tanımlayıcısı**: Yalnızca sistem olağandışı bir etkinlik algıladığında, hizmetin kullanılabilir kalmasına yardımcı olmak için veritabanına yazılır (aşağıya bakın).

### 2. Hizmeti kullanılabilir tutan otomatik koruma

Normal kullanım sırasında veritabanımız ziyaretinizle, IP adresinizle ya da sizi tanımlayabilecek herhangi bir bilgiyle ilgili kayıt tutmaz.

Yalnızca kötüye kullanım önleme sistemi olağandışı bir etkinlik algıladığında sunucu, bu şüpheli trafikle ilişkili bir **kötüye kullanım önleme tanımlayıcısını** veritabanına kaydeder. Bu tanımlayıcı, son olağandışı etkinlikten itibaren en fazla 40 gün saklanır ve gerekli hız sınırlamasını uygulamak ya da trafiği otomatik engellemek için kullanılır. Saklanan veriyi en aza indirmek için tanımlayıcı, IP adresinden ve bir dizeden türetilir; veritabanı IP adreslerini düz metin olarak saklamaz. Veritabanı sızsa bile bu tanımlayıcıdan IP adresinizi geri çıkarmak çok zordur. Tanımlayıcı asla yayımlanmaz ve yukarıdaki süre dolduğunda otomatik olarak silinir.

Kısacası koruma sistemi ziyaretinizi olağandışı olarak işaretlemediği sürece erişim kaydınız veritabanımızda tutulmaz.

### 3. Teknik günlükler

Çeviri hizmeti bir Cloudflare Worker üzerinde çalışır. Günlük politikası şöyledir:

- **Çeviri hizmeti**: Varsayılan olarak istekleri ayrıntılı kaydetmez. Yalnızca sistem hatalarını incelerken ya da başka yolla önlenemeyen kötü niyetli kötüye kullanımla başa çıkarken geçici gözlem günlükleri açarız. Bu süre boyunca günlükler IP adresi ve tarayıcı bilgisi gibi teknik üstveriler içerebilir. Yalnızca yetkili bakım ekibi erişebilir, dışarıya açıklanmaz ve sorun çözülür çözülmez kapatılır.
- **Çeviri günlüğü**: Altyazı çevirisi sırasında oluşan günlükler yalnızca tarayıcınızda saklanır, yalnızca siz görebilirsiniz ve geçici olarak tutulur. Bir çeviri hatasını incelememiz gerekirse ilgili günlüğü paylaşmanızı isteyebiliriz. Altyazınızdan metin içerebileceği için varsayılan olarak erişimimiz yoktur. Yalnızca çeviri sorununuzu çözmenize yardım ederken talep edebiliriz ve paylaşıp paylaşmamak tamamen size kalmıştır.

## Üçüncü Taraflar Verilerinizi Nasıl İşler

Bu araç aşağıdaki platformlarda çalışır veya aşağıdaki üçüncü taraf hizmetleri kullanır; her birinin kendi günlükleri ve politikaları vardır. Bu platformlar ve hizmetler dünya genelinde faaliyet gösterdiğinden veriler Amerika Birleşik Devletleri'ne, Birleşik Krallık'a, Avrupa Birliği'ne ve diğer bölgelere aktarılabilir.

### 1. Altyapı platformları

- **GitHub**: web sayfasını barındırır ve kodu dağıtır. [Gizlilik politikası](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)
- **Cloudflare**: çeviri aktarıcısını çalıştırır; kötüye kullanım algılama ve hız sınırlama, aracın bazı bölümleri için CDN hizmeti, bazı statik kaynakların barındırılması, durum bilgisi ve insan doğrulaması sağlar; ayrıca yalnızca olağandışı erişimlerin kötüye kullanım önleme tanımlayıcılarını veritabanında tutar. Bu tanımlayıcılar başka hiçbir platformla paylaşılmaz. [Gizlilik politikası](https://www.cloudflare.com/privacypolicy/)
- **Turso**: yalnızca çeviri sayısını ve her hata türünün sayısını saklar; kişisel bilgi içermez.

### 2. Çeviri hizmeti sağlayıcıları

Aktarıcı mimarisi kullanıyoruz: altyazı içeriğiniz hizmet sağlayıcılara iletilmeden önce tarayıcınızda ve sunucularımızda işlenir. Sağlayıcılar istekleri sunucularımızdan alır, IP adresinizi görmez. Çevrilecek metni, terim sözlüğünüzü, bağlam notlarını ve diğer ilgili bilgileri aşağıdaki sağlayıcılara ileteceğiz. Hizmetin kullanılabilir kalmasına yardımcı olmak için tarayıcı türünüzü (User-Agent) de iletebiliriz.

- **Desteklenen hizmetler ve gizlilik politikaları**: [Google](https://policies.google.com/privacy), [DeepL](https://www.deepl.com/tr/privacy), [Microsoft](https://www.microsoft.com/en-us/privacy/privacystatement).
- **Önemli risk bildirimi**: Altyazı içeriği bir sağlayıcıya teslim edildiğinde nasıl işleneceği o sağlayıcının politikasına bağlıdır. Bazı sağlayıcılar gönderilen verileri kendi modellerini iyileştirmek veya eğitmek için kullanabilir. **Lütfen hassas kişisel bilgiler, ticari sırlar ya da son derece özel materyaller içeren altyazı içeriklerini göndermeyin**; çünkü gönderildikten sonra bu veriler bizim denetimimizin dışında kalır.

### 3. Gömülü tartışma forumu

Araç içindeki tartışma forumu için [giscus](https://giscus.app/) kullanıyoruz. giscus sitesine göre kullanıcıları izlemeyen, reklam göstermeyen, ücretsiz ve veritabanı gerektirmeyen açık kaynaklı bir projedir. Tartışma içeriği GitHub Discussions'ta saklanır ve GitHub'ın gizlilik politikasına tabidir. giscus.app sitesi Vercel üzerinde barındırıldığından, tartışma forumunu kullandığınızda Vercel de ilgili üçüncü taraf sağlayıcılardan biri olabilir. [Vercel Gizlilik Politikası](https://vercel.com/legal/privacy-policy)'na bakın.

### 4. Tarayıcıda çalışan yerel modeller

Çeviri kalitesini artırmaya yardımcı olmak için doğrudan tarayıcınızda çalışan bazı açık kaynaklı modeller kullanıyoruz. Model işleme tarayıcıda gerçekleşir ve herhangi bir sunucuya veri göndermez. Hizmet kalitesini ve kararlılığını korumak, test edilmiş ve uyumlu sürümlerin her zaman hazır olmasını sağlamak ve üçüncü taraflarca izlenme riskini azaltmak için modelleri Cloudflare üzerinde çalışan kendi statik kaynak sunucumuzda barındırıyoruz.

Statik kaynak sunucumuz kullanılamazsa tarayıcınız modelleri indirmek ya da güncellemek için doğrudan yukarı akıştaki sağlayıcılara bağlanabilir. Şu anda bunlar [Hugging Face](https://huggingface.co/privacy) ve GitHub'dır. Ayrıntılar için her birinin gizlilik politikasına bakın.

## Haklarınız ve Mevzuata Uyum

- **Erişim ve silme hakkı**: Kullanıcı hesabı oluşturmadığımız için kişisel profil yoktur. Ziyaretinizin yanlışlıkla olağandışı olarak işaretlendiğine ve bir "kötüye kullanım önleme tanımlayıcısı" oluşturulduğuna inanıyorsanız IP adresinizi aşağıdaki iletişim kanalları üzerinden bize iletebilirsiniz; hemen sileriz.
- **Yerel veri kontrolü**: Yerel olarak saklanan çeviri kayıtlarını istediğiniz zaman tarayıcı ayarlarından ya da araç içindeki geçmiş sayfasından silebilirsiniz.
- **Reşit olmayanların korunması**: Bu hizmet 13 yaşın altındaki çocuklara ya da geçerli yerel yasaların öngördüğü daha yüksek yaşa yönelik değildir. Bir ebeveyn ya da vasi çocuğun kişisel bilgi gönderdiğini fark ederse lütfen aşağıdaki kanallardan hemen bizimle iletişime geçsin.
- **İzleme sinyalleri hakkında**: Tüm kullanıcılara her zaman en yüksek gizlilik standardını uyguladığımız için "İzleme" (DNT) ve Global Privacy Control (GPC) sinyalleri hizmetin çalışma biçimini değiştirmez; çünkü zaten sizi izlemiyoruz.

## Şeffaflık

Güven, yalnızca söz verilerek değil, doğrulanarak kurulmalıdır. Şeffaflık taahhüdümüz gereği bu aracın [kaynak kodu](https://github.com/MontageSubs/subtitle-translator) tamamen açıktır ve doğrudan GitHub Actions ile dağıtılır. Gizlilik tasarımımızı doğrulamak ve taahhütlerimizin gerçek olduğunu teyit etmek için kodu okuyabilirsiniz.

## İletişim

- **Sorun bildirimi**: Nasıl ve nereden bildireceğinizi [Geri Bildirim ve Öneriler](../feedback/tr.md) sayfasında bulabilirsiniz.
- **Gizlilik iletişimi**: Genel sorular için bir GitHub issue açın; IP adresiniz gibi hassas bilgileri ilgilendiren konularda lütfen [Topluluğa Katılın](../community/tr.md) sayfasındaki sohbet gruplarından birinde bakım ekibinden birine özel mesaj gönderin. Bunu yaparak, bilgilerin talebinizi işlemek için (örneğin ilgili tanımlayıcıyı silmek için) kullanılmasını kabul etmiş olursunuz.


**Neden herkese açık bir e-posta adresi yok?**  
Gönüllülerce sürdürülen küçük bir açık kaynak projesi olarak topluluk platformlarında doğrudan iletişimi tercih ediyoruz. Bu, istenmeyen postayı önler ve konuların doğru katkıcıya ulaşmasına yardımcı olur. İleride kurumsal bir e-posta adresi oluşturursak bu bölüm güncellenecek.

---

**Yürürlük tarihi:** 20 Kasım 2026

**Sürüm geçmişi:** [Değişiklik geçmişini görüntüle](https://github.com/MontageSubs/subtitle-translator/commits/main/docs/privacy/tr.md)

**Hukuken bağlayıcı sürüm:** Bu politikanın İngilizce ve Çince sürümleri bağlayıcı metinlerdir. Diğer dillerdeki çeviriler yalnızca bilgi amaçlıdır.
