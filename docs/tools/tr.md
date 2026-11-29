# Araçlar

Yaptığımız araçların çoğu kendi altyazı işimizden doğdu. Bir adım can sıktığında onu kolaylaştırmanın yolunu ararız. Bazen ortaya küçük bir betik çıkar, bazen de işe yarar bir araca dönüşür.

Montage Altyazı Çevirici de böyle başladı: ekip altyazıları hâlâ elle çevirirken ön çeviri hazırlamak için kullandığımız birkaç Python betiği. Zamanla başkalarının da kullanabileceği bir şeye dönüştü. Aşağıdaki araçları da aynı nedenle paylaşıyoruz: işinizi azıcık bile hafifletiyorlarsa değerlerini bulmuş olurlar.

---

## Kısaca

| Araç | Ne yapar | Bağlantı |
| :--- | :--- | :--- |
| **SVG'den ASS'ye Dönüştürücü** | SVG grafiklerini ASS çizim komutlarına çevirir | [Aracı aç](https://subs.js.org/svg-to-ass/) |
| **ASS'den SVG'ye Dönüştürücü** | ASS çizim komutlarını düzenlenebilir SVG'ye geri çevirir | [Aracı aç](https://subs.js.org/ass-to-svg/) |
| **ASS Yazı Tipi Alt Kümeleme ve Gömme** | Yazı tiplerini gömer, altyazı dosyasını küçültür | [Aracı aç](https://subs.js.org/ass-subset/) |

## Araçlara Yakından Bakış

### SVG'den ASS Çizim Komutlarına Dönüştürücü

ASS çizim komutları altyazının içinde grafik oluşturmanızı sağlar, ancak onlarla çalışmak hiç keyifli değildir. Illustrator ya da Inkscape'ten bir tasarımı ASS dosyasına taşımayı deneyen herkes bunu yaşamıştır: SVG ile ASS şekilleri tamamen farklı biçimde tarif eder.

Bu araç SVG grafiklerini ASS çizim komutlarına dönüştürür; böylece alıştığınız vektör düzenleyicide çizip tasarımı doğrudan altyazıya aktarabilirsiniz. Her şey tarayıcınızda çalışır, dosyalarınız cihazınızdan çıkmaz.

**Katkıda bulunanlar:** NickCollect, Meow P

**Bağlantılar:** [Çevrimiçi araç](https://subs.js.org/svg-to-ass/) · [Kaynak kodu](https://github.com/MontageSubs/svg-to-ass)

### ASS Çizim Komutlarından SVG'ye Dönüştürücü

Bazen eski bir tipografi çalışmasını yeniden açmanız ya da mevcut bir altyazının derinlerindeki bir grafiği hızlıca düzeltmeniz gerekir. Baştan çizmek yerine bu aracı kullanıp ASS çizim komutlarını düzenlenebilir SVG'ye geri çevirebilirsiniz.

Sonucu sevdiğiniz vektör düzenleyicide açın ve kaldığınız yerden devam edin. Dönüştürme tamamen tarayıcıda gerçekleşir, hiçbir şey yüklenmez.

**Katkıda bulunanlar:** NickCollect

**Bağlantılar:** [Çevrimiçi araç](https://subs.js.org/ass-to-svg/) · [Kaynak kodu](https://github.com/MontageSubs/ass-to-svg)

### ASS için Yazı Tipi Alt Kümeleme ve Gömme Aracı

Yazı tipleri bir fansub'ın karakterinde büyük rol oynar. Ama izleyicinin cihazında aynı yazı tipi olmayabilir ve yazı tipi eksikse emekle hazırlanmış tipografi bozulabilir. ASS yazı tipi gömmeyi destekler, ama yazı tipi dosyasının tamamını gömmek altyazıyı gereksiz yere şişirir.

Bu araçla yazı tiplerini altyazıya gömebilir ve yalnızca gerçekten kullanılan karakterleri tutabilirsiniz. ASS çizim komutlarını yazı tipine de çevirebilir; böylece görünüm değişmeden dosya hafifler. Tüm işlemler tarayıcıda yapılır, altyazı ve yazı tipi dosyalarınız sunucuya hiç yüklenmez.

**Katkıda bulunanlar:** Meow P, NickCollect, JULIANLEEEEE

**Bağlantılar:** [Çevrimiçi araç](https://subs.js.org/ass-subset/) · [Kaynak kodu](https://github.com/MontageSubs/ass-subset/)

---

## MontageSubs'tan Daha Fazlası

Diğer çalışmalarımıza, üzerinde çalıştığımız başka araç ve projelerle birlikte [GitHub](https://github.com/orgs/MontageSubs/repositories) ve [resmî sitemiz](https://subs.js.org/) üzerinden ulaşabilirsiniz.

Bir fikriniz varsa, bir hata yakaladıysanız ya da elinizi taşın altına koymak istiyorsanız duymaktan memnun oluruz. Öğrendiklerimizi paylaşmayı ve altyazı işini herkes için biraz daha kolaylaştıran şeyler yapmayı hep seviyoruz.

**İyi altyazılar! ❤️**
