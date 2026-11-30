# ¿No puedes conectar con el servicio? Puede que sea tu filtro DNS

El backend del Traductor de subtítulos Montage se ejecuta en Cloudflare Workers. Usamos el dominio gratuito de segundo nivel `sub.qzz.io` como punto de entrada al servicio, y unas reglas de cortafuegos sobre ese dominio lo protegen de los abusos. Elegimos un dominio gratuito porque queremos mantener los costes lo más bajos posible, para que este proyecto sin ánimo de lucro pueda seguir funcionando el mayor tiempo posible.

Algunos filtros DNS, como las listas a las que se suscriben AdGuard o Pi-hole, por ejemplo «HaGeZi's Badware Hoster Blocklist», tratan `qzz.io` como un dominio de riesgo. Es comprensible: cualquiera puede registrar allí un subdominio, y algunas personas pueden alojar contenido dañino en el suyo. Nosotros no alojamos nada de eso, y nuestro código fuente está abierto para que cualquiera lo compruebe.

## Si te han enviado aquí

Lo más probable es que te hayan enviado a esta página porque tu DNS está bloqueando `sub.qzz.io`, el dominio con el que te damos servicio. Si puedes, añade `sub.qzz.io` a tu lista de permitidos. No hace falta desbloquear todo `qzz.io`: no usamos subdominios de nadie más, y no podemos responder de lo que otros alojen allí.

## Si no usas un filtro DNS

Puede que tu proveedor de red u otra parte de tu conexión lo esté bloqueando. [Únete a la comunidad](../community/es.md) y cuéntanos lo que ves. Los miembros de la comunidad te ayudarán encantados a averiguar qué ocurre, y tus informes también nos ayudan a saber hasta qué punto está extendido el problema.

Sentimos las molestias y te agradecemos tu paciencia.
