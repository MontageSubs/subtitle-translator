# Política de Privacidade

Esta política de privacidade se aplica ao **Tradutor de legendas Montage**. Ela não é a política de privacidade geral da comunidade MontageSubs, mas seguimos os mesmos princípios fundamentais: **privacidade desde a concepção, abertura e transparência**.

## A filosofia de privacidade por trás desta ferramenta

Somos uma comunidade de legendas de código aberto movida pelo amor ao ofício. Esta ferramenta é mantida por colaboradores que dedicam voluntariamente seu tempo, suas habilidades e seus recursos, e existe para servir a todas as pessoas que gostam de legendas.

Tratamos a «privacidade desde a concepção» como premissa principal desta ferramenta: **sem contas, sem perfis de usuário e sem guardar o conteúdo das suas legendas**. Nosso objetivo é proteger a sua privacidade ao máximo, sem abrir mão de uma tradução de qualidade.

## Como tratamos os seus dados

### 1. Estado padrão: só tratamos o que a tradução exige

Nós nos comprometemos a oferecer a todas as pessoas o mais alto padrão de proteção da privacidade. **Exceto quando os mecanismos automáticos de proteção descritos abaixo sinalizarem atividade anômala, não deixaremos em nosso banco de dados nenhum registro associado a você.**

Na prática, isso significa:

- **Sem cadastro nem login**: o serviço dispensa cadastro e login. Não coletamos seu e-mail, seu nome nem informações semelhantes.
- **Sem perfis de usuário**: somos uma organização sem fins lucrativos e não temos nenhum interesse em montar perfis de usuário nem em analisar dados de comportamento para obter lucro.
- **Sem publicidade comercial**: qualquer forma de publicidade comercial traz riscos à privacidade. Não integramos nenhuma, eliminando na origem os riscos do rastreamento publicitário.
- **Sem cookies**: um cookie é um pequeno dado persistente guardado no navegador, normalmente usado para manter o login ou para rastrear pessoas entre sites. Nosso serviço de tradução não depende de cookies, porque nossos compromissos de acesso sem login, sem perfis e sem publicidade já os tornam desnecessários.
- **As legendas não são guardadas**: suas legendas passam pelo nosso servidor e são encaminhadas ao provedor de tradução. Elas **nunca são gravadas no nosso banco de dados**; assim que o processamento termina, são devolvidas a você. Sabemos apenas quantas traduções foram concluídas hoje, não o que foi traduzido.
- **O histórico de legendas é seu**: o seu histórico de traduções fica guardado exclusivamente no armazenamento local do seu navegador (por meio de IndexedDB e localStorage) e não é sincronizado com a nuvem nem com os nossos servidores. Você pode apagar esses registros quando quiser.

**Com esses compromissos, só passa pelo nosso servidor o mínimo de informação necessário:**

- **As legendas que você traduz**: não as guardamos. Nosso servidor as encaminha ao provedor de tradução e as devolve a você assim que o processamento termina.
- **Um identificador antiabuso**: ele só é gravado no banco de dados quando o sistema detecta atividade anômala, para ajudar a manter o serviço disponível (veja abaixo).

### 2. Proteção automática para manter o serviço disponível

Durante o uso normal, nosso banco de dados não guarda registros associados às suas visitas, ao seu endereço IP nem a qualquer outra informação que possa identificar você.

Somente quando o nosso sistema antiabuso detecta atividade anômala é que o servidor grava no banco de dados um **identificador antiabuso** associado ao tráfego suspeito. O identificador é mantido por no máximo 40 dias após a última atividade anômala e serve para aplicar os limites de uso necessários ou bloquear o tráfego automaticamente. Para reduzir ao mínimo os dados mantidos, o identificador é derivado do endereço IP e de uma sequência de caracteres; o banco de dados não guarda o endereço IP em texto simples. Mesmo que o banco de dados fosse invadido, seria muito difícil recuperar o seu endereço IP a partir do identificador. O identificador nunca é divulgado e é apagado automaticamente ao fim desse prazo.

Resumindo: enquanto o sistema antiabuso não marcar o seu acesso como anômalo, seus registros de acesso não serão guardados em nosso banco de dados.

### 3. Registros técnicos

O serviço de tradução roda em um Cloudflare Worker. Esta é a nossa política de registros:

- **Serviço de tradução**: por padrão, não registra o detalhe das requisições. Só ativamos temporariamente os registros de observabilidade para investigar um erro do sistema ou para conter um abuso malicioso que não dê para evitar de outra forma. Nesse período, os registros podem incluir metadados técnicos, como endereços IP e informações do navegador. Eles só podem ser acessados por mantenedores autorizados, não são divulgados e são desativados assim que o problema é resolvido.
- **Registros de tradução**: os registros gerados durante a tradução das legendas ficam guardados apenas no seu navegador, onde só você pode vê-los, e são mantidos temporariamente. Se um erro de tradução precisar ser investigado, podemos pedir que você compartilhe o registro correspondente. Como ele pode conter trechos das suas legendas, não temos acesso a ele por padrão. Só podemos pedir para vê-lo quando estivermos ajudando você a resolver um problema de tradução, e a decisão de compartilhar é sua.

## Como terceiros tratam os seus dados

Esta ferramenta roda nas plataformas a seguir ou usa os serviços de terceiros a seguir, cada um com seus próprios registros e políticas. Essas plataformas e serviços operam no mundo todo, então os dados podem ser transferidos para os Estados Unidos, o Reino Unido, a União Europeia e outras regiões.

### 1. Plataformas de infraestrutura

- **GitHub**: hospeda a página web e faz o deploy do código. [Política de privacidade](https://docs.github.com/pt/site-policy/privacy-policies/github-general-privacy-statement)
- **Cloudflare**: executa o relay de tradução; oferece detecção de abuso e limitação de uso, serviços de CDN para algumas partes da ferramenta, hospedagem de alguns arquivos estáticos, informações de status e verificação humana; e guarda em banco de dados, apenas, os identificadores antiabuso de acessos anômalos. Esses identificadores não são compartilhados com nenhuma outra plataforma. [Política de privacidade](https://www.cloudflare.com/privacypolicy/)
- **Turso**: guarda apenas a contagem de traduções e os tipos de erro, sem nenhuma informação pessoal.

### 2. Provedores de tradução

Usamos uma arquitetura de relay: o conteúdo das suas legendas é processado no seu navegador e no nosso servidor antes de ser encaminhado aos provedores. Eles recebem as requisições do nosso servidor, não o seu endereço IP. Encaminhamos aos provedores abaixo o texto a ser traduzido, o seu glossário, as notas de contexto e outras informações relacionadas. Também podemos encaminhar o tipo do seu navegador (User-Agent) para ajudar a garantir a disponibilidade do serviço.

- **Serviços compatíveis e suas políticas de privacidade**: [Google](https://policies.google.com/privacy), [DeepL](https://www.deepl.com/privacy), [Microsoft](https://www.microsoft.com/pt-br/privacy/privacystatement).
- **Aviso importante sobre riscos**: depois que o conteúdo das legendas chega a um provedor, o tratamento dele passa a seguir a política desse provedor. Alguns podem usar os dados enviados para melhorar ou treinar seus modelos. **Pedimos que você não envie legendas com informações pessoais sensíveis, segredos comerciais ou material muito privado**, porque, uma vez enviados, esses dados saem do nosso controle.

### 3. Fórum de discussão integrado

Usamos o [giscus](https://giscus.app/) no fórum de discussão da ferramenta. Segundo o site dele, o giscus é um projeto de código aberto que não rastreia usuários nem exibe anúncios, é gratuito e não precisa de banco de dados. O conteúdo das discussões fica no GitHub Discussions e está sujeito à política de privacidade do GitHub. O site giscus.app é hospedado na Vercel, então a Vercel também pode ser um dos provedores terceiros envolvidos quando você usa o fórum de discussão. Veja a [Política de Privacidade da Vercel](https://vercel.com/legal/privacy-policy).

### 4. Modelos locais no navegador

Para ajudar a melhorar a qualidade da tradução, usamos alguns modelos de código aberto que rodam localmente no seu navegador. O processamento dos modelos acontece no navegador e não envia dados para nenhum servidor. Para manter a qualidade e a estabilidade do serviço, ter sempre versões testadas e compatíveis disponíveis e reduzir o risco de rastreamento por terceiros, hospedamos os modelos em nosso próprio servidor de arquivos estáticos, que roda na Cloudflare.

Se o nosso servidor de arquivos estáticos estiver indisponível, o seu navegador pode se conectar diretamente aos provedores de origem para baixar ou atualizar modelos. Atualmente, são o [Hugging Face](https://huggingface.co/privacy) e o GitHub. Consulte as respectivas políticas de privacidade para mais detalhes.

## Seus direitos e a conformidade legal

- **Direito de acesso e exclusão**: como não criamos contas de usuário, não existe nenhum perfil pessoal. Se você acredita que o seu acesso foi sinalizado por engano como anômalo e que um «identificador antiabuso» foi gerado, pode informar o seu endereço IP pelos canais de contato abaixo, e nós o apagaremos imediatamente.
- **Controle dos dados locais**: você pode apagar a qualquer momento os registros de tradução guardados no seu dispositivo, pelas configurações do navegador ou pela página de histórico da ferramenta.
- **Proteção de menores**: este serviço não é direcionado a menores de 13 anos, nem à idade mínima mais alta exigida pela legislação local aplicável. Se um pai, mãe ou responsável descobrir que uma criança enviou informações pessoais, pedimos que entre em contato conosco o quanto antes pelos canais abaixo.
- **Sobre sinais de rastreamento**: como aplicamos o mais alto padrão de privacidade a todas as pessoas, o tempo todo, os sinais «Não rastrear» (DNT) e Global Privacy Control (GPC) não mudam o comportamento do serviço: para começo de conversa, não rastreamos você.

## Transparência

Confiança precisa poder ser verificada, e não apenas prometida. Fiéis ao nosso compromisso com a transparência, o [código-fonte](https://github.com/MontageSubs/subtitle-translator) desta ferramenta é totalmente aberto e é publicado diretamente pelo GitHub Actions. Você pode examinar o código para conferir como a privacidade foi projetada e ver que os nossos compromissos são de verdade.

## Contato

- **Relatar problemas**: abra uma [issue no GitHub](https://github.com/MontageSubs/subtitle-translator/issues).
- **Contato sobre privacidade**: para dúvidas gerais, abra uma issue no GitHub; para assuntos que envolvam informações sensíveis, como o seu endereço IP, envie uma mensagem privada a um mantenedor pelos chats da página [Entre na comunidade](../community/pt-BR.md). Ao fazer isso, você concorda que usemos essa informação para atender ao seu pedido, por exemplo, apagando o identificador correspondente.


**Por que não há um e-mail público?**  
Por ser um projeto de código aberto pequeno, mantido por voluntários, preferimos conversar direto nas plataformas da nossa comunidade. Assim evitamos spam e conseguimos encaminhar cada assunto à pessoa certa. Se um dia criarmos um e-mail da organização, esta seção será atualizada.

---

**Data de vigência:** 20 de novembro de 2026

**Histórico de versões:** [Ver histórico de revisões](https://github.com/MontageSubs/subtitle-translator/commits/main/docs/privacy/pt-BR.md)

**Versão de referência:** as versões que prevalecem desta política são os textos em inglês e em chinês. As traduções para qualquer outro idioma são fornecidas apenas para fins informativos.
