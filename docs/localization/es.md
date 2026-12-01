# Ayuda a localizar el Traductor de subtítulos Montage

El Traductor de subtítulos Montage es un proyecto de código abierto que mantiene su comunidad. Creemos que el idioma no debería interponerse entre las personas y los subtítulos que quieren disfrutar, ni entre ellas y las historias de otras culturas. Te dediques a traducir, a subtitular o a programar, o simplemente te importen los idiomas, aquí hay un sitio para ti. Cada aportación, grande o pequeña, ayuda a que la herramienta sea mejor para todo el mundo.

## Cómo entendemos la traducción

Una buena localización es mucho más que traducir palabras. Se trata de que la herramienta resulte natural y fácil de usar, hable el idioma que hable cada persona. Estos son algunos principios que guían nuestro trabajo:

* **Traduce el sentido, no palabra por palabra.** Tómate un momento para entender qué hace un botón o una opción antes de traducirlo. Luego exprésalo con claridad y naturalidad en tu idioma.
* **Usa la IA como herramienta, no como sustituto de la revisión humana.** La IA puede ayudar a traducir, pero se le pueden escapar el tono, los matices y el contexto. No aceptamos traducciones hechas solo por máquina que no haya revisado una persona.
* **Pregunta cuando algo no esté claro.** Las herramientas de subtitulado traen terminología especializada. Si no tienes claro qué significa una función o una opción, pregunta en la comunidad o en GitHub Discussions. Podemos decidir juntos cómo expresarlo.
* **Mantén coherentes los códigos de idioma.** Seguimos los estándares [ISO 639](https://es.wikipedia.org/wiki/ISO_639) y [BCP 47](https://es.wikipedia.org/wiki/C%C3%B3digo_de_idioma_IETF). Usa un código de dos letras siempre que sea posible, como `en` para el inglés. Para las variantes regionales, usa una etiqueta BCP 47, como `pt-BR` para el portugués de Brasil.
* **Conoce la licencia.** Todas las contribuciones se hacen bajo la licencia MIT. Lee nuestro [Código de Conducta](../code-of-conduct/es.md) antes de contribuir.

---

## Formas de contribuir

La localización es solo una de las maneras de participar. Te guste trabajar con palabras, con documentación o con código, hay sitio para tu contribución. Visita nuestra [página de contribución](../contribute/es.md) para descubrir otras formas de ayudar.

### 1. Interfaz de usuario

Las traducciones de la interfaz se gestionan con Weblate y Crowdin, en lugar de editar archivos directamente en GitHub. Puedes mejorar las traducciones existentes o añadir un idioma nuevo.

* **Dónde contribuir:** en cualquiera de las dos plataformas siguientes.
    * [Weblate](https://hosted.weblate.org/projects/subtitle-translator/web-interface/)
    * [Crowdin](https://crowdin.com/project/montage-subtitle-translator)
* **Primeros pasos:** ¿es la primera vez que usas estas plataformas? [Únete a la comunidad](../community/es.md) y te ayudaremos a empezar.
* **Idiomas nuevos:** puedes empezar un idioma nuevo directamente en cualquiera de las dos plataformas, o contárnoslo en [GitHub Issues](https://github.com/MontageSubs/subtitle-translator/issues/) o en [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions).
* **Flujo de trabajo:** envío en la plataforma → revisión por pares y aprobación → pruebas en la rama `beta` → publicación desde la rama `main`.

### 2. Documentación

Nuestras guías y documentos de la comunidad están escritos en [Markdown](https://es.wikipedia.org/wiki/Markdown) y se guardan en el directorio `docs/` del repositorio.

* **Dónde contribuir:** edita un documento en GitHub y envía un PR.
* **Edición rápida:** haz clic en «Mejorar esta página», en la parte superior de una página o junto a su título, para abrir el archivo correspondiente en GitHub.
    * Si un documento aún no está disponible en tu idioma, el enlace te lleva a la versión en inglés. Crea un archivo nuevo con el código de idioma que corresponda, como `pt-BR.md`.
* **Para evitar trabajo duplicado:** antes de empezar, revisa el directorio `docs/` de la rama `beta` para ver si alguien ya está trabajando en el mismo documento.
* **Estructura de archivos:** los nombres de las carpetas, como `about/`, forman parte de la URL de la página, y la ruta es la misma en todos los idiomas.
* **Flujo de trabajo:** envío de un PR → revisión por los mantenedores principales → fusión en `main` para su publicación (algunos documentos pasan antes por `beta` para seguir revisándose).

### 3. Metadatos del sitio web

Los metadatos del sitio web están en `app/src/metadata/`, con un archivo distinto para cada idioma (como `en.json`). Ayudan a entender de qué trata el proyecto, qué puede hacer y dónde encontrar la información necesaria, ya sea al navegar por el sitio, en las redes sociales o al preguntar a herramientas de IA.

Unos buenos metadatos piden algo más que una traducción literal. Piensa en cómo describiría el proyecto y sus funciones alguien que hable tu idioma. Adapta el nombre, la descripción y los resúmenes de las funciones para que resulten claros y familiares a las personas de tu entorno. Usa el código de idioma ISO 639 o BCP 47 que corresponda. Los cambios se envían como un PR, se prueban en la rama `beta` y después se fusionan en la rama `main` para su publicación.

### 4. Fichas de modelos

Las descripciones de cada modelo local están en `app/src/model-catalog/`. Cada modelo tiene su propio archivo [JSON](https://es.wikipedia.org/wiki/JSON), y los códigos de idioma identifican el contenido traducido.

Puedes ayudar a mejorar la descripción de un modelo editando su archivo JSON y enviando un PR. El objetivo es que las capacidades y características de cada modelo se entiendan con claridad y facilidad.

### 5. Tratamiento de subtítulos según el idioma

Las reglas específicas de cada idioma están en `app/src/lib/subtitle/language/`. Abarcan las convenciones de subtitulado, las reglas de procesamiento y las prioridades.

Si conoces las prácticas de subtitulado o los estándares de la comunidad en tu idioma, te agradeceremos mucho que nos ayudes a perfeccionar estas reglas para que reflejen mejor el uso real. No hace falta saber programar para contribuir. Comparte lo que sabes con la comunidad y quienes mantienen y desarrollan el proyecto te ayudarán a llevar tus propuestas a la práctica.

---

## Únete a nosotros

Somos una comunidad de personas a las que nos importan los subtítulos y a las que nos gusta aprender unas de otras. Tanto si llevas años traduciendo, como si te interesan las herramientas de subtitulado desde el código o simplemente sabes apreciar unos buenos subtítulos, aquí tienes las puertas abiertas.

Ven a saludar, comparte tus ideas y ayúdanos a que traducir subtítulos sea más fácil para todo el mundo. También puedes visitar nuestra [página de contribución](../contribute/es.md) para encontrar más formas de participar.

* **Comunidad:** [Únete a la comunidad](../community/es.md)
* **Enlaces del proyecto:** [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions) | [Código fuente](https://github.com/MontageSubs/subtitle-translator)

**Agradecimientos**

Quienes contribuyen pueden aparecer en la página de [Agradecimientos](../acknowledgements/es.md). Aparecer en ella, y con qué nombre, depende solo de ti: si quieres figurar o prefieres que no, díselo a un mantenedor o cuéntanoslo en la comunidad. Nunca publicamos datos personales sin tu consentimiento.
