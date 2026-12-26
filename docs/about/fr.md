# À propos du Traducteur de sous-titres Montage

Le Traducteur de sous-titres Montage est un traducteur de sous-titres gratuit et open source, développé et maintenu par la communauté MontageSubs. Il traduit des fichiers SRT, VTT et ASS entre plus de 200 langues et sait lire les sous-titres directement dans des vidéos MKV. Il ne demande aucune inscription, n’affiche aucune publicité et ne piste personne.

## Qui sommes-nous

MontageSubs est une communauté à but non lucratif de passionnés de cinéma et de séries, de sous-titreurs et de développeurs. Nous sommes attachés aux détails du sous-titrage : la qualité de la traduction, la précision du minutage et une mise en page professionnelle.

Notre communauté a aussi sa propre équipe de fansub, MontageSubs, qui sous-titre entièrement à la main. C’est un travail minutieux et lent : un seul titre peut demander plusieurs semaines. Résultat, beaucoup de films et de séries n’ont jamais de sous-titres de fans, et les spectateurs doivent soit attendre, soit se contenter d’une traduction automatique de piètre qualité.

## Pourquoi un traducteur de sous-titres

Nous voulions proposer une voie intermédiaire : un outil rapide et simple qui donne à chacun une traduction lisible et bien structurée, sans configuration compliquée et sans passer à la caisse.

L’outil est né d’un ensemble de scripts internes qui nous servaient à préparer des brouillons de traduction pour nos propres sous-titreurs. Parce qu’il vient du travail de sous-titrage réel, il intègre des fonctions dont les sous-titreurs ont vraiment besoin : lire les sous-titres d’un fichier vidéo, gérer les sous-titres pour sourds et malentendants, vérifier la vitesse de lecture. Nous l’avons ensuite peaufiné avant de l’ouvrir au public.

## Comment fonctionne notre traduction de sous-titres

La plupart des outils de traduction envoient les sous-titres au moteur ligne par ligne. Le contexte disparaît, et les phrases réparties sur plusieurs sous-titres sont traduites par morceaux, ce qui donne souvent des dialogues peu naturels, une terminologie incohérente et des tournures fautives.

Notre système commence par fusionner les sous-titres liés en phrases complètes, puis les regroupe par scène. Chaque scène est ensuite envoyée au moteur de traduction sous forme de texte continu, sans minutage ni mise en forme, pour que le moteur puisse tenir compte de toute la conversation.

Le plus difficile, c’est la restitution : replacer la traduction sur la chronologie d’origine, c’est-à-dire redécouper les phrases traduites pour les répartir dans les sous-titres d’origine et leurs repères de temps. C’est particulièrement complexe pour les langues sans séparation nette entre les mots, comme le chinois et le japonais, et nous y avons consacré une grande part de notre développement afin que le minutage et la structure restent intacts quelle que soit la paire de langues.

## Des fonctions pensées pour le sous-titrage

- **Traduction par scène.** Le moteur reçoit des scènes entières plutôt que des lignes isolées. Un curseur règle la finesse du découpage en scènes, pour l’adapter au type de contenu que vous traduisez.
- **Glossaire imposé.** Les noms et les termes que vous définissez sont appliqués de façon cohérente dans toute la traduction, y compris avec les moteurs qui ne prennent pas en charge les glossaires.
- **Détection des noms sur votre appareil.** Pour les paires de langues où les noms s’écrivent différemment, comme de l’anglais vers le japonais, un petit modèle qui s’exécute dans votre navigateur repère les noms et prépare un glossaire que vous pouvez relire.
- **Restitution du minutage et réparation automatique.** Les phrases traduites sont réalignées sur les sous-titres d’origine, et les erreurs introduites par le moteur, comme des segments manquants ou abîmés, sont détectées et corrigées automatiquement.
- **Outils propres au sous-titrage.** Lisez les sous-titres directement dans des vidéos MKV, supprimez les mentions SDH, gardez les paroles de chansons dans leur langue d’origine et exportez des sous-titres bilingues ou des fichiers ASS avec leurs styles.
- **Relecture intégrée.** Un éditeur de sous-titres hors ligne avec vue comparative côte à côte signale les traductions manquantes, le texte source resté en place, les lignes trop longues et la vitesse de lecture excessive. Voir le [Guide de l’éditeur de sous-titres](../subtitle-editor/fr.md).
- **Données locales.** L’historique des traductions et les modèles téléchargés sont stockés dans votre navigateur, et l’interface est disponible en de nombreuses langues.

Pour en savoir plus sur la technologie derrière ces fonctions, consultez [Moteurs de traduction et prise en charge des modèles](../model-access/fr.md).

## Prise en charge des langues et pourquoi nous utilisons la NMT

L’outil prend en charge plus de 200 langues. Une large couverture ne veut pas dire une qualité identique pour toutes les paires de langues, et certains cas restent à améliorer. Nous continuons d’affiner les résultats grâce aux retours de la communauté.

On nous demande souvent pourquoi nous n’utilisons pas une IA de type grand modèle de langage (LLM). Les LLM traduisent généralement mieux, mais un fichier de sous-titres type compte environ 1 500 lignes, et traiter un tel volume pour chaque utilisateur serait trop coûteux pour un service communautaire gratuit, pour un gain de qualité qui ne justifie pas la dépense.

Nous avons donc choisi la traduction automatique neuronale (NMT) et beaucoup investi dans tout le traitement qui l’entoure. Les moteurs NMT actuels ont intégré bon nombre des atouts des LLM (IA), avec des réponses rapides et un faible coût, et ils ont nettement atténué la raideur de la traduction automatique d’autrefois. Le point faible tient à la façon dont les sous-titres sont habituellement traités : les services de sous-titres par traduction automatique traditionnels travaillent sans contexte, souvent ligne par ligne, et le résultat passe fréquemment à côté du sens. Nous y répondons par la traduction par scène, appuyée par le glossaire imposé, la détection des noms, la restitution du minutage et la réparation automatique. Ce travail représente l’essentiel du code de ce projet, et il nous permet de pousser la qualité de la NMT aussi loin qu’elle peut aller. Si le coût des LLM baisse suffisamment, nous serons ravis de les prendre en charge, et les offres de crédits d’API ou d’autres ressources sont les bienvenues. Voir [Comment contribuer](../contribute/fr.md) pour les détails.

## Confidentialité et transparence

L’outil ne demande aucun compte, n’affiche aucune publicité et ne profile ni ne piste ses utilisateurs. Nous n’utilisons pas de cookies. Les sous-titres ne transitent par notre serveur que pour atteindre le moteur de traduction, et ils ne sont jamais conservés.

Le code source est entièrement ouvert et le site est déployé directement via GitHub Actions : chacun peut donc vérifier comment il fonctionne. Pour plus de détails, consultez la [Politique de confidentialité](../privacy/fr.md).

## Limites et disponibilité du service

Ce projet est maintenu par des bénévoles sur leur temps libre. Nous nous efforçons de garder le service stable, mais, s’agissant d’un effort à but non lucratif, nous ne pouvons garantir une disponibilité sans interruption. La maintenance, des changements chez les fournisseurs en amont ou la disponibilité limitée des mainteneurs peuvent provoquer des interruptions temporaires, et nous vous remercions de votre compréhension. Les [Conditions d’utilisation](../terms/fr.md) en donnent le détail.

Il faut aussi être clair : l’outil ne remplace pas le savoir-faire d’un traducteur professionnel. Son but est de rendre une bonne traduction de sous-titres accessible au plus grand nombre, en produisant en quelques secondes un fichier de sous-titres complet, bien structuré et raisonnablement fidèle. La traduction automatique peut encore comporter des erreurs, et une mise en page ASS complexe peut nécessiter des retouches manuelles : relisez donc le résultat avant de le publier.

## Participer

Le Traducteur de sous-titres Montage est un projet communautaire et toutes les formes d’aide sont les bienvenues : code, signalements de bugs, idées, traduction de l’interface, vie de la communauté, crédits d’API, ou simplement le fait de parler de l’outil autour de vous.

- **Code source :** [dépôt GitHub](https://github.com/MontageSubs/subtitle-translator)
- **Communauté :** [Rejoindre la communauté](../community/fr.md)
- **Façons d’aider :** [Comment contribuer](../contribute/fr.md)
- **Règles de la communauté :** [Code de conduite](../code-of-conduct/fr.md)
- **Accessibilité :** [Déclaration d’accessibilité](../accessibility/fr.md)
- **Sécurité :** [Guide de divulgation des failles de sécurité](../security/fr.md)

---

<div align="center">

Propulsé par l’amour ❤️ Communauté MontageSubs

</div>
