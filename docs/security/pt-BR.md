# Guia de divulgação de segurança

O Tradutor de legendas Montage é um serviço público pensado para ser usado sem cadastro nem login, com a privacidade no centro. Como qualquer pessoa pode usá-lo, os recursos de que ele depende precisam ser protegidos para continuarem disponíveis de forma justa para todos. Fazemos isso com a nossa própria proteção contra abusos, que aplica verificações em camadas, e levamos a sua segurança a sério.

Agradecemos a todos que dedicam tempo a identificar possíveis vulnerabilidades e a comunicá-las com responsabilidade. O seu esforço nos ajuda a manter o serviço seguro e confiável para toda a comunidade.

Este guia explica que tipos de problema devem ser relatados, como divulgá-los em particular e o que esperar depois de enviar um relato.

## O que conta como problema de segurança

Um problema de segurança é uma vulnerabilidade que pode colocar os usuários ou o serviço em risco. Falhas na proteção contra abusos nos interessam especialmente, porque ela protege os recursos que todos compartilham. Alguns exemplos:

- Obter acesso não autorizado a sistemas internos.
- Contornar ou enfraquecer os limites de uso ou a proteção contra abusos, por exemplo para usar mais do que a sua parte justa do serviço.
- Fazer com que usuários legítimos sejam restringidos por engano.
- Usar requisições pequenas para consumir uma quantidade desproporcional de recursos compartilhados.
- Injetar scripts ou outro conteúdo malicioso em uma página, em uma prévia de legenda ou em um resultado de tradução (por exemplo, por cross-site scripting).
- Expor informações sensíveis, como chaves de API ou tokens de acesso.
- Explorar uma falha de lógica que possa ter consequências graves para a segurança.

Não tem certeza se algo se enquadra? Preferimos saber. Use o canal de relato privado descrito abaixo.

## Como relatar uma vulnerabilidade em particular

Não divulgue problemas de segurança pelo GitHub Issues, pelo GitHub Discussions nem por canais de chat públicos. Relatos públicos podem expor usuários e o serviço a riscos antes de existir uma correção.

Em vez disso, [entre na nossa comunidade](../community/pt-BR.md) e fale com um mantenedor principal ou administrador da comunidade por mensagem privada. É o jeito mais rápido de falar com a gente. Você não precisa compartilhar todos os detalhes de imediato. Uma mensagem curta avisando que você tem uma preocupação de segurança já basta para começar a conversa. Quando eles confirmarem que podem tratar do assunto em particular, você pode enviar o relato completo.

Se o chat não for uma opção para você, ou se preferir o GitHub, também pode usar o [relato privado de vulnerabilidades](https://github.com/MontageSubs/subtitle-translator/security/advisories/new). Mande também uma mensagem curta no chat, para que a gente perceba antes.

## O que incluir no seu relato

Para nos ajudar a entender e investigar o problema, inclua o máximo possível do que segue:

- **Uma descrição do problema:** o que você encontrou e por que acredita que isso representa um risco de segurança?
- **Passos para reproduzir:** inclua passos claros e os exemplos pertinentes. Se for preciso um arquivo de legenda ou uma requisição, use conteúdo criado por você, e não de outra pessoa.
- **Versão e ambiente afetados:** você encontra a versão atual clicando no número da versão no rodapé do app. Se possível, informe também o seu navegador e a versão dele.
- **Impacto potencial:** o que um invasor poderia fazer explorando o problema?
- **Preferência de crédito:** diga como você gostaria de ser creditado, ou se prefere permanecer anônimo.

Não se preocupe se não puder informar todos os detalhes. Tudo o que você puder compartilhar ajuda a investigação.

## O que acontece depois do relato

Como projeto mantido pela comunidade, não podemos garantir um prazo fixo de resposta. Faremos o possível para confirmar o recebimento, investigar o problema e trabalhar numa correção o mais rápido que pudermos.

Quando a correção estiver pronta, vamos publicá-la e avisar você. Também podemos entrar em contato se precisarmos de mais informações ou de esclarecimentos pelo caminho.

Enquanto isso, mantenha em sigilo a vulnerabilidade e quaisquer detalhes que permitam identificá-la ou reproduzi-la até que a correção seja publicada.

## Divulgação e crédito

Quando houver uma correção disponível, podemos publicar uma breve descrição da vulnerabilidade e de como ela foi resolvida.

Se você quiser ser creditado, teremos prazer em reconhecer a sua contribuição na divulgação. Só faremos isso com a sua permissão, e nunca publicaremos as suas informações pessoais sem o seu consentimento. O crédito também pode ser um lugar na nossa página de [Agradecimentos](../acknowledgements/pt-BR.md), de novo só se você quiser.

## Diretrizes para testes

Limite os seus testes ao necessário para verificar o problema. Pedimos que você evite qualquer ação que possa afetar outros usuários ou a estabilidade do serviço.

Em especial, por favor, não:

- Execute varreduras automatizadas nem envie grandes volumes de requisições ao serviço, pois isso pode esgotar os recursos compartilhados. Se testar a proteção contra abusos parecer exigir volume, descreva a sua abordagem e pergunte antes.
- Interrompa o serviço nem atrapalhe a capacidade de outros usuários de usá-lo.
- Use engenharia social contra mantenedores ou outros membros da comunidade.

Se você não tiver certeza de que um teste específico é apropriado, pergunte em particular antes de prosseguir.

## Versões compatíveis

As correções de segurança são lançadas para a versão mais recente do app web e do serviço. Não mantemos ativamente versões antigas, então confirme que você está na versão mais recente e verifique se o problema ainda existe antes de enviar um relato.

## Fora do escopo

Os problemas a seguir estão fora do escopo deste processo de divulgação:

- Vulnerabilidades em serviços de terceiros dos quais dependemos, incluindo provedores de hospedagem, mecanismos de tradução e plataformas da comunidade. Relate esses problemas diretamente aos respectivos provedores.
- Achados de ferramentas automáticas que não demonstrem um problema de segurança reproduzível nem um impacto significativo.
- Ataques de negação de serviço e outros ataques de grande volume em si. Uma fraqueza nas nossas proteções que um deles revele continua dentro do escopo.
- Engenharia social e ataques físicos.

---

## Obrigado

Segurança é uma responsabilidade compartilhada, e não conseguiríamos fazer isso sem as pessoas que se importam o bastante para ajudar.

Seja você alguém que encontrou uma vulnerabilidade, nos ajudou a investigar um problema ou simplesmente tirou um tempo para relatar algo que não parecia certo, agradecemos de verdade a sua contribuição.

Obrigado por ajudar a tornar o Tradutor de legendas Montage um lugar mais seguro e melhor para todos.