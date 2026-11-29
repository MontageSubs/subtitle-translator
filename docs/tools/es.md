# Herramientas

Muchas de las herramientas que creamos nacen de nuestro propio trabajo de subtitulado. Cuando algo nos estorba, buscamos una forma mejor de hacerlo. A veces eso significa escribir un pequeño script. Otras veces acaba convirtiéndose en algo más.

El Traductor de subtítulos Montage empezó siendo unos cuantos scripts de Python que usábamos para preparar vistas previas de subtítulos mientras la traducción manual seguía en marcha. Con el tiempo creció hasta convertirse en una herramienta que también podían usar otras personas. Compartimos las herramientas de abajo por el mismo motivo: si te hacen el trabajo aunque sea un poco más fácil, ya ha valido la pena.

---

## Índice rápido

| Herramienta | Qué hace | Enlace |
| :--- | :--- | :--- |
| **Conversor de SVG a ASS** | Convierte gráficos SVG en etiquetas de dibujo ASS | [Abrir herramienta](https://subs.js.org/svg-to-ass/) |
| **Conversor de ASS a SVG** | Convierte etiquetas de dibujo ASS en gráficos SVG editables | [Abrir herramienta](https://subs.js.org/ass-to-svg/) |
| **Subconjunto y fuentes incrustadas para ASS** | Incrusta fuentes y reduce el tamaño del archivo de subtítulos | [Abrir herramienta](https://subs.js.org/ass-subset/) |

## Detalles de las herramientas

### Conversor de dibujos de SVG a ASS

Las etiquetas de dibujo de ASS permiten crear gráficos personalizados directamente en los subtítulos, pero trabajar con ellas no siempre es fácil. Si alguna vez has intentado llevar un diseño de Illustrator o Inkscape a un archivo ASS, seguramente te has topado con el problema: SVG y ASS describen las formas de maneras muy distintas.

Esta herramienta convierte gráficos SVG en etiquetas de dibujo ASS, para que puedas trabajar en el editor vectorial con el que te sientas cómodo y llevar tus diseños directamente a tus subtítulos. Todo se ejecuta en local, en tu navegador, así que tus archivos no salen de tu equipo.

**Colaboradores:** NickCollect, Meow P

**Enlaces:** [Herramienta en línea](https://subs.js.org/svg-to-ass/) · [Código fuente](https://github.com/MontageSubs/svg-to-ass)

### Conversor de dibujos de ASS a SVG

A veces hay que retomar un trabajo de maquetación antiguo o hacer un cambio rápido en un gráfico enterrado en un archivo de subtítulos ya existente. En lugar de rehacerlo desde cero, puedes usar esta herramienta para convertir las etiquetas de dibujo ASS de nuevo en gráficos SVG editables.

Abre el resultado en tu editor vectorial favorito y sigue desde donde lo dejaste. La conversión se ejecuta por completo en tu navegador, sin subir nada.

**Colaborador:** NickCollect

**Enlaces:** [Herramienta en línea](https://subs.js.org/ass-to-svg/) · [Código fuente](https://github.com/MontageSubs/ass-to-svg)

### Herramienta de subconjunto de fuentes e incrustación para ASS

Las fuentes tienen mucho que ver con el aspecto de un subtítulo de fans. Pero quien los ve no tiene por qué tener instaladas las mismas fuentes, y una fuente que falta puede descolocar una maquetación cuidadosamente preparada. ASS permite incrustar fuentes, aunque incluir archivos de fuente enteros puede hacer que los subtítulos pesen más de la cuenta.

Esta herramienta te permite incrustar fuentes en tus subtítulos y reducirlas a un subconjunto con solo los caracteres que realmente se usan. También puede convertir las etiquetas de dibujo ASS en fuentes, lo que ayuda a mantener los archivos ligeros sin perder el aspecto previsto. Todo el procesamiento se hace en local, en tu navegador. Tus archivos de subtítulos y de fuentes nunca se suben a un servidor.

**Colaboradores:** Meow P, NickCollect, JULIANLEEEEE

**Enlaces:** [Herramienta en línea](https://subs.js.org/ass-subset/) · [Código fuente](https://github.com/MontageSubs/ass-subset/)

---

## Más cosas de MontageSubs

En [GitHub](https://github.com/orgs/MontageSubs/repositories) y en nuestro [sitio oficial](https://subs.js.org/) encontrarás más trabajos nuestros, incluidas otras herramientas y proyectos en los que andamos metidos.

Si tienes ideas, has encontrado un fallo o quieres colaborar, nos encantará saber de ti. Siempre nos hace ilusión compartir lo que hemos aprendido y crear cosas que hagan el subtitulado un poco más fácil para todo el mundo.

**¡Feliz subtitulado! ❤️**
