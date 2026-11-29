# Declaração de acessibilidade

O Tradutor de legendas Montage existe para que mais gente possa curtir filmes e séries em um idioma que entende. Isso só funciona se a própria ferramenta puder ser usada pelo maior número possível de pessoas. Esta página conta o que já fizemos em acessibilidade, onde ainda há trabalho pela frente e como avisar a gente sobre uma barreira.

## Nosso compromisso

Queremos que a ferramenta funcione para todo mundo, seja qual for o meio que a pessoa usa para navegar e a forma como interage com a página. Isso inclui quem navega pelo teclado, usa leitor de tela, precisa de texto maior ou de menos movimento, lê idiomas da direita para a esquerda ou usa um dispositivo e uma conexão mais modestos.

A mesma ideia molda o resto do projeto: sem cadastro, sem anúncios e sem pagamento, para que nem dinheiro nem conta fiquem entre a pessoa e a legenda. A legenda é, por si só, uma tecnologia de acessibilidade. Ela ajuda quem não consegue ouvir o áudio, quem não fala o idioma original e quem simplesmente acompanha melhor o diálogo em texto.

Para nós, problemas de acessibilidade são bugs a corrigir, e não pedidos de novos recursos.

## O que fazemos

- **Uso pelo teclado.** O tradutor, o editor de legendas (**Pré-visualizar e editar**) e a documentação foram pensados para funcionar só com o teclado. Há indicadores de foco, e as caixas de diálogo mantêm o foco dentro delas enquanto estão abertas, escondem a página de trás das tecnologias assistivas e devolvem o foco ao ponto onde você estava quando são fechadas.
- **Link de salto.** O link «Ir para o conteúdo principal» é a primeira parada de todas as páginas.
- **Semântica e ARIA.** As páginas usam marcos e títulos adequados. Os controles personalizados seguem padrões conhecidos: os seletores de idioma funcionam como combobox e listbox, os grupos de opções como grupos de rádio, as seções como listas de abas com suporte às teclas de seta, Home e End, e o progresso como uma barra de progresso.
- **Avisos.** Mudanças que acontecem sem recarregar a página, como o idioma de origem detectado ou a troca automática do idioma de destino, são anunciadas por regiões ao vivo.
- **Atalhos do editor.** No editor de legendas, Ctrl ou Cmd com F abre a busca, com H abre localizar e substituir, e com Z e Y desfaz e refaz. Veja o [Guia do editor de legendas](../subtitle-editor/pt-BR.md) para a lista completa.
- **Visualizações de texto completo.** As abas Original, Tradução e Comparar mostram cada fala por inteiro, então um leitor de tela consegue ler o arquivo todo, do começo ao fim.
- **Texto simples e selecionável.** Boa parte da interface é texto comum, fácil de selecionar, copiar e ouvir em voz alta. A documentação e as páginas informativas são pré-renderizadas e também funcionam sem JavaScript. O tradutor em si precisa de JavaScript e avisa quando ele não está disponível.
- **Idiomas da interface.** A interface está disponível em vários idiomas, e a lista continua crescendo. Cada página define o idioma e a direção do texto, e o layout usa estilos sensíveis à direção, de modo que idiomas escritos da direita para a esquerda, como árabe, persa, hebraico e urdu, aparecem espelhados corretamente.
- **Movimento e cor.** As animações são reduzidas quando o seu sistema pede menos movimento, e a aparência clara ou escura segue a configuração do sistema.
- **Erros claros.** Problemas com um arquivo ou uma tradução são explicados em linguagem simples, junto do que os causou, com uma sugestão do que fazer em seguida.

## Legendas como acessibilidade

A ferramenta gira em torno do trabalho com legendas, e algumas opções importam especialmente para a acessibilidade:

- **SDH e legendas para surdos e ensurdecidos.** Descrições de sons e identificações de quem fala ajudam quem não ouve o áudio, mas costumam confundir a tradução automática. A opção de removê-las vem ligada por padrão nos idiomas compatíveis. Se você depende dessas descrições, desative **Remover SDH (legendas para surdos e ensurdecidos)** antes de traduzir.
- **Saída bilíngue.** Mostrar o original e a tradução juntos ajuda quem está aprendendo idiomas e quem quer conferir a tradução com o diálogo.
- **Verificação de legibilidade.** O editor de legendas sinaliza linhas longas demais e velocidades de leitura rápidas demais, com limites que variam conforme o idioma, porque legenda difícil de ler também é um problema de acesso.
- **Tipografia correta.** Pontuação, espaçamento, quebra de linha e tratamento de texto bidirecional seguem as convenções de cada idioma, o que faz diferença para quem lê em escritas como a árabe ou a hebraica.

## Ambientes compatíveis

Desenvolvemos com HTML, CSS, JavaScript e WAI-ARIA padrão, e miramos as versões atuais dos principais navegadores de computador e celular: Chrome, Edge, Firefox e Safari. Tecnologias assistivas que seguem os padrões da web devem funcionar, incluindo leitores de tela, dispositivos de acionamento, controle por voz e as configurações de zoom ou tamanho de texto do navegador.

Alguns recursos opcionais, como o reconhecimento de nomes no dispositivo, dependem das capacidades do navegador. A ferramenta funciona plenamente sem eles.

## Limitações conhecidas

O site não foi auditado por terceiros, então não afirmamos estar em conformidade com as WCAG. Usamos as WCAG 2.2 nível AA como referência e trabalhamos para chegar lá. Estas são as áreas que sabemos que ainda precisam de trabalho:

- **Modos de alto contraste.** Ainda não criamos estilos específicos para o modo de cores forçadas do Windows nem para a preferência de contraste, então a aparência nesses modos depende do seu navegador.
- **Componentes de terceiros.** A verificação humana é fornecida pela Cloudflare, e a página de discussão incorpora o GitHub Discussions por meio do giscus. Não controlamos a acessibilidade deles, mas ajudamos com prazer se algum deles impedir você. A página de status do serviço é um site separado, com as próprias limitações.
- **Contribuições da comunidade.** A interface e os documentos são escritos por contribuidores da comunidade, e você é bem-vindo para ajudar a melhorá-los. Veja [Como contribuir](../contribute/pt-BR.md).
- **Tradução automática.** O resultado pode conter erros, e o tempo ou o estilo originais da legenda podem não servir para todos os players, então vale conferir rapidamente antes de usar. Se você notar algum problema, vamos adorar saber. [Feedback e sugestões](../feedback/pt-BR.md) explica como.

## Relatar uma barreira

Se algo na ferramenta for difícil ou impossível de usar, avise a gente, mesmo que você não tenha certeza de que isso conta como problema de acessibilidade.

- **Relato público:** abra uma [issue no GitHub](https://github.com/MontageSubs/subtitle-translator/issues) e descreva o que você estava tentando fazer, o que aconteceu e qual navegador e tecnologia assistiva usava.
- **Mensagem privada:** fale com um mantenedor por meio de [Entre na comunidade](../community/pt-BR.md) se preferir não publicar.
- **Pull requests:** correções são muito bem-vindas. Veja [Como contribuir](../contribute/pt-BR.md).

O projeto é mantido por voluntários. Lemos todos os relatos e damos atenção especial aos problemas de acessibilidade. Para outros bugs e ideias, veja [Feedback e sugestões](../feedback/pt-BR.md).
