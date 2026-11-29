# Ferramentas

Muitas das ferramentas que criamos nascem do nosso próprio trabalho de legendagem. Quando alguma coisa atrapalha, a gente procura um jeito melhor de fazer. Às vezes isso significa escrever um scriptzinho. Às vezes vira algo maior.

O Tradutor de legendas Montage começou como alguns scripts em Python que usávamos para preparar prévias de legenda enquanto a tradução manual ainda estava em andamento. Com o tempo, virou uma ferramenta que outras pessoas também podiam usar. Compartilhamos as ferramentas abaixo pelo mesmo motivo: se elas tornarem o seu trabalho um pouquinho mais fácil, já valeu a pena.

---

## Índice rápido

| Ferramenta | O que faz | Link |
| :--- | :--- | :--- |
| **Conversor de SVG para ASS** | Converte gráficos SVG em tags de desenho ASS | [Abrir ferramenta](https://subs.js.org/svg-to-ass/) |
| **Conversor de ASS para SVG** | Converte tags de desenho ASS em gráficos SVG editáveis | [Abrir ferramenta](https://subs.js.org/ass-to-svg/) |
| **Subconjunto e fontes embutidas para ASS** | Embute fontes e reduz o tamanho do arquivo de legenda | [Abrir ferramenta](https://subs.js.org/ass-subset/) |

## Detalhes das ferramentas

### Conversor de desenhos de SVG para ASS

As tags de desenho do ASS permitem criar gráficos personalizados direto nas legendas, mas trabalhar com elas nem sempre é simples. Se você já tentou levar uma arte do Illustrator ou do Inkscape para um arquivo ASS, provavelmente esbarrou nesse problema. SVG e ASS descrevem as formas de maneiras muito diferentes.

Esta ferramenta converte gráficos SVG em tags de desenho ASS, para você trabalhar no editor vetorial com o qual está acostumado e levar os seus desenhos direto para as legendas. Tudo roda localmente no seu navegador, então os seus arquivos não saem do seu computador.

**Colaboradores:** NickCollect, Meow P

**Links:** [Ferramenta online](https://subs.js.org/svg-to-ass/) · [Código-fonte](https://github.com/MontageSubs/svg-to-ass)

### Conversor de desenhos de ASS para SVG

Às vezes você precisa retomar uma diagramação antiga ou fazer um ajuste rápido num gráfico escondido num arquivo de legenda que já existe. Em vez de refazer tudo do zero, use esta ferramenta para converter as tags de desenho ASS de volta em gráficos SVG editáveis.

Abra o resultado no seu editor vetorial preferido e continue de onde parou. A conversão roda inteiramente no navegador, sem nenhum upload.

**Colaborador:** NickCollect

**Links:** [Ferramenta online](https://subs.js.org/ass-to-svg/) · [Código-fonte](https://github.com/MontageSubs/ass-to-svg)

### Ferramenta de subconjunto de fontes e incorporação para ASS

As fontes são uma parte enorme do que dá cara a uma legenda de fã. Mas quem assiste nem sempre tem as mesmas fontes instaladas, e uma fonte ausente pode bagunçar uma diagramação feita com todo o cuidado. O ASS permite embutir fontes, mas incluir arquivos de fonte inteiros pode deixar as legendas pesadas sem necessidade.

Esta ferramenta permite embutir fontes nas suas legendas e reduzi-las a um subconjunto com apenas os caracteres realmente usados. Ela também pode converter tags de desenho ASS em fontes, ajudando a manter os arquivos leves sem perder o visual pretendido. Todo o processamento acontece localmente no navegador. Os seus arquivos de legenda e de fonte nunca são enviados a um servidor.

**Colaboradores:** Meow P, NickCollect, JULIANLEEEEE

**Links:** [Ferramenta online](https://subs.js.org/ass-subset/) · [Código-fonte](https://github.com/MontageSubs/ass-subset/)

---

## Mais da MontageSubs

Você encontra mais do nosso trabalho no [GitHub](https://github.com/orgs/MontageSubs/repositories) e no nosso [site oficial](https://subs.js.org/), incluindo outras ferramentas e projetos em que estamos mexendo.

Se você tem ideias, achou um bug ou quer contribuir, vamos adorar ouvir você. A gente sempre curte compartilhar o que aprendeu e construir coisas que deixem a legendagem um pouquinho mais fácil para todo mundo.

**Boas legendas! ❤️**
