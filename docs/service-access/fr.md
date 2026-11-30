# Impossible de joindre le service ? C’est peut-être votre filtre DNS

Le back-end du Traducteur de sous-titres Montage fonctionne sur Cloudflare Workers. Nous utilisons le domaine gratuit de deuxième niveau `sub.qzz.io` comme point d’entrée du service, et des règles de pare-feu sur ce domaine le protègent des abus. Nous avons choisi un domaine gratuit parce que nous voulons garder les coûts les plus bas possible, afin que ce projet à but non lucratif puisse continuer à fonctionner le plus longtemps possible.

Certains filtres DNS, comme les listes auxquelles s’abonnent AdGuard ou Pi-hole, par exemple « HaGeZi's Badware Hoster Blocklist », considèrent `qzz.io` comme un domaine à risque. C’est compréhensible : n’importe qui peut y enregistrer un sous-domaine, et certains peuvent y héberger des contenus nuisibles. Nous n’hébergeons rien de tel, et notre code source est ouvert à qui veut le vérifier.

## Si l’on vous a envoyé ici

Vous avez très probablement été redirigé vers cette page parce que votre DNS bloque `sub.qzz.io`, le domaine que nous utilisons pour vous servir. Si vous le pouvez, ajoutez `sub.qzz.io` à votre liste d’autorisation. Inutile de débloquer tout `qzz.io` : nous n’utilisons les sous-domaines de personne d’autre, et nous ne pouvons pas nous porter garants de ce que d’autres y hébergent.

## Si vous n’utilisez pas de filtre DNS

Votre fournisseur d’accès ou un autre élément de votre connexion le bloque peut-être. [Rejoignez la communauté](../community/fr.md) et dites-nous ce que vous constatez. Les membres de la communauté vous aideront volontiers à comprendre ce qui se passe, et vos signalements nous aident aussi à mesurer l’ampleur du problème.

Nous sommes désolés de la gêne occasionnée et vous remercions de votre patience.
