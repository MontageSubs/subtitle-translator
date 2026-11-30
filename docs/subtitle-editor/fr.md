# Guide de l’éditeur de sous-titres

Une fois la traduction terminée, vous pouvez ouvrir l’éditeur de sous-titres intégré pour relire le résultat ligne par ligne, corriger ce qui sonne faux et ajuster l’endroit où chaque ligne s’affiche à l’écran. Une fois la page chargée, il fonctionne hors ligne : la modification se fait dans votre navigateur, et rien de ce que vous saisissez dans l’éditeur n’est envoyé nulle part.

Ce guide passe en revue chaque partie de l’éditeur, y compris les raccourcis clavier et quelques choses qu’il ne fait pas.

## Ouvrir l’éditeur

Choisissez **Aperçu et édition** sur un fichier terminé. L’éditeur s’ouvre dans une fenêtre au-dessus de la page. Utilisez **Agrandir** si vous voulez plus de place ; la fenêtre se souvient de sa taille pour le reste de votre visite. **Fermer** la ferme et, si vous avez des modifications non appliquées, une confirmation vous est d’abord demandée.

Vos modifications n’arrivent dans le téléchargement que lorsque vous choisissez **Appliquer**. Le bouton reste désactivé tant que rien n’a changé. Après application, les onglets **Original** et **Traduction** s’actualisent, et la mention « Modifié le » à côté du bouton indique quand vous avez appliqué pour la dernière fois.

## Les onglets en un coup d’œil

Les onglets en haut de la fenêtre sont **Éditeur**, **Glossaire**, **Contexte**, **Original**, **Traduction** et **Comparer**. C’est dans Éditeur que se fait l’essentiel du travail. Les autres sont décrits dans leurs propres sections ci-dessous.

## Lire l’onglet Éditeur

Chaque ligne de sous-titre est une carte. Le haut de chaque carte indique le numéro de la ligne et son minutage, par exemple `#12 · 00:01:02,345 → 00:01:04,100`. Dessous se trouvent le texte original, en lecture seule, et la traduction, que vous pouvez modifier. Une ligne sans traduction affiche l’indication **Traduction manquante**.

Les cartes sont regroupées en scènes, avec des séparateurs intitulés **Scène 1**, **Scène 2**, etc. Ce sont les mêmes groupes de scènes que ceux utilisés par le traducteur pour garder le contexte ensemble ; ils indiquent donc bien où une conversation se termine et où la suivante commence.

Pour modifier, cliquez sur le texte de la traduction et saisissez. Le collage insère toujours du texte brut. Appuyez sur Entrée pour un retour à la ligne, et sur Échap ou Ctrl+Entrée pour terminer. Si vous arrivez sur une carte avec la touche Tab, appuyez sur Entrée pour commencer à la modifier.

## Surlignages et repères

Une bande colorée longe le bord de début de chaque carte, et quelques autres indices vous renseignent sur ce qui se passe :

- **Bande de couleur d’accent :** vous avez modifié cette ligne depuis la production de la traduction.
- **Bande et teinte rouges :** il manque la traduction de la ligne, ou du texte d’origine y est peut-être resté.
- **Bande et teinte orange :** la ligne est trop longue, ou sa vitesse de lecture est trop rapide. Dans certaines mises en page bilingues, les avertissements de ligne trop longue utilisent une teinte plus pâle.
- **Teinte pâle avec le texte trouvé mis en évidence :** la ligne correspond à votre recherche. Le résultat courant reçoit une teinte plus marquée et une bande d’accent.
- **Contour en pointillés :** la ligne est sélectionnée pour une modification par lot.
- **Fine barre de repères à côté de la liste :** une carte de tout le fichier. Les repères montrent les résultats de la recherche et les types de problèmes que vous avez activés ; un clic sur l’un d’eux mène à cette ligne.

Le rouge et l’orange n’apparaissent que pour les types de problèmes que vous avez activés, comme décrit ci-dessous.

## Contrôle des problèmes

Lorsque l’éditeur trouve des problèmes, une rangée de boutons apparaît au-dessus de la liste, chacun avec un compteur : **Traduction manquante**, **Du texte d’origine est peut-être resté**, **Ligne trop longue** et **Vitesse de lecture (CPS)**. CPS signifie caractères par seconde ; un nombre plus élevé laisse donc moins de temps de lecture. Les seuils dépendent de la langue cible.

Cliquez sur un bouton pour mettre ces lignes en évidence et afficher leurs numéros sous forme de petites pastilles sur lesquelles vous pouvez cliquer pour aller à chacune. Cliquez à nouveau pour le désactiver. Les modifications sont revérifiées pendant la saisie : une ligne cesse donc d’être signalée dès que vous la corrigez. Si **Afficher uniquement les résultats** est activé et que la zone de recherche est vide, activer un type de problème réduit la liste à ces seules lignes.

## Recherche

La zone de recherche parcourt à la fois l’original et la traduction, sans tenir compte des majuscules. À côté de la zone, un chevron ouvre **Plus d’outils de recherche** : le nombre de résultats (par exemple 3/12), **Afficher uniquement les résultats**, **Résultat précédent** et **Résultat suivant**, **Annuler** et **Rétablir**, et **Rechercher et remplacer**.

Vous pouvez chercher de trois façons :

- **Texte :** saisissez un mot ou une expression. Les résultats sont repérés dans les cartes.
- **Temps :** saisissez un horodatage comme `01:02:03`, `1:02` ou `90s`, ou un intervalle comme `00:10-00:20`. Vous arriverez à la ligne affichée à ce moment-là, ou à la plus proche.
- **Numéro de ligne :** saisissez `#42` pour trouver la ligne 42.

Quand **Afficher uniquement les résultats** est désactivé, toutes les lignes restent en place, les résultats sont surlignés et la liste défile jusqu’au premier. Activez-le et la liste se réduit aux seules lignes correspondantes. C’est le moyen le plus simple de traiter un motif, par exemple toutes les lignes contenant une note de musique. Ce choix est mémorisé jusqu’au rechargement de la page.

Utilisez **Résultat suivant** et **Résultat précédent**, ou les raccourcis ci-dessous, pour parcourir les résultats.

## Rechercher et remplacer

Choisissez **Rechercher et remplacer** ou appuyez sur Ctrl+H pour afficher une seconde rangée avec un champ **Remplacer par**. **Remplacer** modifie le résultat courant, et **Tout remplacer** modifie tous les résultats.

Le remplacement ne touche que les traductions, jamais le texte original, et il exige le texte exact que vous avez saisi, majuscules comprises. Après chaque exécution, un court message indique combien de lignes ont changé et combien ont été ignorées parce que le résultat se trouve dans l’original. Un remplacement complet compte pour une seule étape d’annulation.

## Annuler et rétablir

**Annuler** et **Rétablir** parcourent vos modifications, remplacements et changements de position. Tout ce que vous saisissez dans une carte pendant une même session de modification compte pour une étape. L’historique dure jusqu’à la fermeture de l’éditeur et ne couvre pas les changements des onglets Contexte et Glossaire.

## Raccourcis clavier

Sous macOS, utilisez Cmd à la place de Ctrl. Les raccourcis fonctionnent dans l’onglet Éditeur tant que l’éditeur est la fenêtre au premier plan.

| Raccourci | Ce qu’il fait |
| --- | --- |
| Ctrl+F | Place le curseur dans la zone de recherche |
| Ctrl+H | Ouvre Rechercher et remplacer |
| Entrée ou ↓ dans la zone de recherche | Va au résultat suivant |
| Maj+Entrée ou ↑ dans la zone de recherche | Va au résultat précédent |
| Ctrl+Z | Annuler |
| Ctrl+Y ou Ctrl+Maj+Z | Rétablir |
| Entrée sur une carte ayant le focus | Commence la modification |
| Entrée pendant la modification | Insère un retour à la ligne |
| Échap ou Ctrl+Entrée pendant la modification | Termine la modification |
| Maj+clic sur une carte | Sélectionne une plage de lignes |
| Échap | Ferme la rangée de remplacement ou, si elle est déjà fermée, ferme la fenêtre |

Tant que le curseur se trouve dans le champ de recherche ou de remplacement, Ctrl+Z et Ctrl+Y agissent sur le texte de ce champ et non sur vos modifications de sous-titres.

## Sélectionner plusieurs lignes

Cliquez sur une partie vide d’une carte, à l’écart de son texte, pour la sélectionner. Cliquez à nouveau pour la désélectionner. Maintenez Maj et cliquez sur une autre carte pour sélectionner toutes les lignes comprises entre les deux. Les lignes verrouillées sont ignorées.

La sélection suit ce qu’affiche la liste. Si vous cherchez avec **Afficher uniquement les résultats** activé, vous pouvez sélectionner le premier et le dernier résultat pour obtenir d’un coup toutes les lignes correspondantes.

La sélection par lot sert à modifier la position de nombreuses lignes à la fois. Voir la section suivante.

## Modifier la position des sous-titres

Chaque carte comporte une petite icône de position du côté de fin de son en-tête. Elle est mise en évidence lorsque la ligne diffère de la position par défaut. Cliquez dessus pour ouvrir une fenêtre intitulée **Position des sous-titres**, avec une grille de neuf emplacements, de en haut à gauche à en bas à droite. Choisissez-en un et la ligne se déplace.

Pour déplacer plusieurs lignes ensemble, sélectionnez-les d’abord comme décrit ci-dessus, puis cliquez sur l’icône de position de l’une des lignes sélectionnées. La fenêtre porte alors dans son titre le nombre de lignes, et votre choix s’applique à toutes. Les chansons et les textes à l’écran sont les raisons habituelles de le faire.

Les positions sont écrites dans le fichier sous forme d’alignement ASS, de paramètres de cue WebVTT ou de balises SRT. La fidélité avec laquelle un lecteur les respecte varie, en particulier pour le SRT.

## La mention « Soutenir ce projet »

Si **Soutenir ce projet** est activé, une brève mention est ajoutée après la dernière ligne de sous-titres, affichée quelques secondes. Dans l’éditeur, elle apparaît comme la dernière carte, intitulée **Original conservé**. Elle ne peut être ni modifiée ni déplacée, et ne fait pas partie de la traduction. Elle est générée à partir d’un réglage et non de vos sous-titres.

Pour la retirer, fermez l’éditeur, ouvrez **Contenu** dans le traducteur, développez **Plus d’options** et désactivez **Soutenir ce projet**. À la prochaine ouverture de l’éditeur, la carte aura disparu. Elle est activée par défaut parce que c’est l’une des façons dont les gens découvrent l’outil. [Comment contribuer](../contribute/fr.md#support-this-project) explique l’idée et pourquoi nous vous serions reconnaissants de la laisser activée.

## Contexte et glossaire

Ces deux onglets contiennent les mêmes réglages que ceux que vous pouvez définir avant de traduire. **Glossaire** est une liste de termes avec la traduction souhaitée pour chacun. **Contexte** est une brève note de contexte, avec un compteur de caractères, qui aide le moteur à comprendre l’histoire. **Importer depuis l’historique** copie la note d’une tâche précédente. Certains moteurs ne prennent pas en charge le contexte ; l’onglet est alors verrouillé.

Choisissez **Appliquer** pour les enregistrer. Ils prennent effet la prochaine fois que ce fichier est traduit, et ne modifient pas les lignes que vous voyez actuellement.

## Original, Traduction et Comparer

**Original** affiche le fichier de sous-titres source sous forme de texte, et **Traduction** affiche le fichier traduit exactement tel qu’il sera téléchargé. Les deux ont un bouton **Télécharger**. L’onglet Traduction ne change qu’après que vous avez choisi **Appliquer**.

**Comparer** place les deux fichiers côte à côte, alignés ligne par ligne, avec les noms des langues en bas. Le défilement horizontal est lié entre les deux côtés. Il est en lecture seule, ce qui en fait l’outil idéal pour une dernière vérification du fichier réel.

## Limites

- Le texte original ne peut pas être modifié. Seules les traductions sont modifiables.
- La ligne de mention est verrouillée, comme décrit plus haut.
- Avec la disposition **Séparée**, la grille de positions ne propose des emplacements que pour la traduction : sa propre rangée et la rangée du milieu. La zone occupée par l’autre langue est fixe, vous ne pouvez donc pas changer la position de l’autre langue. La disposition séparée ne s’applique en outre qu’à la sortie bilingue, et le SRT revient à la disposition empilée.
- L’historique d’annulation est perdu à la fermeture de l’éditeur, et les changements de Contexte et de Glossaire n’en font pas partie.
- La recherche par temps ou par numéro de ligne sélectionne des lignes, mais ne met pas le texte en évidence.

## Langues de droite à gauche

Dans les langues d’interface qui s’écrivent de droite à gauche, tout l’éditeur est inversé. Les onglets, les outils de recherche, la bande de chaque carte et l’icône de position changent de côté, et les icônes d’annulation et de rétablissement s’inversent. C’est pourquoi ce guide parle du début et de la fin des choses plutôt que de gauche et de droite. Le texte des sous-titres dans chaque carte suit le sens de sa propre langue.

## Signaler des problèmes

Le lien **Mode d’emploi** au bas de la fenêtre de l’éditeur mène à cette page. Si quelque chose dans l’éditeur ne se comporte pas comme décrit ici, nous aimerions le savoir, et [Retours et suggestions](../feedback/fr.md) explique comment envoyer un signalement.

Il est utile d’indiquer le numéro de ligne (par exemple `#12`), ce que vous avez fait juste avant et le numéro de version affiché en bas de la page. Pour les aspects d’accès et de clavier de l’éditeur, voir la [Déclaration d’accessibilité](../accessibility/fr.md).
