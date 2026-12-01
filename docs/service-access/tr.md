# Hizmete Ulaşamıyor musunuz? Sebebi DNS Filtreniz Olabilir

Montage Altyazı Çevirici'nin arka ucu Cloudflare Workers üzerinde çalışır. Hizmetin giriş noktası olarak ücretsiz ikinci düzey alan adı `sub.qzz.io`'yu kullanıyoruz ve bu alan adındaki güvenlik duvarı kuralları onu kötüye kullanımdan korur. Ücretsiz bir alan adı seçtik; çünkü maliyeti olabildiğince düşük tutarak bu kâr amacı gütmeyen projenin mümkün olduğunca uzun süre ayakta kalmasını istiyoruz.

AdGuard ya da Pi-hole'un abone olduğu listeler gibi bazı DNS filtreleri, örneğin "HaGeZi's Badware Hoster Blocklist", `qzz.io`'yu riskli bir alan adı sayar. Bu anlaşılabilir: orada herkes alt alan adı kaydedebilir ve bazıları kendi alt alan adlarında zararlı içerik barındırabilir. Biz böyle bir şey barındırmıyoruz ve kaynak kodumuz herkesin incelemesine açık.

## Buraya yönlendirildiyseniz

Büyük olasılıkla bu sayfaya, DNS'iniz size hizmet vermek için kullandığımız `sub.qzz.io` alan adını engellediği için yönlendirildiniz. Mümkünse lütfen `sub.qzz.io`'yu izin listenize ekleyin. `qzz.io`'nun tamamının engelini kaldırmanız gerekmiyor: başkalarının alt alan adlarını kullanmıyoruz ve orada başkalarının neler barındırdığı konusunda söz söyleyemeyiz.

## DNS filtresi kullanmıyorsanız

Ağ sağlayıcınız ya da bağlantınızın başka bir bölümü onu engelliyor olabilir. Lütfen [topluluğa katılın](../community/tr.md) ve neyle karşılaştığınızı bize anlatın. Topluluk üyeleri neler olup bittiğini bulmanıza memnuniyetle yardım eder; bildirimleriniz de sorunun ne kadar yaygın olduğunu anlamamıza yardımcı olur.

Verdiğimiz rahatsızlıktan dolayı özür dileriz ve sabrınız için teşekkür ederiz.
