# Feedback e sugestões

Encontrou um bug ou tem uma ideia de melhoria? Conta pra gente.

<div align="center">

| [Relatar um bug](https://github.com/MontageSubs/subtitle-translator/issues/) | [Participar da discussão](https://github.com/MontageSubs/subtitle-translator/discussions/) |
| :---: | :---: |

</div>

As seções abaixo cobrem os problemas mais comuns e o que incluir ao relatá-los.

---

## Problemas de tradução

Os problemas de tradução costumam cair em duas categorias.

**1. A tradução não soa bem**

Frases truncadas ou esquisitas, escolhas de palavras imprecisas e erros gramaticais costumam depender do mecanismo de tradução e do contexto que ele recebe. Veja o que você pode tentar:

- **Glossário**: defina como determinados nomes e termos devem ser traduzidos para mantê-los consistentes no arquivo inteiro. Adaptamos o recurso para funcionar com diferentes mecanismos de tradução.
- **Detectar termos**: use o modelo integrado para extrair nomes automaticamente e montar um glossário nos idiomas compatíveis. Isso ajuda a manter os nomes dos personagens consistentes em todo o arquivo. (Obs.: nomes geralmente não mudam na tradução entre idiomas que usam o alfabeto latino, então esse recurso não está disponível para esses pares de idiomas.)
- **Contexto**: descreva a cena ou o assunto do diálogo para dar ao mecanismo de tradução alguma informação de fundo (por exemplo: «Esta é uma história sobre amor de mãe e um resgate. Rachel faz de tudo para salvar o filho»). Este campo serve para informações de contexto, não para dar instruções à IA. Evite pedidos como «faça a tradução soar mais natural».
- **Intervalo entre cenas (tradução por cena)**: os mecanismos de tradução podem perder detalhes anteriores ao processar textos longos. Para ajudar nisso, usamos a tradução por cena, que divide as legendas em trechos de acordo com a configuração Intervalo entre cenas (30 segundos por padrão). Em episódios com menos de 500 linhas de diálogo, reduzir o intervalo para 15 segundos costuma funcionar melhor. Você pode definir qualquer valor de 0 a 99.999 segundos. Com 0, cada linha de legenda é traduzida isoladamente, o que pode deixar a tradução menos coerente. Se o intervalo for grande demais, o mecanismo pode perder o foco, e isso também pode afetar a qualidade da tradução.
- **Troque de mecanismo** para ver se outro lida melhor com o idioma ou o estilo.

**2. Algo deu errado na tradução**

Se o texto original aparece na tradução, a pontuação está fora do lugar ou algumas linhas ficaram sem tradução, o problema pode estar no nosso código.

Antes de traduzir, juntamos linhas de legenda relacionadas em frases completas e, depois, dividimos o texto traduzido de volta nos trechos de legenda originais. Estruturas de frase e formatos de legenda diferentes podem, às vezes, causar problemas nesse processo.

Não guardamos arquivos de legenda nem conteúdo traduzido em nossos servidores, então vamos precisar do arquivo de legenda original para reproduzir o problema. Ao relatar um, inclua:

- O arquivo de legenda original.
- O idioma de destino e uma captura de tela das configurações da interface.
- O registro de tradução que aparece abaixo do botão de download.
- As linhas de legenda afetadas e o que você esperava ver no lugar.

**Uma observação sobre os registros de tradução:** a área de registro traz informações de diagnóstico da tarefa de tradução atual. Por privacidade, os registros vão direto do mecanismo de tradução para o seu navegador e não são visíveis para os desenvolvedores. Incluí-los no seu relato facilita muito a nossa investigação.

Os registros não são guardados de forma permanente. Eles se perdem se você atualizar a página ou iniciar uma nova tarefa, então lembre-se de copiar ou salvar o registro antes disso.

**Quando algum conteúdo fica sem tradução**

Se as suas legendas originais contêm vários idiomas, o mecanismo de tradução pode ter dificuldade para identificar o idioma de entrada. Com isso, ele pode pular parte do conteúdo.

Por exemplo, ao traduzir para o francês um diálogo que alterna entre inglês e espanhol, até a opção «Detectar automaticamente (online)» pode ter dificuldade para distinguir os dois idiomas. O mecanismo pode entender um idioma e ignorar o outro, deixando algumas linhas sem tradução.

Já tentamos várias abordagens para resolver isso, mas trocas frequentes de idioma ainda podem causar problemas. Reduzir o Intervalo entre cenas e usar «Detectar automaticamente (online)» ao mesmo tempo pode ajudar. Só tenha em mente que um intervalo baixo demais pode dificultar para o mecanismo acompanhar a conversa.

**Uma dica útil:** mecanismos projetados principalmente para o inglês costumam ter dificuldade com outros idiomas, mas os projetados para outros idiomas geralmente entendem inglês. Se as suas legendas misturam inglês com outro idioma (por exemplo, inglês e espanhol), tente definir o idioma de entrada como o outro idioma (por exemplo, espanhol). Assim, o mecanismo pode lidar melhor com os dois idiomas.

## Problemas de conexão com o serviço

Alguns usuários relataram que não conseguem acessar ou usar o serviço. Esses problemas geralmente se resumem a uma de duas causas:

A primeira são problemas de rede. Você pode ter erros de tempo esgotado ou não conseguir alcançar os nossos servidores. Fizemos o possível para reduzir o consumo de dados e os atrasos de conexão, mas as condições de rede em algumas regiões ainda podem causar problemas.

A segunda são bloqueadores de anúncios e filtros de DNS. Algumas dessas ferramentas podem bloquear por engano os subdomínios usados pelos nossos servidores de back-end, impedindo o serviço de funcionar.

Se você não consegue se conectar ao serviço, veja [Não consegue acessar o serviço? Pode ser o seu filtro de DNS](../service-access/pt-BR.md) para conferir os passos de solução de problemas.

## Interface e funcionalidades

Se algo não está funcionando como esperado ou um botão não responde, avise a gente.

A prévia de legendas é um pequeno [editor](../subtitle-editor/pt-BR.md) que roda no seu navegador e cuida em tempo real das conversões de formato e da compatibilidade das legendas. Antes de relatar um problema, confira se você está na versão mais recente: clique no número da versão no rodapé da página e aguarde alguns segundos pela verificação de atualização. O problema pode já ter sido corrigido numa versão mais nova. Se ele persistir, inclua o número da sua versão no relato.

## Vulnerabilidades de segurança

Se você descobrir uma vulnerabilidade de segurança ou uma falha de lógica grave, fale em particular com os desenvolvedores principais, em vez de publicar no GitHub Issues ou em canais públicos da comunidade. Assim temos a chance de investigar e corrigir o problema antes de os detalhes se tornarem públicos. Veja o nosso [Guia de divulgação de segurança](../security/pt-BR.md) para mais detalhes.

---

## Onde relatar

**GitHub Issues**

O [GitHub Issues](https://github.com/MontageSubs/subtitle-translator/issues/) é o nosso canal principal para relatos de bugs e para acompanhar as correções.

**Plataformas da comunidade**

Se você não tem conta no GitHub, também pode falar com a gente pelos chats da comunidade. Veja [Entre na comunidade](../community/pt-BR.md).

**GitHub Discussions**

Use o [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions/) para compartilhar experiências, trocar ideias e sugerir melhorias. Relatos de bugs vão nas Issues.

Se você pretende participar da comunidade, reserve um momento para ler o nosso [Código de Conduta](../code-of-conduct/pt-BR.md).

---

## Obrigado pela ajuda

Obrigado por reservar um tempo para relatar problemas e nos ajudar a melhorar o projeto.

Cada bug corrigido e cada feedback ajudam o projeto a seguir em frente. O trabalho não fica só nas costas dos mantenedores: quem relata problemas, compartilha experiências e dá ideias tem um papel em fazer desta ferramenta algo melhor. É isso que faz de um projeto de código aberto um esforço de toda a comunidade.
