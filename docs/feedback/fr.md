# Retours et suggestions

Vous avez trouvé un bug ou une idée d’amélioration ? Dites-le-nous.

<div align="center">

| [Signaler un bug](https://github.com/MontageSubs/subtitle-translator/issues/) | [Rejoindre la discussion](https://github.com/MontageSubs/subtitle-translator/discussions/) |
| :---: | :---: |

</div>

Les sections ci-dessous passent en revue les problèmes courants et ce qu’il faut inclure pour les signaler.

---

## Problèmes de traduction

Les problèmes de traduction se répartissent généralement en deux catégories.

**1. La traduction sonne mal**

Les tournures maladroites, les choix de mots peu justes et les fautes de grammaire dépendent souvent du moteur de traduction et du contexte qu’il reçoit. Voici quelques pistes :

- **Glossaire** : précisez comment traduire certains noms et termes pour les garder cohérents dans tout le fichier. Nous avons adapté la fonction pour qu’elle marche avec différents moteurs de traduction.
- **Détecter les termes** : utilisez le modèle intégré pour extraire automatiquement les noms et créer un glossaire dans les langues prises en charge. Cela aide à garder les noms de personnages cohérents dans tout le fichier. (Remarque : les noms ne changent généralement pas lorsqu’on traduit entre langues à alphabet latin ; cette fonction n’est donc pas disponible pour ces paires de langues.)
- **Contexte** : décrivez la scène ou le sujet du dialogue pour donner un peu de contexte au moteur de traduction (par exemple : « C’est l’histoire de l’amour d’une mère et d’un sauvetage. Rachel est prête à tout pour sauver son fils. »). Ce champ sert à donner du contexte, pas à adresser des instructions à l’IA. Évitez les demandes du type « rends la traduction plus naturelle ».
- **Écart entre scènes (traduction par scène)** : les moteurs de traduction peuvent perdre le fil des détails précédents quand ils traitent de longs textes. Pour y remédier, nous utilisons la traduction par scène, qui découpe les sous-titres en sections selon le réglage Écart entre scènes (30 secondes par défaut). Pour les épisodes de moins de 500 lignes de dialogue, ramener l’écart à 15 secondes donne souvent de meilleurs résultats. Vous pouvez le régler entre 0 et 99 999 secondes. À 0, chaque ligne de sous-titre est traduite isolément, ce qui peut nuire à la cohérence. Si l’écart est trop grand, le moteur peut perdre sa concentration, ce qui peut aussi dégrader la qualité.
- **Changez de moteur** pour voir si un autre gère mieux la langue ou le style.

**2. Un problème est survenu pendant la traduction**

Si le texte d’origine apparaît dans la traduction, si la ponctuation est mal placée ou si certaines lignes restent sans traduction, le problème vient peut-être de notre code.

Avant la traduction, nous fusionnons les lignes de sous-titres liées en phrases complètes, puis nous redécoupons le texte traduit selon les segments de sous-titres d’origine. Les différences de structure de phrase et de format de sous-titres peuvent parfois poser problème dans ce processus.

Nous ne stockons ni les fichiers de sous-titres ni le contenu traduit sur nos serveurs ; il nous faut donc le fichier de sous-titres d’origine pour reproduire le problème. Quand vous en signalez un, merci de joindre :

- Le fichier de sous-titres d’origine.
- La langue cible et une capture d’écran des réglages de l’interface.
- Le journal de traduction sous le bouton de téléchargement.
- Les lignes de sous-titres concernées et ce que vous attendiez à la place.

**À propos des journaux de traduction :** la zone de journal contient des informations de diagnostic sur la tâche de traduction en cours. Par souci de confidentialité, les journaux vont directement du moteur de traduction à votre navigateur et ne sont pas visibles des développeurs. Les joindre à votre signalement nous facilite énormément l’enquête.

Les journaux ne sont pas conservés de façon permanente. Ils sont perdus si vous actualisez la page ou lancez une nouvelle tâche ; pensez donc à les copier ou à les enregistrer avant.

**Quand du contenu reste sans traduction**

Si vos sous-titres d’origine mélangent plusieurs langues, le moteur de traduction peut avoir du mal à identifier la langue d’entrée. Il peut alors ignorer une partie du contenu.

Par exemple, en traduisant vers le français un dialogue qui alterne entre l’anglais et l’espagnol, même « Détection auto (en ligne) » peut avoir du mal à distinguer les deux langues. Le moteur peut comprendre l’une et négliger l’autre, laissant certaines lignes sans traduction.

Nous avons essayé plusieurs approches, mais des changements de langue fréquents peuvent encore poser problème. Réduire l’Écart entre scènes tout en utilisant « Détection auto (en ligne) » peut aider. Gardez cependant à l’esprit qu’un écart trop faible peut empêcher le moteur de suivre la conversation.

**Une astuce utile :** les moteurs conçus avant tout pour l’anglais peinent souvent avec les autres langues, alors que ceux conçus pour d’autres langues comprennent généralement l’anglais. Si vos sous-titres mêlent l’anglais à une autre langue (par exemple anglais et espagnol), essayez de définir la langue d’entrée sur cette autre langue (par exemple l’espagnol). Le moteur pourra alors mieux gérer les deux langues.

## Problèmes de connexion au service

Certains utilisateurs nous ont signalé qu’ils n’arrivaient pas à accéder au service ou à l’utiliser. Ces problèmes tiennent généralement à l’une de ces deux causes :

D’abord, les problèmes de réseau. Vous pouvez rencontrer des délais d’attente dépassés ou ne pas parvenir à joindre nos serveurs. Nous avons fait de notre mieux pour réduire la consommation de données et les délais de connexion, mais l’état du réseau dans certaines régions peut encore poser problème.

Ensuite, les bloqueurs de publicité et les filtres DNS. Certains de ces outils peuvent bloquer par erreur les sous-domaines utilisés par nos serveurs back-end et empêcher le service de fonctionner.

Si vous n’arrivez pas à vous connecter au service, consultez [Impossible de joindre le service ? C’est peut-être votre filtre DNS](../service-access/fr.md) pour connaître les étapes de dépannage.

## Interface et fonctionnalités

Si quelque chose ne fonctionne pas comme prévu ou si un bouton ne répond pas, signalez-le-nous.

L’aperçu des sous-titres est un petit [éditeur](../subtitle-editor/fr.md) qui s’exécute dans votre navigateur et gère en temps réel les conversions de formats et la compatibilité des sous-titres. Avant de signaler un problème, vérifiez que vous utilisez la dernière version : cliquez sur le numéro de version en bas de page et patientez quelques secondes pendant la recherche de mise à jour. Le problème est peut-être déjà corrigé dans une version plus récente. S’il persiste, indiquez votre numéro de version dans votre signalement.

## Failles de sécurité

Si vous découvrez une faille de sécurité ou une erreur de logique grave, contactez les développeurs principaux en privé plutôt que de la publier sur GitHub Issues ou dans des canaux communautaires publics. Cela nous laisse le temps d’enquêter et de corriger le problème avant que les détails ne deviennent publics. Consultez notre [Guide de divulgation des failles de sécurité](../security/fr.md) pour les détails.

---

## Où signaler

**GitHub Issues**

[GitHub Issues](https://github.com/MontageSubs/subtitle-translator/issues/) est notre canal principal pour signaler les bugs et suivre leur correction.

**Plateformes communautaires**

Si vous n’avez pas de compte GitHub, vous pouvez aussi nous joindre via nos messageries communautaires. Voir [Rejoindre la communauté](../community/fr.md).

**GitHub Discussions**

Utilisez [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions/) pour partager vos expériences, échanger des idées et proposer des améliorations. Les signalements de bugs vont dans Issues.

Si vous comptez participer à la communauté, prenez un moment pour lire notre [Code de conduite](../code-of-conduct/fr.md).

---

## Merci de votre aide

Merci d’avoir pris le temps de signaler des problèmes et de nous aider à améliorer le projet.

Chaque bug corrigé et chaque retour fait avancer le projet. Le travail ne repose pas que sur les mainteneurs : les utilisateurs qui signalent des problèmes, partagent leur expérience et proposent des idées contribuent à rendre cet outil meilleur. C’est ce qui fait d’un projet open source une aventure collective.
