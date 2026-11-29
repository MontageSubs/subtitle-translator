# Politique de confidentialité

Cette politique de confidentialité s’applique au **Traducteur de sous-titres Montage**. Elle ne constitue pas la politique de confidentialité générale de la communauté MontageSubs, mais nous y suivons les mêmes principes fondamentaux : **la protection de la vie privée dès la conception, l’ouverture et la transparence**.

## La philosophie de confidentialité de cet outil

Nous sommes une communauté de sous-titrage open source animée par la passion. Cet outil est maintenu par des contributeurs qui donnent bénévolement leur temps, leurs compétences et leurs ressources, et il existe pour servir toutes les personnes qui aiment les sous-titres.

Nous faisons de la « protection de la vie privée dès la conception » la première règle de cet outil : **pas de compte, pas de profilage des utilisateurs, aucune conservation du contenu de vos sous-titres**. Notre but est de protéger votre vie privée autant que possible tout en offrant une traduction de qualité.

## Comment nous traitons vos données

### 1. Par défaut : nous ne traitons que ce que la traduction exige

Nous nous engageons à offrir à chacun le plus haut niveau de protection de la vie privée. **Sauf lorsque les mécanismes de protection automatiques décrits plus bas signalent une activité anormale, nous ne laisserons aucune trace associée à vous dans notre base de données.**

Concrètement, cela signifie :

- **Ni inscription ni connexion** : le service ne demande ni inscription ni connexion. Nous ne collectons ni votre adresse e-mail, ni votre nom, ni aucune information du même ordre.
- **Pas de profilage** : nous sommes une organisation à but non lucratif et n’avons aucun intérêt à constituer des profils d’utilisateurs ni à analyser des données de comportement à des fins lucratives.
- **Pas de publicité commerciale** : toute forme de publicité commerciale fait courir un risque à la vie privée. Nous n’en intégrons aucune, ce qui supprime à la source les risques liés au pistage publicitaire.
- **Pas de cookies** : un cookie est une petite donnée persistante stockée dans votre navigateur, souvent utilisée pour maintenir une connexion ou pour pister les internautes d’un site à l’autre. Notre service de traduction ne s’appuie pas sur les cookies, car nos engagements (accès sans connexion, pas de profilage, pas de publicité) les rendent déjà inutiles.
- **Les sous-titres ne sont pas conservés** : vos sous-titres transitent par notre serveur et sont transmis au fournisseur de traduction. Ils ne sont **jamais écrits dans notre base de données** ; une fois le traitement terminé, ils vous sont renvoyés. Nous savons seulement combien de traductions ont été effectuées aujourd’hui, pas ce qui a été traduit.
- **Votre historique de sous-titres vous appartient** : l’historique de vos traductions est stocké uniquement dans le stockage local de votre navigateur (via IndexedDB et localStorage) et n’est synchronisé ni avec le cloud ni avec nos serveurs. Vous pouvez effacer ces enregistrements à tout moment.

**Avec ces engagements, seul le strict minimum d’informations nécessaires transite par notre serveur :**

- **Les sous-titres que vous traduisez** : nous ne les conservons pas. Notre serveur les transmet au fournisseur de traduction et vous les renvoie dès la fin du traitement.
- **Un identifiant anti-abus** : il n’est enregistré dans la base de données que lorsque le système détecte une activité anormale, afin de contribuer à la disponibilité du service (voir ci-dessous).

### 2. Une protection automatique pour garder le service disponible

Lors d’une utilisation normale, notre base de données ne conserve aucun enregistrement associé à vos visites, à votre adresse IP ou à toute autre information susceptible de vous identifier.

C’est uniquement lorsque notre système anti-abus détecte une activité anormale que le serveur enregistre dans la base de données un **identifiant anti-abus** associé au trafic suspect. Cet identifiant est conservé au maximum 40 jours après la dernière activité anormale et sert à appliquer les limitations de débit nécessaires ou à bloquer automatiquement le trafic. Pour réduire au minimum les données conservées, l’identifiant est dérivé de l’adresse IP et d’une chaîne de caractères ; la base de données ne stocke pas l’adresse IP en clair. Même en cas de fuite de la base de données, il serait très difficile de retrouver votre adresse IP à partir de l’identifiant. Il n’est jamais rendu public et est supprimé automatiquement à l’issue de ce délai.

En résumé, tant que le système anti-abus ne signale pas votre visite comme anormale, vos données d’accès ne sont pas enregistrées dans notre base de données.

### 3. Journalisation technique

Le service de traduction fonctionne sur un Cloudflare Worker. Voici sa politique de journalisation :

- **Service de traduction** : par défaut, il n’enregistre pas le détail des requêtes. Nous n’activons temporairement la journalisation d’observabilité que pour diagnostiquer une erreur système ou répondre à un abus malveillant impossible à contrer autrement. Pendant cette période, les journaux peuvent contenir des métadonnées techniques comme les adresses IP et des informations sur le navigateur. Ils ne sont accessibles qu’aux mainteneurs autorisés, ne sont pas divulgués et sont désactivés dès que le problème est résolu.
- **Journaux de traduction** : les journaux générés pendant la traduction des sous-titres sont stockés uniquement dans votre navigateur, où vous seul pouvez les consulter, et sont conservés temporairement. Si une erreur de traduction doit être examinée, nous pouvons vous demander de partager le journal concerné. Comme il peut contenir du texte de vos sous-titres, nous n’y avons pas accès par défaut. Nous ne pouvons demander à le consulter que pour vous aider à résoudre un problème de traduction, et c’est à vous de décider de le partager ou non.

## Comment des tiers traitent vos données

Cet outil fonctionne sur les plateformes suivantes ou utilise les services tiers suivants, chacun avec ses propres journaux et ses propres politiques. Ces plateformes et services opèrent dans le monde entier ; vos données peuvent donc être transférées vers les États-Unis, le Royaume-Uni, l’Union européenne et d’autres régions.

### 1. Plateformes d’infrastructure

- **GitHub** : héberge la page web et déploie le code. [Politique de confidentialité](https://docs.github.com/fr/site-policy/privacy-policies/github-general-privacy-statement)
- **Cloudflare** : exécute le relais de traduction ; assure la détection des abus et la limitation de débit, les services de CDN pour certaines parties de l’outil, l’hébergement de certains fichiers statiques, les informations d’état et la vérification humaine ; et stocke dans une base de données, uniquement, les identifiants anti-abus des accès anormaux. Ces identifiants ne sont partagés avec aucune autre plateforme. [Politique de confidentialité](https://www.cloudflare.com/privacypolicy/)
- **Turso** : ne stocke que le nombre de traductions et les types d’erreurs, sans aucune donnée personnelle.

### 2. Fournisseurs de traduction

Nous utilisons une architecture à relais : le contenu de vos sous-titres est traité dans votre navigateur puis sur notre serveur avant d’être transmis aux fournisseurs. Ceux-ci reçoivent les requêtes de notre serveur, pas votre adresse IP. Nous transmettons aux fournisseurs ci-dessous le texte à traduire, votre glossaire, vos notes de contexte et d’autres informations associées. Nous pouvons aussi transmettre le type de votre navigateur (User-Agent) afin de contribuer à la disponibilité du service.

- **Services pris en charge et leurs politiques de confidentialité** : [Google](https://policies.google.com/privacy), [DeepL](https://www.deepl.com/privacy), [Microsoft](https://www.microsoft.com/fr-fr/privacy/privacystatement).
- **Avertissement important sur les risques** : dès que le contenu des sous-titres est remis à un fournisseur, son traitement relève de la politique propre à ce fournisseur. Certains peuvent utiliser les données soumises pour améliorer ou entraîner leurs modèles. **Veuillez ne pas soumettre de sous-titres contenant des informations personnelles sensibles, des secrets commerciaux ou des contenus très privés**, car une fois envoyées, ces données échappent à notre contrôle.

### 3. Forum de discussion intégré

Nous utilisons [giscus](https://giscus.app/) pour le forum de discussion de l’outil. D’après son site web, giscus est un projet open source qui ne piste pas les utilisateurs et n’affiche pas de publicité, qui est gratuit et qui n’a pas besoin de base de données. Le contenu des discussions est stocké dans GitHub Discussions et soumis à la politique de confidentialité de GitHub. Le site giscus.app est hébergé chez Vercel ; Vercel peut donc aussi être l’un des prestataires tiers concernés lorsque vous utilisez le forum. Consultez la [politique de confidentialité de Vercel](https://vercel.com/legal/privacy-policy).

### 4. Modèles locaux dans le navigateur

Pour contribuer à améliorer la qualité de la traduction, nous utilisons quelques modèles open source qui s’exécutent localement dans votre navigateur. Le traitement par ces modèles a lieu dans votre navigateur et n’envoie aucune donnée à un serveur. Afin de préserver la qualité et la stabilité du service, de garder à disposition des versions testées et compatibles et de réduire le risque de pistage par des tiers, nous hébergeons les modèles sur notre propre serveur de fichiers statiques, qui fonctionne sur Cloudflare.

Si notre serveur de fichiers statiques est indisponible, votre navigateur peut se connecter directement aux fournisseurs d’origine pour télécharger ou mettre à jour des modèles. Il s’agit actuellement de [Hugging Face](https://huggingface.co/privacy) et de GitHub. Consultez leurs politiques de confidentialité respectives pour plus de détails.

## Vos droits et la conformité légale

- **Droit d’accès et de suppression** : comme nous ne créons pas de comptes utilisateur, il n’existe aucun profil personnel. Si vous pensez que votre accès a été signalé à tort comme anormal et qu’un « identifiant anti-abus » a été généré, vous pouvez nous communiquer votre adresse IP par les moyens de contact ci-dessous, et nous le supprimerons immédiatement.
- **Maîtrise des données locales** : vous pouvez supprimer à tout moment les enregistrements de traduction stockés localement, depuis les paramètres de votre navigateur ou depuis la page d’historique de l’outil.
- **Protection des mineurs** : ce service ne s’adresse pas aux enfants de moins de 13 ans, ni à ceux en dessous de l’âge supérieur exigé par la législation locale applicable. Si un parent ou un tuteur découvre qu’un enfant a transmis des informations personnelles, nous le prions de nous contacter rapidement par les moyens indiqués ci-dessous.
- **À propos des signaux de suivi** : comme nous appliquons à tous, en permanence, le plus haut niveau de confidentialité, les signaux « Do Not Track » (DNT) et Global Privacy Control (GPC) ne modifient pas le comportement du service : nous ne vous pistons de toute façon pas.

## Transparence

La confiance doit pouvoir se vérifier, pas seulement se promettre. Fidèle à notre engagement de transparence, le [code source](https://github.com/MontageSubs/subtitle-translator) de cet outil est entièrement ouvert et déployé directement via GitHub Actions. Vous pouvez le consulter pour vérifier comment la confidentialité a été pensée et constater que nos engagements sont réels.

## Contact

- **Signaler un problème :** consultez [Retours et suggestions](../feedback/fr.md) pour savoir comment et où le faire.
- **Contact pour la confidentialité** : pour une question d’ordre général, ouvrez un ticket GitHub ; pour tout sujet touchant à des informations sensibles comme votre adresse IP, écrivez en message privé à un mainteneur via les messageries de la page [Rejoindre la communauté](../community/fr.md). Ce faisant, vous consentez à ce que nous utilisions ces informations pour traiter votre demande, par exemple pour supprimer l’identifiant correspondant.


**Pourquoi n’y a-t-il pas d’adresse e-mail publique ?**  
Étant un petit projet open source maintenu par des bénévoles, nous préférons échanger directement au sein de nos plateformes communautaires. Cela évite le spam et permet d’orienter efficacement chaque sujet vers la bonne personne. Si nous créons un jour une adresse e-mail pour l’organisation, cette section sera mise à jour.

---

**Date d’entrée en vigueur :** 20 novembre 2026

**Historique des versions :** [Consulter l’historique des révisions](https://github.com/MontageSubs/subtitle-translator/commits/main/docs/privacy/fr.md)

**Version faisant foi :** les versions faisant foi de cette politique sont les textes anglais et chinois. Les traductions dans toute autre langue sont fournies à titre indicatif uniquement.
