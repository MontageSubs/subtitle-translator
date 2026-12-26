# Sobre o Tradutor de legendas Montage

O Tradutor de legendas Montage é um tradutor de legendas gratuito e de código aberto, desenvolvido e mantido pela comunidade MontageSubs. Ele traduz arquivos SRT, VTT e ASS entre mais de 200 idiomas e consegue ler as legendas direto de vídeos MKV. Não exige cadastro, não mostra anúncios e não rastreia ninguém.

## Quem somos

A MontageSubs é uma comunidade sem fins lucrativos de apaixonados por cinema e séries, legendistas e desenvolvedores. A gente se importa com os detalhes da legendagem: a qualidade da tradução, a sincronia certinha e uma diagramação profissional.

Nossa comunidade também tem seu próprio grupo de fansub, o MontageSubs, que faz as legendas totalmente à mão. É um trabalho minucioso e demorado: um único título pode levar semanas. Por isso, muitos filmes e séries nunca chegam a ganhar uma legenda de fã, e quem quer assistir precisa esperar ou se contentar com uma tradução automática de baixa qualidade.

## Por que criamos um tradutor de legendas

Queríamos oferecer algo no meio do caminho: uma ferramenta rápida e simples que desse a qualquer pessoa uma tradução legível e bem estruturada, sem configuração complicada e sem paywall.

A ferramenta nasceu como um conjunto de scripts internos que preparavam rascunhos de tradução para os nossos próprios legendistas. Como surgiu do trabalho real de legendar, ela traz recursos de que quem faz legenda realmente precisa, como ler legendas de arquivos de vídeo, lidar com legendas para surdos e ensurdecidos e checar a velocidade de leitura. Depois a refinamos e abrimos para o público.

## Como funciona a nossa tradução de legendas

A maioria das ferramentas de tradução manda as legendas para o mecanismo de tradução linha por linha. Isso tira o contexto, e frases que se espalham por várias legendas são traduzidas em pedaços, o que costuma gerar diálogos pouco naturais, terminologia inconsistente e construções erradas.

O nosso sistema primeiro junta as legendas relacionadas em frases completas e as agrupa por cena. Cada cena é então enviada ao mecanismo de tradução como um texto contínuo, sem marcações de tempo nem formatação, para que o mecanismo considere a conversa inteira.

A parte mais difícil é devolver a tradução para a linha do tempo original: dividir as frases traduzidas de volta nas legendas de origem, com os respectivos tempos. Isso é especialmente complexo em idiomas sem limites claros entre as palavras, como o chinês e o japonês, e dedicamos boa parte do desenvolvimento a isso para que a sincronia e a estrutura permaneçam intactas em qualquer combinação de idiomas.

## Recursos para o trabalho com legendas

- **Tradução por cena.** O mecanismo recebe cenas inteiras, e não linhas isoladas. Um controle deslizante define o quanto as cenas são subdivididas, para você ajustar de acordo com o tipo de conteúdo que está traduzindo.
- **Glossário obrigatório.** Os nomes e termos que você definir são aplicados de forma consistente em toda a tradução, inclusive em mecanismos que não aceitam glossários.
- **Detecção de nomes no seu dispositivo.** Em pares de idiomas em que os nomes são escritos de forma diferente, como do inglês para o japonês, um modelo pequeno que roda no seu navegador identifica os nomes e prepara um glossário para você revisar.
- **Restauração de tempos e reparo automático.** As frases traduzidas são realinhadas às legendas originais, e os erros introduzidos pelo mecanismo, como trechos faltando ou danificados, são detectados e corrigidos automaticamente.
- **Ferramentas específicas para legendas.** Leia legendas direto de vídeos MKV, remova anotações SDH, mantenha as letras de músicas no idioma original e exporte legendas bilíngues ou arquivos ASS com estilos.
- **Revisão integrada.** Um editor de legendas offline, com visualização comparativa lado a lado, aponta traduções faltando, texto original que sobrou, linhas longas demais e velocidade de leitura excessiva. Veja o [Guia do editor de legendas](../subtitle-editor/pt-BR.md).
- **Dados locais.** O histórico de traduções e os modelos baixados ficam guardados no seu navegador, e a interface está disponível em vários idiomas.

Para saber mais sobre a tecnologia por trás desses recursos, veja [Mecanismos de tradução e suporte a modelos](../model-access/pt-BR.md).

## Suporte a idiomas e por que usamos NMT

A ferramenta oferece suporte a mais de 200 idiomas. Cobertura ampla não quer dizer qualidade igual em todos os pares de idiomas, e ainda há casos a melhorar. Continuamos aprimorando os resultados com o feedback da comunidade.

Muita gente pergunta por que não usamos uma IA baseada em modelo de linguagem grande (LLM). Em geral, os LLMs traduzem melhor, mas um arquivo de legenda típico tem cerca de 1.500 linhas, e processar esse volume para cada usuário sairia caro demais para um serviço comunitário gratuito, em troca de um ganho de qualidade que não justifica o gasto.

Por isso escolhemos a tradução automática neural (NMT) e investimos pesado no processamento em torno dela. Os mecanismos de NMT atuais já absorveram muitos dos pontos fortes dos LLMs (IA), com respostas rápidas e baixo custo, e reduziram bastante a rigidez da tradução automática tradicional. O ponto fraco está no jeito como as legendas costumam ser tratadas: os serviços tradicionais de legendas com tradução automática trabalham sem contexto, muitas vezes linha por linha, e o texto com frequência erra o sentido. Resolvemos isso com a tradução por cena, apoiada pelo glossário obrigatório, pela detecção de nomes, pela restauração de tempos e pelo reparo automático. Esse trabalho é a maior parte do código deste projeto e nos permite levar a qualidade da NMT até onde ela consegue chegar. Se o custo dos LLMs cair o bastante, teremos prazer em oferecer suporte a eles, e ofertas de créditos de API ou de outros recursos são bem-vindas. Veja os detalhes em [Como contribuir](../contribute/pt-BR.md).

## Privacidade e transparência

A ferramenta não exige conta, não exibe anúncios e não cria perfis nem rastreia quem a usa. Não usamos cookies. As legendas passam pelo nosso servidor só para chegar ao mecanismo de tradução e nunca são guardadas.

O código-fonte é totalmente aberto e o site é publicado direto pelo GitHub Actions, então qualquer pessoa pode conferir como ele funciona. Para mais detalhes, veja a [Política de Privacidade](../privacy/pt-BR.md).

## Limitações e disponibilidade do serviço

Este projeto é mantido por voluntários no tempo livre. A gente trabalha para manter o serviço estável, mas, por ser um esforço sem fins lucrativos, não consegue garantir que ele esteja sempre no ar. Manutenção, mudanças nos provedores de origem ou pouca disponibilidade dos mantenedores podem causar interrupções temporárias, e agradecemos a sua compreensão. Os [Termos de Uso](../terms/pt-BR.md) trazem os detalhes.

Também é importante deixar claro que a ferramenta não substitui o ofício de um tradutor profissional. O objetivo dela é levar uma boa tradução de legendas ao maior número possível de pessoas, entregando em segundos um arquivo de legenda completo, bem estruturado e razoavelmente fiel. A tradução automática ainda pode errar, e diagramações ASS mais complexas podem precisar de ajuste manual, então revise o resultado antes de publicá-lo.

## Participe

O Tradutor de legendas Montage é um projeto comunitário, e toda forma de ajuda é bem-vinda: código, relatos de bugs, ideias, tradução da interface, trabalho na comunidade, créditos de API ou simplesmente indicar a ferramenta para outras pessoas.

- **Código-fonte:** [repositório no GitHub](https://github.com/MontageSubs/subtitle-translator)
- **Comunidade:** [Entre na comunidade](../community/pt-BR.md)
- **Formas de ajudar:** [Como contribuir](../contribute/pt-BR.md)
- **Regras da comunidade:** [Código de Conduta](../code-of-conduct/pt-BR.md)
- **Acessibilidade:** [Declaração de acessibilidade](../accessibility/pt-BR.md)
- **Segurança:** [Guia de divulgação de segurança](../security/pt-BR.md)

---

<div align="center">

Rodando na base do amor ❤️ Comunidade MontageSubs

</div>
