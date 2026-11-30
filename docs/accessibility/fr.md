# Déclaration d’accessibilité

Le Traducteur de sous-titres Montage existe pour que davantage de personnes puissent profiter de films et de séries dans une langue qu’elles comprennent. Cela ne fonctionne que si l’outil lui-même est utilisable par le plus grand nombre. Cette page décrit ce que nous avons fait en matière d’accessibilité, ce qu’il reste à faire et comment nous signaler un obstacle.

## Notre engagement

Nous voulons que l’outil fonctionne pour tout le monde, quel que soit le moyen utilisé pour naviguer et la manière d’interagir avec une page. Cela inclut les personnes qui naviguent au clavier, utilisent un lecteur d’écran, ont besoin de texte plus grand ou de moins d’animations, lisent des langues de droite à gauche, ou disposent d’un appareil et d’une connexion modestes.

La même idée inspire le reste du projet : pas d’inscription, pas de publicité et rien à payer, pour que ni l’argent ni un compte ne se dressent entre une personne et un sous-titre. Les sous-titres sont en eux-mêmes une technologie d’accessibilité. Ils aident celles et ceux qui n’entendent pas le son, qui ne parlent pas la langue d’origine, ou qui suivent simplement mieux un dialogue à l’écrit.

Pour nous, les problèmes d’accessibilité sont des bugs à corriger, pas des demandes de fonctionnalités.

## Ce que nous faisons

- **Utilisation au clavier.** Le traducteur, l’éditeur de sous-titres (**Aperçu et édition**) et la documentation sont conçus pour pouvoir être utilisés au clavier. Des indicateurs de focus sont fournis ; les boîtes de dialogue gardent le focus à l’intérieur tant qu’elles sont ouvertes, masquent la page située derrière aux technologies d’assistance et rendent le focus à l’endroit où vous étiez lorsqu’elles se ferment.
- **Lien d’évitement.** Un lien « Passer au contenu principal » est le premier arrêt de chaque page.
- **Sémantique et ARIA.** Les pages utilisent des repères et des titres appropriés. Les contrôles personnalisés suivent des modèles standard : les sélecteurs de langue se comportent comme des combobox et des listbox, les groupes d’options comme des groupes de boutons radio, les sections comme des listes d’onglets compatibles avec les flèches, Début et Fin, et la progression comme une barre de progression.
- **Annonces.** Les changements qui se produisent sans rechargement de la page, comme la langue source détectée ou le changement automatique de la langue cible, sont annoncés par des régions dynamiques.
- **Raccourcis de l’éditeur.** Dans l’éditeur de sous-titres, Ctrl ou Cmd avec F ouvre la recherche, avec H ouvre la recherche et le remplacement, et avec Z et Y annule et rétablit. Consultez le [Guide de l’éditeur de sous-titres](../subtitle-editor/fr.md) pour la liste complète.
- **Vues en texte intégral.** Les onglets Original, Traduction et Comparer affichent chaque réplique en entier, si bien qu’un lecteur d’écran peut lire un fichier complet du début à la fin.
- **Texte simple et sélectionnable.** L’essentiel de l’interface est du texte ordinaire, facile à sélectionner, à copier et à faire lire à voix haute. La documentation et les pages d’information sont prérendues et fonctionnent aussi sans JavaScript. Le traducteur lui-même a besoin de JavaScript et le signale quand il n’est pas disponible.
- **Langues de l’interface.** L’interface est disponible en de nombreuses langues, et la liste continue de s’allonger. Chaque page définit sa langue et le sens de son texte, et la mise en page utilise des styles sensibles à la direction, de sorte que les langues écrites de droite à gauche, comme l’arabe, le persan, l’hébreu et l’ourdou, s’affichent correctement en miroir.
- **Animations et couleurs.** Les animations sont réduites lorsque votre système demande moins de mouvement, et l’apparence claire ou sombre suit le réglage de votre système.
- **Erreurs claires.** Les problèmes liés à un fichier ou à une traduction sont expliqués en langage simple, à côté de ce qui les a causés, avec une suggestion sur la marche à suivre.

## Les sous-titres comme accessibilité

L’outil est construit autour du travail sur les sous-titres, et quelques options comptent tout particulièrement pour l’accessibilité :

- **SDH et sous-titres pour sourds et malentendants.** Les descriptions de sons et les mentions de locuteurs sont utiles à celles et ceux qui n’entendent pas le son, mais elles ont tendance à perturber la traduction automatique. L’option permettant de les supprimer est activée par défaut pour les langues prises en charge. Si vous avez besoin de ces descriptions, désactivez **Supprimer les mentions SDH (sourds et malentendants)** avant de traduire.
- **Sortie bilingue.** Afficher l’original et la traduction ensemble aide les personnes qui apprennent une langue et toutes celles qui veulent confronter la traduction au dialogue.
- **Contrôles de lisibilité.** L’éditeur de sous-titres signale les lignes trop longues et les vitesses de lecture trop rapides, avec des seuils qui varient selon la langue, car des sous-titres difficiles à lire sont aussi un problème d’accès.
- **Typographie soignée.** La ponctuation, les espaces, les retours à la ligne et le traitement du texte bidirectionnel suivent les usages de chaque langue, ce qui compte pour les personnes qui lisent dans des écritures comme l’arabe ou l’hébreu.

## Environnements pris en charge

Nous développons avec du HTML, du CSS, du JavaScript et du WAI-ARIA standard, et nous visons les versions actuelles des principaux navigateurs, sur ordinateur et sur mobile : Chrome, Edge, Firefox et Safari. Les technologies d’assistance qui respectent les standards du web devraient fonctionner, y compris les lecteurs d’écran, les dispositifs à contacteur, la commande vocale et les réglages de zoom ou de taille du texte du navigateur.

Certaines fonctions facultatives, comme la reconnaissance des noms sur l’appareil, dépendent des capacités du navigateur. L’outil fonctionne pleinement sans elles.

## Limites connues

Le site n’a pas été audité par un tiers ; nous ne prétendons donc pas être conformes aux WCAG. Nous prenons les WCAG 2.2 niveau AA comme référence et travaillons à les atteindre. Voici les points que nous savons devoir encore améliorer :

- **Modes à contraste élevé.** Nous n’avons pas encore ajouté de styles dédiés au mode de couleurs forcées de Windows ni à la préférence de contraste ; l’apparence dans ces modes dépend donc de votre navigateur.
- **Composants tiers.** La vérification humaine est assurée par Cloudflare, et la page de discussion intègre GitHub Discussions via giscus. Nous ne maîtrisons pas leur accessibilité, mais nous vous aiderons volontiers si l’un d’eux vous bloque. La page d’état du service est un site distinct, avec ses propres limites.
- **Contributions de la communauté.** L’interface et les documents sont rédigés par des contributeurs de la communauté, et vous êtes le bienvenu pour contribuer à les améliorer. Voir [Comment contribuer](../contribute/fr.md).
- **Traduction automatique.** Le résultat peut contenir des erreurs, et le minutage ou le style d’origine des sous-titres peut ne pas convenir à tous les lecteurs vidéo ; un petit contrôle avant de l’utiliser est donc judicieux. Si vous repérez un problème, nous serons ravis de le savoir. [Retours et suggestions](../feedback/fr.md) explique comment faire.

## Signaler un obstacle

Si quelque chose dans l’outil est difficile, voire impossible à utiliser, dites-le-nous, même si vous n’êtes pas sûr qu’il s’agisse d’un problème d’accessibilité.

- **Signalement public :** ouvrez un [ticket GitHub](https://github.com/MontageSubs/subtitle-translator/issues) et décrivez ce que vous essayiez de faire, ce qui s’est passé, ainsi que le navigateur et la technologie d’assistance que vous utilisiez.
- **Message privé :** contactez un mainteneur via [Rejoindre la communauté](../community/fr.md) si vous préférez ne pas publier.
- **Pull requests :** les corrections sont les bienvenues. Voir [Comment contribuer](../contribute/fr.md).

Le projet est maintenu par des bénévoles. Nous lisons tous les signalements et accordons une attention toute particulière aux problèmes d’accessibilité. Pour les autres bugs et idées, consultez [Retours et suggestions](../feedback/fr.md).
