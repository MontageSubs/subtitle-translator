# Não consegue acessar o serviço? Pode ser o seu filtro de DNS

O back-end do Tradutor de legendas Montage roda no Cloudflare Workers. Usamos o domínio gratuito de segundo nível `sub.qzz.io` como porta de entrada do serviço, e regras de firewall nesse domínio o protegem contra abusos. Escolhemos um domínio gratuito porque queremos manter os custos os mais baixos possíveis, para que este projeto sem fins lucrativos continue funcionando pelo maior tempo possível.

Alguns filtros de DNS, como listas assinadas pelo AdGuard ou pelo Pi-hole, por exemplo a «HaGeZi's Badware Hoster Blocklist», tratam o `qzz.io` como um domínio de risco. Isso é compreensível: qualquer pessoa pode registrar um subdomínio ali, e alguns podem hospedar conteúdo nocivo no seu. Nós não hospedamos nada disso, e o nosso código-fonte está aberto para quem quiser conferir.

## Se você foi mandado para cá

Provavelmente você chegou a esta página porque o seu DNS está bloqueando o `sub.qzz.io`, o domínio que usamos para atender você. Se puder, adicione o `sub.qzz.io` à sua lista de permissões. Não precisa liberar todo o `qzz.io`: não usamos subdomínios de mais ninguém e não podemos responder pelo que os outros hospedam ali.

## Se você não usa um filtro de DNS

Pode ser que o seu provedor de rede ou outra parte da sua conexão esteja bloqueando. [Entre na comunidade](../community/pt-BR.md) e conte para a gente o que você está vendo. O pessoal da comunidade vai ajudar com prazer a descobrir o que está acontecendo, e os seus relatos também nos ajudam a entender o tamanho do problema.

Sentimos muito pelo transtorno e agradecemos a sua paciência.
