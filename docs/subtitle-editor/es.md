# Guía del editor de subtítulos

Cuando termina una traducción, puedes abrir el editor de subtítulos integrado para leer el resultado línea por línea, corregir lo que suene raro y ajustar en qué punto de la pantalla aparece cada línea. Una vez cargada la página, funciona sin conexión: la edición se hace en tu navegador y nada de lo que escribas en el editor se envía a ningún sitio.

Esta guía recorre cada parte del editor, incluidos los atajos de teclado y algunas cosas que no hace.

## Abrir el editor

Elige **Vista previa y edición** en un archivo terminado. El editor se abre en una ventana sobre la página. Usa **Maximizar** si quieres más espacio; la ventana recuerda su tamaño durante el resto de tu visita. **Cerrar** la cierra y, si tienes cambios sin aplicar, antes te pedirá confirmación.

Tus ediciones solo llegan a la descarga cuando eliges **Aplicar cambios**. El botón permanece desactivado hasta que algo cambia. Tras aplicar, las pestañas **Original** y **Traducción** se actualizan, y la nota «Editado el» junto al botón indica cuándo aplicaste los cambios por última vez.

## Las pestañas de un vistazo

Las pestañas de la parte superior de la ventana son **Editor**, **Glosario**, **Contexto**, **Original**, **Traducción** y **Comparar**. En Editor es donde se hace la mayor parte del trabajo. Las demás se explican en sus propias secciones más abajo.

## Cómo leer la pestaña Editor

Cada línea de subtítulo es una tarjeta. La parte superior de cada tarjeta muestra el número de línea y su tiempo, por ejemplo `#12 · 00:01:02,345 → 00:01:04,100`. Debajo están el texto original, que es de solo lectura, y la traducción, que puedes editar. Una línea sin traducción muestra el texto provisional **Sin traducir**.

Las tarjetas se agrupan en escenas, con separadores titulados **Escena 1**, **Escena 2**, etc. Son los mismos grupos de escenas que usó el traductor para mantener unido el contexto, así que sirven de guía para saber dónde acaba una conversación y empieza la siguiente.

Para editar, haz clic en el texto de la traducción y escribe. Al pegar siempre se inserta texto sin formato. Pulsa Intro para un salto de línea, y Esc o Ctrl+Intro para terminar. Si llegas a una tarjeta con la tecla Tab, pulsa Intro para empezar a editarla.

## Resaltados y marcadores

Una franja de color recorre el borde inicial de cada tarjeta, y algunas señales más te indican qué está pasando:

- **Franja de color de acento:** has editado esta línea desde que se generó la traducción.
- **Franja y tinte rojos:** a la línea le falta la traducción, o puede que siga en ella el texto original.
- **Franja y tinte naranjas:** la línea es demasiado larga o su velocidad de lectura es demasiado rápida. En algunos diseños bilingües, los avisos de línea larga usan un tinte más pálido.
- **Tinte pálido con el texto coincidente marcado:** la línea coincide con tu búsqueda. La coincidencia actual recibe un tinte más intenso y una franja de acento.
- **Contorno discontinuo:** la línea está seleccionada para un cambio por lotes.
- **Barra fina de marcadores junto a la lista:** un mapa de todo el archivo. Los marcadores muestran las coincidencias de la búsqueda y los tipos de problema que has activado, y al hacer clic en uno se salta a esa línea.

El rojo y el naranja solo aparecen para los tipos de problema que hayas activado, como se explica a continuación.

## Comprobación de problemas

Cuando el editor encuentra problemas, encima de la lista aparece una fila de botones, cada uno con un recuento: **Sin traducir**, **Puede quedar texto original**, **Línea demasiado larga** y **Velocidad de lectura (CPS)**. CPS significa caracteres por segundo, de modo que un número más alto deja menos tiempo para leer. Los umbrales dependen del idioma de destino.

Haz clic en un botón para resaltar esas líneas y mostrar sus números como pequeñas etiquetas en las que puedes hacer clic para saltar a cada una. Vuelve a hacer clic para desactivarlo. Las ediciones se vuelven a comprobar mientras escribes, así que una línea deja de marcarse en cuanto la corriges. Si **Mostrar solo coincidencias** está activado y el cuadro de búsqueda está vacío, al activar un tipo de problema la lista se reduce a esas líneas.

## Búsqueda

El cuadro de búsqueda recorre tanto el original como la traducción, sin distinguir mayúsculas de minúsculas. Junto al cuadro, una flecha abre **Más herramientas de búsqueda**: el número de coincidencias (como 3/12), **Mostrar solo coincidencias**, **Coincidencia anterior** y **Siguiente coincidencia**, **Deshacer** y **Rehacer**, y **Buscar y reemplazar**.

Puedes buscar de tres maneras:

- **Texto:** escribe cualquier palabra o frase. Las coincidencias se marcan dentro de las tarjetas.
- **Tiempo:** escribe una marca de tiempo como `01:02:03`, `1:02` o `90s`, o un intervalo como `00:10-00:20`. Irás a la línea que se muestra en ese momento, o a la más cercana.
- **Número de línea:** escribe `#42` para encontrar la línea 42.

Con **Mostrar solo coincidencias** desactivado, todas las líneas permanecen en su sitio, las coincidencias se resaltan y la lista se desplaza hasta la primera. Si lo activas, la lista se reduce a las líneas coincidentes. Es la forma más fácil de ocuparse de un patrón, por ejemplo todas las líneas que contienen una nota musical. La elección se recuerda hasta que recargues la página.

Usa **Siguiente coincidencia** y **Coincidencia anterior**, o los atajos que figuran más abajo, para recorrer los resultados.

## Buscar y reemplazar

Elige **Buscar y reemplazar** o pulsa Ctrl+H para mostrar una segunda fila con un campo **Reemplazar por**. **Reemplazar** cambia la coincidencia actual, y **Reemplazar todo** cambia todas las coincidencias.

El reemplazo solo afecta a las traducciones, nunca al texto original, y necesita el texto exacto que escribiste, con sus mayúsculas. Tras cada ejecución, un breve mensaje indica cuántas líneas han cambiado y cuántas se han omitido porque la coincidencia está en el original. Un reemplazo completo cuenta como un único paso para deshacer.

## Deshacer y rehacer

**Deshacer** y **Rehacer** recorren tus ediciones, reemplazos y cambios de posición. Todo lo que escribes en una tarjeta durante una misma sesión de edición cuenta como un paso. El historial dura hasta que cierres el editor, y no incluye los cambios de las pestañas Contexto y Glosario.

## Atajos de teclado

En macOS, usa Cmd en lugar de Ctrl. Los atajos funcionan en la pestaña Editor mientras el editor es la ventana superior.

| Atajo | Qué hace |
| --- | --- |
| Ctrl+F | Enfoca el cuadro de búsqueda |
| Ctrl+H | Abre Buscar y reemplazar |
| Intro o ↓ en el cuadro de búsqueda | Va a la siguiente coincidencia |
| Mayús+Intro o ↑ en el cuadro de búsqueda | Va a la coincidencia anterior |
| Ctrl+Z | Deshacer |
| Ctrl+Y o Ctrl+Mayús+Z | Rehacer |
| Intro en una tarjeta enfocada | Empieza a editar |
| Intro mientras editas | Inserta un salto de línea |
| Esc o Ctrl+Intro mientras editas | Termina la edición |
| Mayús+clic en una tarjeta | Selecciona un intervalo de líneas |
| Esc | Cierra la fila de reemplazo o, si ya está cerrada, cierra la ventana |

Mientras el cursor está en el campo de búsqueda o de reemplazo, Ctrl+Z y Ctrl+Y actúan sobre el texto de ese campo y no sobre tus ediciones de subtítulos.

## Seleccionar varias líneas

Haz clic en una parte vacía de una tarjeta, lejos de su texto, para seleccionarla. Vuelve a hacer clic para deseleccionarla. Mantén pulsada Mayús y haz clic en otra tarjeta para seleccionar todas las líneas que hay entre las dos. Las líneas bloqueadas se omiten.

La selección sigue lo que muestra la lista. Si buscas con **Mostrar solo coincidencias** activado, puedes seleccionar la primera y la última coincidencia y obtener de golpe todas las líneas coincidentes.

La selección por lotes sirve para cambiar la posición de muchas líneas a la vez. Consulta la sección siguiente.

## Cambiar la posición de los subtítulos

Cada tarjeta tiene un pequeño icono de posición en el lado final de su encabezado. Aparece resaltado cuando la línea difiere de la posición predeterminada. Al hacer clic se abre una ventana titulada **Posición del subtítulo** con una cuadrícula de nueve ubicaciones, de arriba a la izquierda a abajo a la derecha. Elige una y la línea se mueve.

Para mover muchas líneas a la vez, selecciónalas primero como se ha descrito y luego haz clic en el icono de posición de cualquiera de ellas. La ventana mostrará entonces en el título el número de líneas, y tu elección se aplicará a todas. Las canciones y los textos en pantalla son los motivos habituales para hacerlo.

Las posiciones se escriben en el archivo como alineación ASS, ajustes de cue de WebVTT o etiquetas SRT. La fidelidad con que un reproductor las respeta varía, sobre todo en SRT.

## El crédito de «Apoya este proyecto»

Si **Apoya este proyecto** está activado, se añade un breve crédito después de la última línea de subtítulos, visible unos segundos. En el editor aparece como la tarjeta final, con la etiqueta **Original conservado**. No se puede editar ni mover, y no forma parte de la traducción. Se genera a partir de un ajuste y no de tus subtítulos.

Para quitarlo, cierra el editor, abre **Salida** en el traductor, despliega **Más opciones** y desactiva **Apoya este proyecto**. La próxima vez que abras el editor, la tarjeta ya no estará. Está activado por defecto porque es una de las formas en que la gente descubre la herramienta. [Cómo contribuir](../contribute/es.md#support-this-project) explica la idea y por qué te agradeceríamos que lo dejaras activado.

## Contexto y glosario

Estas dos pestañas contienen los mismos ajustes que puedes definir antes de traducir. **Glosario** es una lista de términos con la traducción que quieres para cada uno. **Contexto** es una breve nota de trasfondo, con un contador de caracteres, que ayuda al motor a entender la historia. **Importar del historial** copia la nota de un trabajo anterior. Algunos motores no admiten contexto y, en ese caso, la pestaña está bloqueada.

Elige **Aplicar cambios** para guardarlos. Surten efecto la próxima vez que se traduzca este archivo y no alteran las líneas que ves ahora.

## Original, Traducción y Comparar

**Original** muestra como texto el archivo de subtítulos de origen, y **Traducción** muestra el archivo traducido exactamente como se descargará. Ambas tienen un botón **Descargar**. La pestaña Traducción solo cambia cuando eliges **Aplicar cambios**.

**Comparar** coloca los dos archivos lado a lado, alineados línea a línea, con los nombres de los idiomas en la parte inferior. El desplazamiento horizontal está vinculado entre ambos lados. Es de solo lectura, por lo que es ideal para una comprobación final del archivo real.

## Limitaciones

- El texto original no se puede editar. Solo se pueden editar las traducciones.
- La línea de crédito está bloqueada, como se explicó antes.
- Con el diseño **Dividido**, la cuadrícula de posiciones solo ofrece ubicaciones para la traducción, que son su propia fila y la fila central. El área que ocupa el otro idioma es fija, así que no puedes cambiar la posición del otro idioma. Además, Dividido solo se aplica a la salida bilingüe, y SRT vuelve a Apilado.
- El historial de deshacer se pierde al cerrar el editor, y los cambios de Contexto y Glosario no forman parte de él.
- Buscar por tiempo o por número de línea selecciona líneas, pero no resalta texto.

## Idiomas de derecha a izquierda

En los idiomas de interfaz de derecha a izquierda, todo el editor se refleja. Las pestañas, las herramientas de búsqueda, la franja de cada tarjeta y el icono de posición cambian de lado, y los iconos de deshacer y rehacer invierten su dirección. Por eso esta guía habla del inicio y el final de las cosas en lugar de izquierda y derecha. El texto de los subtítulos de cada tarjeta sigue la dirección de su propio idioma.

## Informar de problemas

El enlace **Cómo se usa** que hay al pie de la ventana del editor te lleva a esta página. Si algo del editor no se comporta como se describe aquí, nos gustaría saberlo, y [Comentarios y sugerencias](../feedback/es.md) explica cómo enviar un informe.

Ayuda que incluyas el número de línea (como `#12`), lo que hiciste justo antes y el número de versión que aparece al pie de la página. Para los aspectos de acceso y teclado del editor, consulta la [Declaración de accesibilidad](../accessibility/es.md).
