# Política de privacidad

Esta política de privacidad se aplica al **Traductor de subtítulos Montage**. No es la política de privacidad general de la comunidad MontageSubs, pero compartimos sus mismos principios fundamentales: **privacidad desde el diseño, apertura y transparencia**.

## La filosofía de privacidad de esta herramienta

Somos una comunidad de subtítulos de código abierto que nace del cariño por este oficio. Esta herramienta la mantienen colaboradores que ponen de forma voluntaria su tiempo, sus conocimientos y sus recursos, y existe para servir a todas las personas a las que les apasionan los subtítulos.

Tomamos la «privacidad desde el diseño» como premisa principal de esta herramienta: **sin cuentas, sin perfiles de usuario y sin conservar el contenido de tus subtítulos**. Nuestro objetivo es proteger tu privacidad al máximo posible sin renunciar a una traducción de calidad.

## Cómo tratamos tus datos

### 1. Estado por defecto: solo tratamos lo que la traducción necesita

Nos comprometemos a ofrecer a todas las personas el nivel más alto de protección de la privacidad. **Salvo cuando los mecanismos automáticos de protección descritos más abajo detecten actividad anómala, no guardaremos en nuestra base de datos ningún registro asociado a ti.**

En la práctica, esto significa:

- **Sin registro ni inicio de sesión**: el servicio no exige crear una cuenta ni iniciar sesión. No recopilamos tu correo electrónico, tu nombre ni datos similares.
- **Sin perfiles de usuario**: somos una organización sin ánimo de lucro y no tenemos ningún interés en elaborar perfiles de usuario ni en analizar datos de comportamiento con fines lucrativos.
- **Sin publicidad comercial**: cualquier forma de publicidad comercial supone un riesgo para la privacidad. No integramos ninguna, de modo que eliminamos de raíz los riesgos que conlleva el rastreo publicitario.
- **Sin cookies**: una cookie es un pequeño dato persistente que se guarda en el navegador y que suele usarse para mantener sesiones iniciadas o para rastrear a las personas entre sitios web. Nuestro servicio de traducción no depende de cookies, porque nuestros compromisos de acceso sin cuenta, sin perfiles y sin publicidad ya las hacen innecesarias.
- **Los subtítulos no se conservan**: tus subtítulos pasan por nuestro servidor y se reenvían al proveedor de traducción. **Nunca se escriben en nuestra base de datos**; una vez procesados, se te devuelven. Solo sabemos cuántas traducciones se han completado hoy, no qué se ha traducido.
- **Tú controlas tu historial de subtítulos**: tu historial de traducciones se guarda exclusivamente en el almacenamiento local de tu navegador (mediante IndexedDB y localStorage) y no se sincroniza con la nube ni con nuestros servidores. Puedes borrarlo cuando quieras.

**Con estos compromisos, solo pasa por nuestro servidor la mínima información necesaria:**

- **Los subtítulos que traduces**: no los conservamos. Nuestro servidor los reenvía al proveedor de traducción y te los devuelve en cuanto termina el procesamiento.
- **Un identificador antiabuso**: solo se guarda en la base de datos cuando el sistema detecta actividad anómala, para ayudar a mantener el servicio disponible (más abajo lo explicamos).

### 2. Protección automática para que el servicio siga disponible

Durante un uso normal, nuestra base de datos no conserva registros asociados a tus visitas, a tu dirección IP ni a ningún otro dato que pueda identificarte.

Solo cuando nuestro sistema antiabuso detecta actividad anómala, el servidor guarda en la base de datos un **identificador antiabuso** asociado al tráfico sospechoso. Ese identificador se conserva como máximo 40 días desde la última actividad anómala y sirve para aplicar los límites de uso necesarios o para bloquear el tráfico de forma automática. Para reducir al mínimo los datos conservados, el identificador se genera a partir de la dirección IP y de una cadena adicional; la base de datos no guarda la dirección IP en texto claro. Incluso si la base de datos se viera comprometida, sería muy difícil recuperar tu dirección IP a partir del identificador. Este nunca se hace público y se elimina automáticamente al terminar ese plazo.

En resumen: mientras el sistema antiabuso no marque tu visita como anómala, tus registros de acceso no se almacenarán en nuestra base de datos.

### 3. Registros técnicos

El servicio de traducción funciona sobre un Cloudflare Worker. Su política de registros es la siguiente:

- **Servicio de traducción**: por defecto no guarda registros detallados de las solicitudes. Solo activamos temporalmente los registros de observabilidad cuando hay que diagnosticar un error del sistema o frenar un abuso malicioso que no se puede evitar de otra manera. En ese periodo, los registros pueden incluir metadatos técnicos como direcciones IP e información del navegador. Solo pueden consultarlos los mantenedores autorizados, no se divulgan y se desactivan en cuanto se resuelve el problema.
- **Registros de traducción**: los registros que se generan al traducir subtítulos se guardan únicamente en tu navegador, donde solo tú puedes verlos, y de forma temporal. Si hubiera que investigar un error de traducción, es posible que te pidamos que compartas el registro correspondiente. Como puede contener texto de tus subtítulos, no tenemos acceso a él por defecto. Solo podríamos pedírtelo para ayudarte a resolver un problema de traducción, y la decisión de compartirlo es tuya.

## Cómo tratan tus datos los terceros

Esta herramienta funciona sobre las siguientes plataformas o utiliza los siguientes servicios de terceros, cada uno con sus propios registros y políticas. Estas plataformas y servicios operan en todo el mundo, por lo que los datos pueden transferirse a Estados Unidos, al Reino Unido, a la Unión Europea y a otras regiones.

### 1. Plataformas de infraestructura

- **GitHub**: aloja la página web y despliega el código. [Política de privacidad](https://docs.github.com/es/site-policy/privacy-policies/github-general-privacy-statement)
- **Cloudflare**: ejecuta el relé de traducción; ofrece detección de abusos y limitación de uso, servicios de CDN para algunas partes de la herramienta, alojamiento de algunos recursos estáticos, información de estado y verificación humana; y guarda en una base de datos, únicamente, los identificadores antiabuso de accesos anómalos. Estos identificadores no se comparten con ninguna otra plataforma. [Política de privacidad](https://www.cloudflare.com/privacypolicy/)
- **Turso**: guarda únicamente el número de traducciones y los tipos de error, sin ningún dato personal.

### 2. Proveedores de traducción

Usamos una arquitectura de relé: el contenido de tus subtítulos se procesa en tu navegador y en nuestro servidor antes de reenviarse a los proveedores. Ellos reciben las solicitudes de nuestro servidor, no tu dirección IP. Reenviamos a los proveedores siguientes el texto que se va a traducir, tu glosario, las notas de contexto y otra información relacionada. También podemos reenviar el tipo de navegador (User-Agent) para ayudar a garantizar la disponibilidad del servicio.

- **Servicios compatibles y sus políticas de privacidad**: [Google](https://policies.google.com/privacy), [DeepL](https://www.deepl.com/privacy), [Microsoft](https://www.microsoft.com/es-es/privacy/privacystatement).
- **Aviso importante sobre riesgos**: una vez que el contenido de los subtítulos llega a un proveedor, su tratamiento se rige por la política de ese proveedor. Algunos pueden usar los datos enviados para mejorar o entrenar sus modelos. **Te pedimos que no envíes subtítulos que contengan datos personales sensibles, secretos comerciales o material muy privado**, porque, una vez enviados, esos datos quedan fuera de nuestro control.

### 3. Foro de debate integrado

Usamos [giscus](https://giscus.app/) para el foro de debate de la herramienta. Según su sitio web, giscus es un proyecto de código abierto que no rastrea a las personas usuarias ni muestra anuncios, es gratuito y no necesita base de datos. El contenido de los debates se almacena en GitHub Discussions y está sujeto a la política de privacidad de GitHub. El sitio giscus.app está alojado en Vercel, por lo que Vercel también puede intervenir como proveedor externo cuando usas el foro. Consulta la [política de privacidad de Vercel](https://vercel.com/legal/privacy-policy).

### 4. Modelos locales en el navegador

Para ayudar a mejorar la calidad de la traducción, usamos algunos modelos de código abierto que se ejecutan localmente en tu navegador. El procesamiento de los modelos ocurre en tu navegador y no envía datos a ningún servidor. Para mantener la calidad y la estabilidad del servicio, tener siempre disponibles versiones probadas y compatibles, y reducir el riesgo de rastreo por parte de terceros, alojamos los modelos en nuestro propio servidor de recursos estáticos, que funciona sobre Cloudflare.

Si nuestro servidor de recursos estáticos no estuviera disponible, tu navegador podría conectarse directamente a los proveedores de origen para descargar o actualizar modelos. Actualmente son [Hugging Face](https://huggingface.co/privacy) y GitHub. Consulta sus respectivas políticas de privacidad para más información.

## Tus derechos y el cumplimiento legal

- **Derecho de acceso y supresión**: como no creamos cuentas de usuario, no existe ningún perfil personal. Si crees que tu acceso se marcó por error como anómalo y se generó un «identificador antiabuso», puedes facilitarnos tu dirección IP por los canales de contacto indicados más abajo y lo eliminaremos de inmediato.
- **Control de los datos locales**: puedes borrar en cualquier momento los registros de traducción guardados en tu dispositivo, desde los ajustes del navegador o desde la página de historial de la herramienta.
- **Protección de menores**: este servicio no está dirigido a menores de 13 años, ni de la edad superior que exija la legislación local aplicable. Si un padre, una madre o un tutor legal descubre que un menor ha enviado datos personales, que nos contacte cuanto antes por los canales indicados más abajo.
- **Sobre las señales de rastreo**: como aplicamos el máximo nivel de privacidad a todas las personas en todo momento, las señales «No rastrear» (DNT) y Control Global de Privacidad (GPC) no cambian el comportamiento del servicio: de entrada, no te rastreamos.

## Transparencia

La confianza debe poder comprobarse, no solo prometerse. Fieles a nuestro compromiso de transparencia, el [código fuente](https://github.com/MontageSubs/subtitle-translator) de esta herramienta es totalmente abierto y se despliega directamente mediante GitHub Actions. Puedes revisar el código para verificar cómo está diseñada la privacidad y comprobar que nuestros compromisos son reales.

## Contacto

- **Informar de problemas**: abre una [incidencia en GitHub](https://github.com/MontageSubs/subtitle-translator/issues).
- **Contacto de privacidad**: para dudas generales, abre una incidencia en GitHub; para asuntos que impliquen información sensible, como tu dirección IP, envía un mensaje privado a un mantenedor desde los chats de la página [Únete a la comunidad](../community/es.md). Al hacerlo, consientes que usemos esa información para atender tu solicitud, por ejemplo para eliminar el identificador correspondiente.


**¿Por qué no hay un correo electrónico público?**  
Como somos un proyecto de código abierto pequeño y mantenido por personas voluntarias, preferimos comunicarnos directamente dentro de nuestras plataformas de comunidad. Así evitamos el spam y, además, podemos derivar cada asunto a la persona adecuada. Si en el futuro creamos una dirección de correo de la organización, actualizaremos esta sección.

---

**Fecha de entrada en vigor:** 20 de noviembre de 2026

**Historial de versiones:** [Ver el historial de revisiones](https://github.com/MontageSubs/subtitle-translator/commits/main/docs/privacy/es.md)

**Versión de referencia:** las versiones que prevalecen de esta política son los textos en inglés y en chino. Las traducciones a cualquier otro idioma se ofrecen solo con fines informativos.
