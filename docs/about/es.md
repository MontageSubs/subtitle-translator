# Acerca del Traductor de subtítulos Montage

El Traductor de subtítulos Montage es un traductor de subtítulos gratuito y de código abierto, desarrollado y mantenido por la comunidad MontageSubs. Traduce archivos SRT, VTT y ASS entre más de 200 idiomas y puede leer los subtítulos directamente de vídeos MKV. No pide registro, no muestra anuncios y no rastrea a nadie.

## Quiénes somos

MontageSubs es una comunidad sin ánimo de lucro de aficionados al cine y las series, subtituladores y desarrolladores. Nos importan los detalles del subtitulado: la calidad de la traducción, la sincronización exacta y una maquetación profesional.

Nuestra comunidad cuenta además con su propio grupo de fansub, MontageSubs, que subtitula completamente a mano. Es un trabajo minucioso y lento: un solo título puede llevar semanas. Por eso, muchas películas y series se quedan sin subtítulos de fans, y quien quiere verlas tiene que esperar o conformarse con una traducción automática de baja calidad.

## Por qué creamos un traductor de subtítulos

Queríamos ofrecer algo a medio camino entre una cosa y la otra: una herramienta rápida y sencilla con la que cualquiera pueda obtener una traducción legible y bien estructurada, sin configuraciones complicadas y sin pasar por caja.

La herramienta empezó como un puñado de scripts internos con los que preparábamos borradores para nuestros propios subtituladores. Como nació del trabajo real de subtitular, incluye funciones que quien hace subtítulos necesita de verdad, como leer los subtítulos de un archivo de vídeo, tratar los subtítulos para personas sordas o con discapacidad auditiva o comprobar la velocidad de lectura. Más tarde la pulimos y la abrimos al público.

## Cómo funciona nuestra traducción de subtítulos

La mayoría de las herramientas de traducción envían los subtítulos al motor línea por línea. Así se pierde el contexto, y las frases que se reparten entre varios subtítulos se traducen en trozos, lo que suele dar diálogos poco naturales, terminología incoherente y expresiones incorrectas.

Nuestro sistema empieza por unir los subtítulos relacionados en frases completas y agruparlos por escenas. Después envía cada escena al motor de traducción como un texto continuo, sin marcas de tiempo ni formato, para que el motor pueda tener en cuenta toda la conversación.

Lo difícil viene después: devolver la traducción a su línea de tiempo original, es decir, volver a repartir las frases traducidas entre los subtítulos de origen y sus marcas de tiempo. Es especialmente complicado con idiomas sin límites claros entre palabras, como el chino y el japonés, y le hemos dedicado buena parte del desarrollo para que la sincronización y la estructura se mantengan intactas en cualquier combinación de idiomas.

## Funciones pensadas para subtitular

- **Traducción por escenas.** El motor recibe escenas completas en lugar de líneas sueltas. Un control deslizante ajusta lo finamente que se dividen las escenas, para que puedas adaptarlo al tipo de contenido que traduces.
- **Glosario forzado.** Los nombres y términos que definas se aplican de forma coherente en toda la traducción, incluso con motores que no admiten glosarios.
- **Detección de nombres en tu dispositivo.** En combinaciones de idiomas en las que los nombres se escriben de forma distinta, como del inglés al japonés, un modelo pequeño que se ejecuta en tu navegador identifica los nombres y prepara un glosario para que lo revises.
- **Restauración de tiempos y reparación automática.** Las frases traducidas se realinean con los subtítulos originales, y los errores que introduce el motor, como segmentos que faltan o están dañados, se detectan y se corrigen automáticamente.
- **Herramientas específicas para subtítulos.** Lee los subtítulos directamente de vídeos MKV, elimina las anotaciones SDH, conserva en el idioma original las letras de las canciones y exporta subtítulos bilingües o archivos ASS con estilos.
- **Revisión integrada.** Un editor de subtítulos sin conexión, con vista comparativa en paralelo, señala las traducciones que faltan, el texto original que ha quedado sin traducir, las líneas demasiado largas y la velocidad de lectura excesiva. Consulta la [Guía del editor de subtítulos](../subtitle-editor/es.md).
- **Datos locales.** El historial de traducciones y los modelos descargados se guardan en tu navegador, y la interfaz está disponible en muchos idiomas.

Para saber más sobre la tecnología que hay detrás de estas funciones, consulta [Motores de traducción y compatibilidad de modelos](../model-access/es.md).

## Compatibilidad de idiomas y por qué usamos NMT

La herramienta admite más de 200 idiomas. Que la cobertura sea amplia no significa que la calidad sea la misma en todas las combinaciones de idiomas, y aún hay casos que mejorar. Seguimos perfeccionando los resultados con los comentarios de la comunidad.

Nos preguntan a menudo por qué no usamos una IA basada en un modelo de lenguaje grande (LLM). En general, los LLM traducen mejor, pero un archivo de subtítulos típico tiene unas 1500 líneas, y procesar ese volumen para cada persona saldría demasiado caro para un servicio comunitario gratuito, a cambio de una mejora de calidad que no justifica el gasto.

Por eso elegimos la traducción automática neuronal (NMT) y pusimos todo el empeño en el procesamiento que la rodea. Los motores NMT actuales han incorporado muchas de las virtudes de los LLM (IA), con respuestas rápidas y un coste bajo, y han reducido mucho la rigidez de la traducción automática tradicional. El punto débil está en cómo se suelen tratar los subtítulos: los servicios tradicionales de subtítulos con traducción automática trabajan sin contexto, a menudo línea por línea, y las frases con frecuencia no dicen lo que quería decir el original. Lo resolvemos con la traducción por escenas, apoyada en el glosario forzado, la detección de nombres, la restauración de tiempos y la reparación automática. Ese trabajo es la mayor parte del código de este proyecto y nos permite llevar la calidad de la NMT tan lejos como pueda llegar. Si el coste de los LLM baja lo suficiente, nos encantará admitirlos, y se agradecen las ofertas de créditos de API u otros recursos. Los detalles están en [Cómo contribuir](../contribute/es.md).

## Privacidad y transparencia

La herramienta no requiere cuenta, no muestra anuncios y no elabora perfiles ni rastrea a quienes la usan. No usamos cookies. Los subtítulos pasan por nuestro servidor solo para llegar al motor de traducción y nunca se almacenan.

El código fuente es totalmente abierto y el sitio se despliega directamente con GitHub Actions, así que cualquiera puede comprobar cómo funciona. Para más detalles, consulta la [Política de privacidad](../privacy/es.md).

## Limitaciones y disponibilidad del servicio

Este proyecto lo mantienen voluntarios en su tiempo libre. Trabajamos para que el servicio sea estable, pero, como esfuerzo sin ánimo de lucro, no podemos garantizar que esté siempre disponible. El mantenimiento, los cambios en los proveedores de origen o la disponibilidad limitada de los mantenedores pueden causar interrupciones temporales, y te agradecemos tu comprensión. Las [Condiciones del servicio](../terms/es.md) recogen los detalles.

También queremos ser claros en que la herramienta no puede sustituir el oficio de un traductor profesional. Su propósito es que la buena traducción de subtítulos llegue a la mayor cantidad de gente posible, con un archivo de subtítulos completo, bien estructurado y razonablemente fiel en cuestión de segundos. La traducción automática puede seguir cometiendo errores, y el maquetado ASS complejo puede necesitar ajustes manuales, así que revisa siempre el resultado antes de publicarlo.

## Participa

El Traductor de subtítulos Montage es un proyecto comunitario y toda forma de ayuda es bienvenida: código, informes de errores, ideas, traducciones de la interfaz, tareas de la comunidad, créditos de API o simplemente hablar de la herramienta a otras personas.

- **Código fuente:** [repositorio de GitHub](https://github.com/MontageSubs/subtitle-translator)
- **Comunidad:** [Únete a la comunidad](../community/es.md)
- **Formas de ayudar:** [Cómo contribuir](../contribute/es.md)
- **Normas de la comunidad:** [Código de Conducta](../code-of-conduct/es.md)
- **Accesibilidad:** [Declaración de accesibilidad](../accessibility/es.md)
- **Seguridad:** [Guía de divulgación de seguridad](../security/es.md)

---

<div align="center">

Impulsado por el amor ❤️ Comunidad MontageSubs

</div>
