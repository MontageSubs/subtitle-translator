# Declaración de accesibilidad

El Traductor de subtítulos Montage existe para que más personas puedan disfrutar de películas y series en un idioma que entienden. Eso solo funciona si la propia herramienta la puede usar el mayor número de personas posible. En esta página explicamos qué hemos hecho en materia de accesibilidad, qué nos queda por mejorar y cómo avisarnos si encuentras una barrera.

## Nuestro compromiso

Queremos que la herramienta funcione para todo el mundo, con independencia de cómo navegue o interactúe con una página. Eso incluye a quienes se mueven con el teclado, usan un lector de pantalla, necesitan texto más grande o menos movimiento, leen idiomas de derecha a izquierda o tienen un dispositivo o una conexión modestos.

La misma idea inspira el resto del proyecto: sin registro, sin anuncios y sin pago, para que ni el dinero ni una cuenta se interpongan entre una persona y un subtítulo. Los subtítulos son, por sí mismos, una tecnología de accesibilidad. Ayudan a quienes no pueden oír el audio, a quienes no hablan el idioma original y a quienes simplemente siguen mejor un diálogo por escrito.

Para nosotros, los problemas de accesibilidad son errores que hay que corregir, no peticiones de funciones.

## Qué hacemos

- **Manejo con teclado.** El traductor, el editor de subtítulos (**Vista previa y edición**) y la documentación están pensados para poder usarse solo con el teclado. Hay indicadores de foco, y los cuadros de diálogo mantienen el foco en su interior mientras están abiertos, ocultan la página de fondo a las tecnologías de apoyo y devuelven el foco al lugar donde estabas cuando se cierran.
- **Enlace de salto.** El enlace «Saltar al contenido principal» es la primera parada de todas las páginas.
- **Semántica y ARIA.** Las páginas usan regiones y encabezados adecuados. Los controles personalizados siguen patrones estándar: los selectores de idioma se comportan como combobox y listbox, los grupos de opciones como grupos de radio, las secciones como listas de pestañas con compatibilidad con las teclas de flecha, Inicio y Fin, y el progreso como una barra de progreso.
- **Avisos.** Los cambios que ocurren sin recargar la página, como el idioma de origen detectado o el cambio automático del idioma de destino, se anuncian mediante regiones en vivo.
- **Atajos del editor.** En el editor de subtítulos, Ctrl o Cmd con F abre la búsqueda, con H abre buscar y reemplazar, y con Z e Y deshace y rehace. Consulta la [Guía del editor de subtítulos](../subtitle-editor/es.md) para ver la lista completa.
- **Vistas de texto completo.** Las pestañas Original, Traducción y Comparar muestran todos los subtítulos íntegros, de modo que un lector de pantalla puede leer un archivo entero de principio a fin.
- **Texto sencillo y seleccionable.** Gran parte de la interfaz es texto normal que se puede seleccionar, copiar y escuchar fácilmente. La documentación y las páginas informativas están prerrenderizadas y también funcionan sin JavaScript. El traductor en sí necesita JavaScript y lo indica cuando no está disponible.
- **Idiomas de la interfaz.** La interfaz está disponible en muchos idiomas, y la lista sigue creciendo. Cada página define su idioma y su dirección del texto, y el diseño usa estilos que respetan la dirección, de modo que los idiomas de derecha a izquierda, como el árabe, el persa, el hebreo y el urdu, se muestran correctamente en espejo.
- **Movimiento y color.** Las animaciones se reducen cuando tu sistema pide menos movimiento, y la apariencia clara u oscura sigue la configuración de tu sistema.
- **Errores claros.** Los problemas con un archivo o una traducción se explican con palabras sencillas junto a lo que los ha causado, con una sugerencia de qué hacer a continuación.

## Los subtítulos como accesibilidad

La herramienta gira en torno al trabajo con subtítulos, y algunas opciones importan especialmente para la accesibilidad:

- **SDH y subtítulos para personas con discapacidad auditiva.** Las descripciones de sonidos y las etiquetas de quien habla son útiles para quienes no pueden oír el audio, pero tienden a confundir a la traducción automática. La opción para quitarlas está activada por defecto en los idiomas compatibles. Si dependes de esas descripciones, desactiva **Quitar texto SDH (para personas sordas)** antes de traducir.
- **Salida bilingüe.** Mostrar el original y la traducción juntos ayuda a quienes aprenden idiomas y a quienes quieren contrastar la traducción con el diálogo.
- **Comprobaciones de legibilidad.** El editor de subtítulos señala las líneas demasiado largas y las velocidades de lectura demasiado rápidas, con umbrales que varían según el idioma, porque unos subtítulos difíciles de leer también son un problema de acceso.
- **Tipografía correcta.** La puntuación, los espacios, los saltos de línea y el tratamiento del texto bidireccional siguen las convenciones de cada idioma, algo que importa a quienes leen en escrituras como la árabe o la hebrea.

## Entornos compatibles

Trabajamos con HTML, CSS, JavaScript y WAI-ARIA estándar, y apuntamos a las versiones actuales de los principales navegadores de escritorio y móvil: Chrome, Edge, Firefox y Safari. Las tecnologías de apoyo que siguen los estándares web deberían funcionar, incluidos los lectores de pantalla, los dispositivos de conmutación, el control por voz y los ajustes de zoom o tamaño de texto del navegador.

Algunas funciones opcionales, como el reconocimiento de nombres en el dispositivo, dependen de las capacidades del navegador. La herramienta funciona por completo sin ellas.

## Limitaciones conocidas

Un tercero no ha auditado el sitio, así que no afirmamos que cumpla las WCAG. Tomamos como referencia las WCAG 2.2 de nivel AA y trabajamos para alcanzarlas. Estas son las áreas en las que sabemos que hay que seguir trabajando:

- **Modos de alto contraste.** Todavía no hemos añadido estilos específicos para el modo de colores forzados de Windows ni para la preferencia de contraste, así que el aspecto en esos modos depende de tu navegador.
- **Componentes de terceros.** La verificación humana la proporciona Cloudflare, y la página de debate incorpora GitHub Discussions mediante giscus. No controlamos su accesibilidad, pero con gusto te ayudaremos si alguno te bloquea. La página de estado del servicio es un sitio independiente con sus propias limitaciones.
- **Aportaciones de la comunidad.** La interfaz y los documentos los escriben personas de la comunidad, y puedes unirte para ayudar a mejorarlos. Consulta [Cómo contribuir](../contribute/es.md).
- **Traducción automática.** El resultado puede contener errores, y el tiempo o el estilo originales de los subtítulos pueden no encajar con todos los reproductores, así que conviene echarle un vistazo antes de usarlo. Si ves algún problema, nos encantará saberlo. [Comentarios y sugerencias](../feedback/es.md) explica cómo.

## Informar de una barrera

Si algo de la herramienta es difícil o imposible de usar, cuéntanoslo, aunque no tengas claro que sea un problema de accesibilidad.

- **Informe público:** abre una [incidencia en GitHub](https://github.com/MontageSubs/subtitle-translator/issues) y describe qué intentabas hacer, qué ocurrió y qué navegador y tecnología de apoyo usabas.
- **Mensaje privado:** contacta con un mantenedor a través de [Únete a la comunidad](../community/es.md) si prefieres no publicarlo.
- **Pull requests:** las correcciones son muy bienvenidas. Consulta [Cómo contribuir](../contribute/es.md).

El proyecto lo mantienen voluntarios. Leemos todos los informes y damos una importancia especial a los problemas de accesibilidad. Para otros errores e ideas, consulta [Comentarios y sugerencias](../feedback/es.md).
