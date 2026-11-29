# Comentarios y sugerencias

¿Has encontrado un error o tienes una idea para mejorar algo? Cuéntanoslo.

<div align="center">

| [Informar de un error](https://github.com/MontageSubs/subtitle-translator/issues/) | [Unirse al debate](https://github.com/MontageSubs/subtitle-translator/discussions/) |
| :---: | :---: |

</div>

En las secciones siguientes repasamos los problemas más habituales y qué conviene incluir al informar de ellos.

---

## Problemas con la traducción

Los problemas de traducción suelen encajar en dos categorías.

**1. La traducción no suena bien**

Las frases forzadas, las palabras poco acertadas y los errores gramaticales dependen muchas veces del motor de traducción y del contexto que recibe. Esto es lo que puedes probar:

- **Glosario**: indica cómo se deben traducir ciertos nombres y términos para que se mantengan coherentes en todo el archivo. Hemos adaptado la función para que funcione con distintos motores de traducción.
- **Detectar términos**: usa el modelo integrado para extraer nombres automáticamente y crear un glosario en los idiomas compatibles. Así los nombres de los personajes se mantienen coherentes en todo el archivo. (Nota: los nombres no suelen cambiar al traducir entre idiomas que usan el alfabeto latino, por lo que esta función no está disponible para esas combinaciones.)
- **Contexto**: describe la escena o el tema del diálogo para dar al motor de traducción algo de trasfondo (por ejemplo: «Es una historia sobre el amor de una madre y un rescate. Rachel hace todo lo posible por salvar a su hijo»). Este campo es para información de contexto, no para dar instrucciones a la IA. Evita peticiones como «haz que la traducción suene más natural».
- **Separación entre escenas (traducción por escenas)**: los motores de traducción pueden perder el hilo de los detalles anteriores cuando procesan textos largos. Para evitarlo, usamos la traducción por escenas, que divide los subtítulos en secciones según el ajuste de Separación entre escenas (30 segundos por defecto). En episodios con menos de 500 líneas de diálogo, reducir la separación a 15 segundos suele funcionar mejor. Puedes fijarla entre 0 y 99 999 segundos. Con 0, cada línea de subtítulo se traduce por separado, y la traducción puede perder coherencia. Si la separación es demasiado grande, el motor puede perder el foco, y eso también puede afectar a la calidad de la traducción.
- **Cambia de motor** para ver si otro maneja mejor el idioma o el estilo.

**2. Algo ha salido mal en la traducción**

Si el texto original aparece en la traducción, hay signos de puntuación mal colocados o quedan líneas sin traducir, es posible que el problema esté en nuestro código.

Antes de traducir, unimos las líneas de subtítulos relacionadas en frases completas y, después, volvemos a repartir el texto traducido entre los segmentos de subtítulos originales. Las distintas estructuras de frase y los diferentes formatos de subtítulos pueden causar problemas en este proceso.

No guardamos en nuestros servidores los archivos de subtítulos ni el contenido traducido, así que necesitaremos el archivo de subtítulos original para reproducir el problema. Al informar de uno, incluye por favor:

- El archivo de subtítulos original.
- El idioma de destino y una captura de pantalla de los ajustes de tu interfaz.
- El registro de traducción que aparece debajo del botón de descarga.
- Las líneas de subtítulos afectadas y lo que esperabas ver en su lugar.

**Una nota sobre los registros de traducción:** el área de registro contiene información de diagnóstico de la tarea de traducción en curso. Por privacidad, los registros van directamente del motor de traducción a tu navegador y los desarrolladores no pueden verlos. Incluirlos en tu informe nos facilita mucho la investigación.

Los registros no se guardan de forma permanente. Se perderán si actualizas la página o empiezas una tarea nueva, así que copia o guarda el registro antes de hacerlo.

**Cuando queda contenido sin traducir**

Si tus subtítulos originales contienen varios idiomas, el motor de traducción puede tener problemas para identificar el idioma de entrada. Como resultado, es posible que se salte parte del contenido.

Por ejemplo, al traducir al francés un diálogo que alterna entre inglés y español, incluso la detección en línea puede tener dificultades para distinguir los dos idiomas. El motor puede entender uno y pasar por alto el otro, y dejar algunas líneas sin traducir.

Hemos probado varias formas de resolverlo, pero los cambios frecuentes de idioma pueden seguir dando problemas. Reducir la Separación entre escenas y usar a la vez la detección en línea puede ayudar. Eso sí, ten en cuenta que, si la separación es demasiado baja, al motor le costará más seguir la conversación.

**Un consejo útil:** los motores pensados sobre todo para el inglés suelen tener dificultades con otros idiomas, pero los diseñados para otros idiomas casi siempre entienden el inglés. Si tus subtítulos mezclan inglés con otro idioma (por ejemplo, inglés y español), prueba a fijar como idioma de entrada el otro idioma (por ejemplo, el español). Es posible que así el motor maneje mejor ambos idiomas.

## Problemas de conexión con el servicio

Algunas personas nos han contado que no pueden acceder al servicio o usarlo. Estos problemas suelen deberse a una de dos cosas:

La primera, problemas de red. Puedes encontrarte con tiempos de espera agotados o no lograr llegar a nuestros servidores. Hemos hecho todo lo posible por reducir el consumo de datos y los retrasos de conexión, pero las condiciones de red de algunas regiones pueden seguir causando problemas.

La segunda, los bloqueadores de anuncios y los filtros DNS. Algunas de estas herramientas pueden bloquear por error los subdominios que usan nuestros servidores de backend, e impedir que el servicio funcione.

Si no puedes conectarte al servicio, consulta [¿No puedes conectar con el servicio? Puede que sea tu filtro DNS](../service-access/es.md) para ver los pasos de solución de problemas.

## Interfaz y funcionalidad

Si algo no funciona como esperabas o un botón no responde, avísanos.

La vista previa de subtítulos es un pequeño [editor](../subtitle-editor/es.md) que se ejecuta en tu navegador y se encarga de las conversiones de formato y de la compatibilidad de subtítulos en tiempo real. Antes de informar de un problema, comprueba que usas la última versión: haz clic en el número de versión al final de la página y espera unos segundos a que termine la comprobación de actualizaciones. Es posible que el problema ya esté corregido en una versión más reciente. Si persiste, incluye tu número de versión en el informe.

## Vulnerabilidades de seguridad

Si descubres una vulnerabilidad de seguridad o un fallo lógico grave, contacta en privado con los desarrolladores principales en lugar de publicarlo en GitHub Issues o en canales públicos de la comunidad. Así tenemos la oportunidad de investigar y corregir el problema antes de que los detalles se hagan públicos. Consulta nuestra [Guía de divulgación de seguridad](../security/es.md) para más detalles.

---

## Dónde informar

**GitHub Issues**

[GitHub Issues](https://github.com/MontageSubs/subtitle-translator/issues/) es nuestro canal principal para informar de errores y seguir su corrección.

**Plataformas de la comunidad**

Si no tienes una cuenta de GitHub, también puedes escribirnos en los chats de la comunidad. Consulta [Únete a la comunidad](../community/es.md).

**GitHub Discussions**

Usa [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions/) para compartir experiencias, intercambiar ideas y proponer mejoras. Los informes de errores van en Issues.

Si piensas participar en la comunidad, dedica un momento a leer nuestro [Código de Conducta](../code-of-conduct/es.md).

---

## Gracias por tu ayuda

Gracias por dedicar tu tiempo a informar de los problemas y a ayudarnos a mejorar el proyecto.

Cada error corregido y cada comentario ayudan a que el proyecto siga avanzando. El trabajo no recae solo en los mantenedores: quienes informan de problemas, cuentan su experiencia y aportan ideas tienen su parte en que esta herramienta sea mejor. Eso es lo que hace de un proyecto de código abierto un esfuerzo de toda una comunidad.
