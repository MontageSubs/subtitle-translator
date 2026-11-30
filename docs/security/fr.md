# Guide de divulgation des failles de sécurité

Le Traducteur de sous-titres Montage est un service public conçu pour être accessible sans inscription ni connexion, avec la confidentialité au cœur de sa conception. Comme tout le monde peut l’utiliser, les ressources dont il dépend doivent être protégées pour rester équitablement disponibles pour tous. Nous le faisons grâce à notre propre protection contre les abus, qui applique des contrôles par paliers, et nous prenons sa sécurité très au sérieux.

Nous remercions toutes les personnes qui prennent le temps de repérer d’éventuelles vulnérabilités et de les signaler de manière responsable. Vos efforts nous aident à garder le service sûr et fiable pour toute la communauté.

Ce guide explique quels types de problèmes signaler, comment les divulguer en privé et à quoi vous attendre une fois votre signalement envoyé.

## Ce qui constitue un problème de sécurité

Un problème de sécurité est une vulnérabilité qui pourrait mettre en danger les utilisateurs ou le service. Les faiblesses de la protection contre les abus nous intéressent tout particulièrement, car elle protège les ressources que nous partageons tous. Voici quelques exemples :

- Obtenir un accès non autorisé à des systèmes internes.
- Contourner ou affaiblir les limitations de débit ou la protection contre les abus, par exemple pour utiliser plus que sa juste part du service.
- Faire en sorte que des utilisateurs légitimes soient restreints par erreur.
- Utiliser de petites requêtes pour consommer une part disproportionnée des ressources partagées.
- Injecter des scripts ou d’autres contenus malveillants dans une page, un aperçu de sous-titres ou un résultat de traduction (par exemple par cross-site scripting).
- Exposer des informations sensibles, comme des clés d’API ou des jetons d’accès.
- Exploiter une faille de logique pouvant avoir de graves conséquences pour la sécurité.

Vous ne savez pas si quelque chose entre dans cette catégorie ? Nous préférons en être informés. Utilisez le canal de signalement privé décrit ci-dessous.

## Comment signaler une vulnérabilité en privé

Merci de ne pas divulguer de problèmes de sécurité via GitHub Issues, GitHub Discussions ou des canaux de discussion publics. Un signalement public peut exposer les utilisateurs et le service à des risques avant qu’un correctif soit disponible.

Rejoignez plutôt [notre communauté](../community/fr.md) et contactez un mainteneur principal ou un administrateur de la communauté par message privé. C’est le moyen le plus rapide de nous joindre. Vous n’avez pas besoin de donner tous les détails tout de suite. Un bref message indiquant que vous avez un problème de sécurité suffit pour engager la conversation. Une fois qu’ils ont confirmé pouvoir en discuter en privé, vous pouvez partager le signalement complet.

Si la messagerie n’est pas une option pour vous, ou si vous préférez GitHub, vous pouvez aussi utiliser le [signalement privé de vulnérabilités](https://github.com/MontageSubs/subtitle-translator/security/advisories/new). Envoyez aussi un court message sur la messagerie, afin que nous le remarquions plus tôt.

## Ce qu’il faut inclure dans votre signalement

Pour nous aider à comprendre et à étudier le problème, incluez autant que possible les éléments suivants :

- **Une description du problème :** qu’avez-vous trouvé, et pourquoi pensez-vous que cela présente un risque de sécurité ?
- **Les étapes pour le reproduire :** indiquez des étapes claires, avec les exemples pertinents. Si un fichier de sous-titres ou une requête est nécessaire, utilisez un contenu que vous avez créé vous-même plutôt que celui d’une autre personne.
- **La version et l’environnement concernés :** vous trouverez la version actuelle en cliquant sur le numéro de version en bas de l’application. Indiquez aussi si possible votre navigateur et sa version.
- **L’impact potentiel :** que pourrait faire un attaquant en exploitant ce problème ?
- **Votre préférence de mention :** dites-nous comment vous souhaitez être cité, ou si vous préférez rester anonyme.

Ne vous inquiétez pas si vous ne pouvez pas fournir tous les détails. Tout ce que vous pouvez partager nous aidera dans notre enquête.

## Ce qui se passe après votre signalement

Notre projet étant maintenu par la communauté, nous ne pouvons pas garantir un délai de réponse fixe. Nous ferons de notre mieux pour accuser réception de votre signalement, étudier le problème et travailler à un correctif dès que possible.

Une fois le correctif prêt, nous le publierons et vous en informerons. Nous pouvons aussi vous recontacter si nous avons besoin d’informations ou de précisions en cours de route.

En attendant, merci de garder confidentielles la vulnérabilité et tout détail permettant de l’identifier ou de la reproduire, jusqu’à la publication du correctif.

## Divulgation et mention

Une fois qu’un correctif est disponible, nous pouvons publier une brève description de la vulnérabilité et de la manière dont elle a été corrigée.

Si vous souhaitez être cité, nous serons heureux de reconnaître votre contribution dans cette divulgation. Nous ne le ferons qu’avec votre autorisation et ne publierons jamais vos informations personnelles sans votre consentement. La reconnaissance peut aussi prendre la forme d’une place sur notre page [Remerciements](../acknowledgements/fr.md), là encore uniquement si vous le souhaitez.

## Consignes pour les tests

Limitez vos tests à ce qui est nécessaire pour vérifier le problème. Nous vous demandons d’éviter toute action qui pourrait affecter d’autres utilisateurs ou la stabilité du service.

En particulier, merci de ne pas :

- Lancer d’analyses automatisées ni envoyer de gros volumes de requêtes au service, car cela pourrait épuiser les ressources partagées. Si tester la protection contre les abus semble exiger du volume, décrivez votre approche et demandez-nous d’abord.
- Perturber le service ni gêner la capacité d’autres utilisateurs à l’utiliser.
- Recourir à l’ingénierie sociale contre les mainteneurs ou d’autres membres de la communauté.

Si vous ne savez pas si un test précis est approprié, posez-nous la question en privé avant de poursuivre.

## Versions prises en charge

Les correctifs de sécurité sont publiés pour la dernière version de l’application web et du service. Nous ne maintenons pas activement les anciennes versions ; assurez-vous donc d’utiliser la dernière version et de vérifier que le problème existe toujours avant d’envoyer un signalement.

## Hors périmètre

Les problèmes suivants sont hors du périmètre de ce processus de divulgation :

- Les vulnérabilités de services tiers dont nous dépendons, notamment les hébergeurs, les moteurs de traduction et les plateformes communautaires. Signalez-les directement aux fournisseurs concernés.
- Les résultats d’outils automatiques qui ne démontrent pas de problème de sécurité reproductible ni d’impact significatif.
- Les attaques par déni de service et autres attaques à fort volume en tant que telles. Une faiblesse de nos protections révélée par l’une d’elles reste dans le périmètre.
- L’ingénierie sociale et les attaques physiques.

---

## Merci

La sécurité est une responsabilité partagée, et nous n’y arriverions pas sans les personnes qui se soucient assez du projet pour l’aider.

Que vous ayez trouvé une vulnérabilité, nous ayez aidés à étudier un problème ou simplement pris le temps de signaler quelque chose qui vous paraissait anormal, nous apprécions sincèrement votre contribution.

Merci de contribuer à faire du Traducteur de sous-titres Montage un endroit plus sûr et meilleur pour tous.