# Guia do editor de legendas

Depois que uma tradução termina, você pode abrir o editor de legendas integrado para ler o resultado linha por linha, corrigir o que soar estranho e ajustar onde cada linha aparece na tela. Depois que a página carrega, ele funciona offline: a edição acontece no seu navegador, e nada do que você digita no editor é enviado para lugar nenhum.

Este guia percorre cada parte do editor, incluindo os atalhos de teclado e algumas coisas que ele não faz.

## Abrindo o editor

Escolha **Pré-visualizar e editar** em um arquivo concluído. O editor abre em uma janela sobre a página. Use **Maximizar** se quiser mais espaço; a janela lembra o tamanho pelo resto da sua visita. **Fechar** a fecha e, se houver alterações ainda não aplicadas, você será convidado a confirmar antes.

As suas edições só chegam ao download quando você escolhe **Aplicar alterações**. O botão fica desativado até que algo mude. Depois de aplicar, as abas **Original** e **Tradução** são atualizadas, e a nota «Editado em» ao lado do botão mostra quando você aplicou pela última vez.

## As abas em resumo

As abas no topo da janela são **Editor**, **Glossário**, **Contexto**, **Original**, **Tradução** e **Comparar**. É no Editor que acontece a maior parte do trabalho. As outras são tratadas nas seções abaixo.

## Lendo a aba Editor

Cada linha de legenda é um cartão. O topo de cada cartão mostra o número da linha e o tempo dela, por exemplo `#12 · 00:01:02,345 → 00:01:04,100`. Abaixo ficam o texto original, que é somente leitura, e a tradução, que você pode editar. Uma linha sem tradução mostra o texto provisório **Sem tradução**.

Os cartões são agrupados em cenas, com divisores chamados **Cena 1**, **Cena 2** e assim por diante. São os mesmos grupos de cenas que o tradutor usou para manter o contexto junto, então servem de guia para saber onde uma conversa termina e a seguinte começa.

Para editar, clique no texto da tradução e digite. Colar sempre insere texto simples. Pressione Enter para quebrar a linha e Esc ou Ctrl+Enter para terminar. Se você chegar a um cartão com a tecla Tab, pressione Enter para começar a editá-lo.

## Destaques e marcadores

Uma faixa colorida corre pela borda inicial de cada cartão, e alguns outros sinais mostram o que está acontecendo:

- **Faixa na cor de destaque:** você editou esta linha desde que a tradução foi produzida.
- **Faixa e tom vermelhos:** a linha está sem tradução, ou o texto original pode ter sobrado nela.
- **Faixa e tom laranja:** a linha é longa demais, ou a velocidade de leitura é rápida demais. Em alguns layouts bilíngues, os avisos de linha longa usam um tom mais claro.
- **Tom claro com o trecho encontrado marcado:** a linha corresponde à sua busca. A ocorrência atual recebe um tom mais forte e uma faixa de destaque.
- **Contorno tracejado:** a linha está selecionada para uma alteração em lote.
- **Barra fina de marcadores ao lado da lista:** um mapa do arquivo todo. Os marcadores mostram as ocorrências da busca e os tipos de problema que você ativou, e clicar em um deles leva direto àquela linha.

O vermelho e o laranja só aparecem para os tipos de problema que você ativou, como descrito a seguir.

## Verificação de problemas

Quando o editor encontra problemas, uma fileira de botões aparece acima da lista, cada um com uma contagem: **Sem tradução**, **Pode ter sobrado texto original**, **Linha longa demais** e **Velocidade de leitura (CPS)**. CPS significa caracteres por segundo, então um número maior deixa menos tempo para ler. Os limites dependem do idioma de destino.

Clique em um botão para destacar essas linhas e mostrar os números delas como pequenas etiquetas em que você pode clicar para ir a cada uma. Clique de novo para desativar. As edições são verificadas de novo enquanto você digita, então uma linha deixa de ser sinalizada assim que você a corrige. Se **Mostrar só os resultados** estiver ativado e a caixa de busca estiver vazia, ativar um tipo de problema reduz a lista só a essas linhas.

## Busca

A caixa de busca procura tanto no original quanto na tradução, sem diferenciar maiúsculas de minúsculas. Ao lado da caixa, uma seta abre **Mais ferramentas de busca**: a contagem de ocorrências (como 3/12), **Mostrar só os resultados**, **Ocorrência anterior** e **Próxima ocorrência**, **Desfazer** e **Refazer**, e **Localizar e substituir**.

Você pode buscar de três jeitos:

- **Texto:** digite qualquer palavra ou frase. As ocorrências são marcadas dentro dos cartões.
- **Tempo:** digite um carimbo de tempo como `01:02:03`, `1:02` ou `90s`, ou um intervalo como `00:10-00:20`. Você vai parar na linha exibida naquele momento, ou na mais próxima.
- **Número da linha:** digite `#42` para achar a linha 42.

Com **Mostrar só os resultados** desativado, todas as linhas ficam no lugar, as ocorrências são destacadas e a lista rola até a primeira. Ative e a lista encolhe, mostrando apenas as linhas correspondentes. É o jeito mais fácil de lidar com um padrão, por exemplo todas as linhas que contêm uma nota musical. A escolha é lembrada até você recarregar a página.

Use **Próxima ocorrência** e **Ocorrência anterior**, ou os atalhos abaixo, para percorrer os resultados.

## Localizar e substituir

Escolha **Localizar e substituir** ou pressione Ctrl+H para mostrar uma segunda fileira com um campo **Substituir por**. **Substituir** altera a ocorrência atual, e **Substituir tudo** altera todas.

A substituição só mexe nas traduções, nunca no texto original, e exige o texto exato que você digitou, inclusive maiúsculas e minúsculas. Depois de cada execução, uma mensagem curta informa quantas linhas mudaram e quantas foram puladas porque a ocorrência está no original. Uma substituição completa conta como um único passo para desfazer.

## Desfazer e refazer

**Desfazer** e **Refazer** percorrem as suas edições, substituições e mudanças de posição. Tudo o que você digita em um cartão durante uma mesma sessão de edição conta como um passo. O histórico dura até você fechar o editor e não inclui as alterações das abas Contexto e Glossário.

## Atalhos de teclado

No macOS, use Cmd no lugar de Ctrl. Os atalhos funcionam na aba Editor enquanto o editor é a janela de cima.

| Atalho | O que faz |
| --- | --- |
| Ctrl+F | Foca a caixa de busca |
| Ctrl+H | Abre Localizar e substituir |
| Enter ou ↓ na caixa de busca | Vai para a próxima ocorrência |
| Shift+Enter ou ↑ na caixa de busca | Vai para a ocorrência anterior |
| Ctrl+Z | Desfazer |
| Ctrl+Y ou Ctrl+Shift+Z | Refazer |
| Enter em um cartão focado | Começa a editar |
| Enter durante a edição | Insere uma quebra de linha |
| Esc ou Ctrl+Enter durante a edição | Termina a edição |
| Shift+clique em um cartão | Seleciona um intervalo de linhas |
| Esc | Fecha a fileira de substituição ou, se ela já estiver fechada, fecha a janela |

Enquanto o cursor está no campo de busca ou de substituição, Ctrl+Z e Ctrl+Y agem sobre o texto desse campo, e não sobre as suas edições de legenda.

## Selecionando várias linhas

Clique em uma parte vazia de um cartão, longe do texto, para selecioná-lo. Clique de novo para desmarcar. Segure Shift e clique em outro cartão para selecionar todas as linhas entre os dois. Linhas bloqueadas são puladas.

A seleção acompanha o que a lista está mostrando. Se você busca com **Mostrar só os resultados** ativado, pode selecionar a primeira e a última ocorrência e pegar todas as linhas correspondentes de uma vez.

A seleção em lote serve para mudar a posição de várias linhas de uma só vez. Veja a próxima seção.

## Mudando a posição da legenda

Cada cartão tem um pequeno ícone de posição no lado final do cabeçalho. Ele fica destacado quando a linha difere da posição padrão. Clique nele e abre uma janela chamada **Posição da legenda** com uma grade de nove posições, do canto superior esquerdo ao inferior direito. Escolha uma e a linha se move.

Para mover várias linhas juntas, selecione-as primeiro como descrito acima e clique no ícone de posição de qualquer linha selecionada. A janela passa a mostrar no título o número de linhas, e a sua escolha vale para todas. Músicas e textos na tela são os motivos habituais para isso.

As posições são gravadas no arquivo como alinhamento ASS, configurações de cue do WebVTT ou tags SRT. A fidelidade com que um player as respeita varia, principalmente no SRT.

## O crédito «Apoiar este projeto»

Se **Apoiar este projeto** estiver ativado, um breve crédito é adicionado depois da última linha de legenda, exibido por alguns segundos. No editor, ele aparece como o cartão final, com o rótulo **Original mantido**. Não dá para editá-lo nem movê-lo, e ele não faz parte da tradução. É gerado a partir de uma configuração, e não das suas legendas.

Para removê-lo, feche o editor, abra **Saída** no tradutor, expanda **Mais opções** e desative **Apoiar este projeto**. Na próxima vez que abrir o editor, o cartão terá sumido. Ele vem ativado por padrão porque é um dos jeitos de as pessoas descobrirem a ferramenta. [Como contribuir](../contribute/pt-BR.md#support-this-project) explica a ideia e por que ficaríamos gratos se você o mantivesse ativado.

## Contexto e glossário

Estas duas abas guardam as mesmas configurações que você pode definir antes de traduzir. **Glossário** é uma lista de termos com a tradução que você quer para cada um. **Contexto** é uma breve nota de fundo, com contador de caracteres, que ajuda o mecanismo a entender a história. **Importar do histórico** copia a nota de um trabalho anterior. Alguns mecanismos não aceitam contexto e, nesse caso, a aba fica bloqueada.

Escolha **Aplicar alterações** para salvá-los. Eles passam a valer na próxima vez que este arquivo for traduzido e não alteram as linhas que você vê agora.

## Original, Tradução e Comparar

**Original** mostra o arquivo de legenda de origem como texto, e **Tradução** mostra o arquivo traduzido exatamente como será baixado. Ambas têm um botão **Baixar**. A aba Tradução só muda depois que você escolhe **Aplicar alterações**.

**Comparar** coloca os dois arquivos lado a lado, alinhados linha a linha, com os nomes dos idiomas embaixo. A rolagem horizontal é sincronizada entre os dois lados. É somente leitura, então é ideal para uma conferência final do arquivo de verdade.

## Limitações

- O texto original não pode ser editado. Só as traduções são editáveis.
- A linha de crédito é bloqueada, como descrito acima.
- Com o layout **Divididas**, a grade de posições só oferece posições para a tradução, que são a linha dela própria e a linha do meio. A área ocupada pelo outro idioma é fixa, então você não pode mudar a posição do outro idioma. Além disso, Divididas só vale para a saída bilíngue, e o SRT volta para Empilhadas.
- O histórico de desfazer se perde quando você fecha o editor, e as alterações de Contexto e Glossário não entram nele.
- Buscar por tempo ou por número da linha seleciona linhas, mas não destaca texto.

## Idiomas da direita para a esquerda

Nos idiomas de interface da direita para a esquerda, o editor inteiro é espelhado. As abas, as ferramentas de busca, a faixa de cada cartão e o ícone de posição trocam de lado, e os ícones de desfazer e refazer invertem a direção. É por isso que este guia fala em início e fim das coisas, e não em esquerda e direita. O texto da legenda em cada cartão segue a direção do próprio idioma.

## Relatando problemas

O link **Como usar** no rodapé da janela do editor leva a esta página. Se algo no editor não se comportar como descrito aqui, queremos saber, e [Feedback e sugestões](../feedback/pt-BR.md) explica como enviar um relato.

Ajuda se você informar o número da linha (como `#12`), o que fez logo antes e o número da versão exibido no rodapé da página. Para o lado de acesso e de teclado do editor, veja a [Declaração de acessibilidade](../accessibility/pt-BR.md).
