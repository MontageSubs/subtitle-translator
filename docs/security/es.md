# Guía de divulgación de seguridad

El Traductor de subtítulos Montage es un servicio público pensado para usarse sin registro ni inicio de sesión, con la privacidad en su núcleo. Como cualquiera puede usarlo, hay que proteger los recursos de los que depende para que sigan estando disponibles de forma justa para todos. Lo hacemos con nuestra propia protección contra abusos, que aplica comprobaciones por niveles, y nos tomamos muy en serio su seguridad.

Agradecemos a todas las personas que dedican su tiempo a identificar posibles vulnerabilidades y a comunicarlas de forma responsable. Vuestro esfuerzo nos ayuda a mantener el servicio seguro y fiable para toda la comunidad.

Esta guía explica qué tipo de problemas conviene comunicar, cómo notificarlos de forma privada y qué puedes esperar una vez enviado tu informe.

## Qué se considera un problema de seguridad

Un problema de seguridad es una vulnerabilidad que podría poner en riesgo a los usuarios o al servicio. Las debilidades de la protección contra abusos nos interesan especialmente, porque protege los recursos que compartimos todos. Algunos ejemplos:

- Obtener acceso no autorizado a sistemas internos.
- Eludir o debilitar los límites de uso o la protección contra abusos, por ejemplo para usar más de la parte justa del servicio.
- Hacer que usuarios legítimos queden restringidos por error.
- Usar solicitudes pequeñas para consumir una cantidad desproporcionada de recursos compartidos.
- Inyectar scripts u otro contenido malicioso en una página, una vista previa de subtítulos o un resultado de traducción (por ejemplo, mediante cross-site scripting).
- Exponer información sensible, como claves de API o tokens de acceso.
- Explotar un fallo lógico que pudiera tener graves consecuencias para la seguridad.

¿No estás seguro de si algo cuenta? Preferimos que nos lo cuentes. Usa el canal de comunicación privado que se describe a continuación.

## Cómo comunicar una vulnerabilidad de forma privada

No divulgues problemas de seguridad a través de GitHub Issues, GitHub Discussions ni canales de chat públicos. Los informes públicos pueden exponer a los usuarios y al servicio a riesgos antes de que haya una corrección.

En su lugar, [únete a nuestra comunidad](../community/es.md) y contacta con un mantenedor principal o un administrador de la comunidad mediante un mensaje privado. Es la forma más rápida de localizarnos. No hace falta que compartas todos los detalles de inmediato. Basta un mensaje breve para avisar de que tienes una preocupación de seguridad y empezar la conversación. Cuando confirmen que pueden hablarlo en privado, puedes compartir el informe completo.

Si el chat no es una opción para ti, o prefieres GitHub, también puedes usar la [comunicación privada de vulnerabilidades](https://github.com/MontageSubs/subtitle-translator/security/advisories/new). Envía también un breve mensaje por el chat, para que lo veamos antes.

## Qué incluir en tu informe

Para ayudarnos a entender e investigar el problema, incluye todo lo que puedas de lo siguiente:

- **Una descripción del problema:** ¿qué has encontrado y por qué crees que supone un riesgo de seguridad?
- **Pasos para reproducirlo:** incluye pasos claros y los ejemplos que correspondan. Si hace falta un archivo de subtítulos o una solicitud, usa contenido creado por ti en lugar del de otra persona.
- **Versión y entorno afectados:** puedes ver la versión actual haciendo clic en el número de versión que hay al final de la aplicación. Si puedes, indica también tu navegador y su versión.
- **Impacto potencial:** ¿qué podría hacer un atacante si aprovechara el problema?
- **Preferencia de reconocimiento:** dinos cómo te gustaría que te reconociéramos, o si prefieres permanecer en el anonimato.

No te preocupes si no puedes aportar todos los detalles. Todo lo que puedas compartir nos ayudará a investigar.

## Qué ocurre después de tu informe

Al ser un proyecto mantenido por la comunidad, no podemos garantizar un plazo de respuesta fijo. Haremos todo lo posible por acusar recibo de tu informe, investigar el problema y trabajar en una corrección cuanto antes.

Cuando la corrección esté lista, la publicaremos y te lo comunicaremos. También podemos ponernos en contacto contigo si necesitamos más información o alguna aclaración por el camino.

Mientras tanto, mantén en privado la vulnerabilidad y cualquier detalle que permita identificarla o reproducirla hasta que se haya publicado la corrección.

## Divulgación y reconocimiento

Cuando haya una corrección disponible, es posible que publiquemos una breve descripción de la vulnerabilidad y de cómo se resolvió.

Si quieres que se te reconozca, reconoceremos tu aportación con gusto en la divulgación. Solo lo haremos con tu permiso, y nunca publicaremos tus datos personales sin tu consentimiento. El reconocimiento también puede consistir en un lugar en nuestra página de [Agradecimientos](../acknowledgements/es.md), de nuevo solo si lo deseas.

## Pautas para las pruebas

Limita tus pruebas a lo necesario para verificar el problema. Te pedimos que evites cualquier acción que pueda afectar a otros usuarios o a la estabilidad del servicio.

En concreto, no hagas lo siguiente:

- Ejecutar análisis automatizados ni enviar grandes volúmenes de solicitudes al servicio, pues podrías agotar los recursos compartidos. Si probar la protección contra abusos parece requerir volumen, describe tu planteamiento y pregúntanos antes.
- Interrumpir el servicio ni interferir en la capacidad de otros usuarios de usarlo.
- Recurrir a la ingeniería social contra los mantenedores u otros miembros de la comunidad.

Si no estás seguro de si una prueba concreta es adecuada, pregúntanoslo en privado antes de continuar.

## Versiones compatibles

Las correcciones de seguridad se publican para la última versión de la aplicación web y del servicio. No mantenemos activamente las versiones anteriores, así que asegúrate de usar la última versión y de comprobar si el problema sigue existiendo antes de enviar un informe.

## Fuera del alcance

Los siguientes problemas quedan fuera del alcance de este proceso de divulgación:

- Vulnerabilidades en servicios de terceros de los que dependemos, incluidos los proveedores de alojamiento, los motores de traducción y las plataformas comunitarias. Comunica estos problemas directamente a los proveedores correspondientes.
- Hallazgos de herramientas automáticas que no demuestren un problema de seguridad reproducible ni un impacto significativo.
- Los ataques de denegación de servicio y otros ataques de gran volumen como tales. Una debilidad de nuestras protecciones que alguno de ellos ponga de manifiesto sigue estando dentro del alcance.
- La ingeniería social y los ataques físicos.

---

## Gracias

La seguridad es una responsabilidad compartida, y no podríamos hacerlo sin las personas a las que les importa lo bastante como para ayudar.

Ya hayas encontrado una vulnerabilidad, nos hayas ayudado a investigar un problema o simplemente te hayas tomado la molestia de comunicar algo que no te parecía normal, valoramos de verdad tu aportación.

Gracias por ayudar a que el Traductor de subtítulos Montage sea un lugar más seguro y mejor para todos.