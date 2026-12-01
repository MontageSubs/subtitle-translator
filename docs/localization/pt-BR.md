# Ajude a localizar o Tradutor de legendas Montage

O Tradutor de legendas Montage é um projeto de código aberto mantido pela sua comunidade. Acreditamos que o idioma não deveria ser uma barreira para curtir conteúdo legendado nem para descobrir histórias de outras culturas. Seja você tradutor, legendista, desenvolvedor ou simplesmente alguém que se importa com idiomas, aqui tem lugar para você. Toda contribuição, grande ou pequena, ajuda a deixar a ferramenta melhor para todo mundo.

## Como encaramos a tradução

Boa localização é muito mais do que traduzir palavras. É fazer a ferramenta parecer natural e fácil de usar, não importa o idioma que a pessoa fale. Estes são alguns princípios que guiam o nosso trabalho:

* **Traduza o sentido, não palavra por palavra.** Reserve um momento para entender o que um botão ou uma opção faz antes de traduzir. Depois, expresse esse sentido de forma clara e natural no idioma de destino.
* **Use a IA como ferramenta, não como substituta da revisão humana.** A IA pode ajudar a traduzir, mas pode deixar passar tom, nuances e contexto. Não aceitamos traduções feitas só por máquina e sem revisão de uma pessoa.
* **Pergunte quando algo não estiver claro.** Ferramentas de legendagem têm terminologia especializada. Se você não tem certeza do que um recurso ou uma opção significa, pergunte na comunidade ou no GitHub Discussions. A gente decide a melhor forma de dizer juntos.
* **Mantenha os códigos de idioma consistentes.** Seguimos os padrões [ISO 639](https://pt.wikipedia.org/wiki/ISO_639) e [BCP 47](https://en.wikipedia.org/wiki/IETF_language_tag). Use um código de duas letras sempre que possível, como `en` para inglês. Para variantes regionais, use uma tag BCP 47, como `pt-BR` para o português do Brasil.
* **Conheça a licença.** Todas as contribuições são feitas sob a Licença MIT. Leia o nosso [Código de Conduta](../code-of-conduct/pt-BR.md) antes de contribuir.

---

## Formas de contribuir

A localização é só uma das formas de participar. Se você gosta de trabalhar com palavras, com documentação ou com código, há espaço para contribuir. Visite a nossa [página de contribuição](../contribute/pt-BR.md) para conhecer outras formas de ajudar.

### 1. Interface do usuário

As traduções da interface são gerenciadas pelo Weblate e pelo Crowdin, e não por edição direta de arquivos no GitHub. Você pode melhorar traduções existentes ou adicionar um idioma novo.

* **Onde contribuir:** em qualquer uma das plataformas abaixo.
    * [Weblate](https://hosted.weblate.org/projects/subtitle-translator/web-interface/)
    * [Crowdin](https://crowdin.com/project/montage-subtitle-translator)
* **Primeiros passos:** é a sua primeira vez nessas plataformas? [Entre na comunidade](../community/pt-BR.md) e a gente ajuda você a começar.
* **Novos idiomas:** você pode começar um idioma novo direto em qualquer uma das plataformas ou nos avisar pelas [GitHub Issues](https://github.com/MontageSubs/subtitle-translator/issues/) ou pelo [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions).
* **Fluxo de trabalho:** envio na plataforma → revisão por pares e aprovação → testes na branch `beta` → lançamento a partir da branch `main`.

### 2. Documentação

Os nossos guias e documentos da comunidade são escritos em [Markdown](https://pt.wikipedia.org/wiki/Markdown) e ficam no diretório `docs/` do repositório.

* **Onde contribuir:** edite um documento no GitHub e envie um PR.
* **Edição rápida:** clique em «Melhorar esta página», no alto da página ou ao lado do título, para abrir o arquivo correspondente no GitHub.
    * Se um documento ainda não existir no seu idioma, o link leva à versão em inglês. Crie um arquivo novo com o código de idioma correspondente, como `pt-BR.md`.
* **Para evitar trabalho em duplicidade:** antes de começar, confira o diretório `docs/` na branch `beta` para ver se alguém já está trabalhando no mesmo documento.
* **Estrutura de arquivos:** os nomes das pastas, como `about/`, fazem parte da URL da página, e o caminho é o mesmo em todos os idiomas.
* **Fluxo de trabalho:** envio de um PR → revisão pelos mantenedores principais → merge na `main` para lançamento (alguns documentos passam antes pela `beta` para novas revisões).

### 3. Metadados do site

Os metadados do site ficam em `app/src/metadata/`, com um arquivo separado para cada idioma (como `en.json`). Eles ajudam as pessoas a entender do que se trata o projeto, o que ele faz e onde encontrar as informações de que precisam, seja navegando pelo site, nas redes sociais ou perguntando a ferramentas de IA.

Bons metadados pedem mais do que uma tradução literal. Pense em como as pessoas que falam o seu idioma descreveriam naturalmente o projeto e os seus recursos. Adapte o nome, a descrição e os resumos dos recursos para que fiquem claros e familiares para o público local. Use o código de idioma ISO 639 ou BCP 47 adequado. As alterações são enviadas como PR, testadas na branch `beta` e depois mescladas na branch `main` para lançamento.

### 4. Fichas de modelos

As descrições de cada modelo local ficam em `app/src/model-catalog/`. Cada modelo tem o seu próprio arquivo [JSON](https://pt.wikipedia.org/wiki/JSON), e os códigos de idioma identificam o conteúdo traduzido.

Você pode ajudar a melhorar a descrição de um modelo editando o arquivo JSON dele e enviando um PR. A meta é que as capacidades e as características de cada modelo fiquem claras e fáceis de entender.

### 5. Tratamento de legendas por idioma

As regras específicas de cada idioma ficam em `app/src/lib/subtitle/language/`. Elas cobrem convenções de legendagem, regras de processamento e prioridades.

Se você conhece as práticas de legendagem ou os padrões da comunidade no seu idioma, vamos adorar contar com a sua ajuda para refinar essas regras e refletir melhor o uso real. Você não precisa saber programar para contribuir. Compartilhe o que sabe com a comunidade, e quem mantém e desenvolve o projeto ajuda a colocar as suas sugestões em prática.

---

## Venha com a gente

Somos uma comunidade de pessoas que se importam com legendas e gostam de aprender umas com as outras. Seja você um tradutor experiente, um desenvolvedor interessado em ferramentas de legendagem ou simplesmente alguém que aprecia boas legendas, você é bem-vindo aqui.

Venha dar um oi, compartilhar as suas ideias e ajudar a tornar a tradução de legendas mais fácil para todos. Você também pode visitar a nossa [página de contribuição](../contribute/pt-BR.md) para ver mais formas de participar.

* **Comunidade:** [Entre na comunidade](../community/pt-BR.md)
* **Links do projeto:** [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions) | [Código-fonte](https://github.com/MontageSubs/subtitle-translator)

**Agradecimentos**

Quem contribui pode ser reconhecido na nossa página de [Agradecimentos](../acknowledgements/pt-BR.md). Aparecer ali, e com qual nome, é uma escolha só sua: se quiser constar, ou preferir não aparecer, é só avisar um mantenedor ou falar com a gente na comunidade. Nunca publicamos informações pessoais sem a sua autorização.
