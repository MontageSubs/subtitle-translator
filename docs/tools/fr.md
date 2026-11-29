# Outils

Beaucoup des outils que nous créons naissent de notre propre travail de sous-titrage. Quand quelque chose nous gêne, nous cherchons une meilleure façon de faire. Parfois, cela donne un petit script. Parfois, cela devient bien plus.

Le Traducteur de sous-titres Montage a commencé par quelques scripts Python qui nous servaient à préparer des aperçus de sous-titres pendant que la traduction manuelle était encore en cours. Avec le temps, il est devenu un outil que d’autres pouvaient utiliser aussi. Nous partageons les outils ci-dessous pour la même raison : si cela vous facilite ne serait-ce qu’un peu le travail, cela en vaut la peine.

---

## Index rapide

| Outil | À quoi il sert | Lien |
| :--- | :--- | :--- |
| **Convertisseur SVG → ASS** | Convertit des graphiques SVG en balises de dessin ASS | [Ouvrir l’outil](https://subs.js.org/svg-to-ass/) |
| **Convertisseur ASS → SVG** | Convertit des balises de dessin ASS en graphiques SVG modifiables | [Ouvrir l’outil](https://subs.js.org/ass-to-svg/) |
| **Sous-ensemble et incorporation de polices ASS** | Incorpore des polices et réduit la taille du fichier de sous-titres | [Ouvrir l’outil](https://subs.js.org/ass-subset/) |

## Détail des outils

### Convertisseur de dessins SVG → ASS

Les balises de dessin ASS permettent de créer des graphiques personnalisés directement dans les sous-titres, mais les manipuler n’a rien d’évident. Si vous avez déjà essayé d’importer un visuel d’Illustrator ou d’Inkscape dans un fichier ASS, vous avez sans doute rencontré le problème : SVG et ASS décrivent les formes de façons très différentes.

Cet outil convertit les graphiques SVG en balises de dessin ASS, pour que vous puissiez travailler dans l’éditeur vectoriel qui vous est familier et intégrer directement vos créations à vos sous-titres. Tout s’exécute localement dans votre navigateur : vos fichiers restent sur votre machine.

**Contributeurs :** NickCollect, Meow P

**Liens :** [Outil en ligne](https://subs.js.org/svg-to-ass/) · [Code source](https://github.com/MontageSubs/svg-to-ass)

### Convertisseur de dessins ASS → SVG

Il arrive qu’il faille reprendre une ancienne mise en page ou retoucher rapidement un graphique enfoui dans un fichier de sous-titres existant. Plutôt que de le refaire de zéro, vous pouvez utiliser cet outil pour reconvertir les balises de dessin ASS en graphiques SVG modifiables.

Ouvrez le résultat dans votre éditeur vectoriel préféré et reprenez là où vous vous étiez arrêté. La conversion s’exécute entièrement dans votre navigateur, sans aucun envoi de fichier.

**Contributeur :** NickCollect

**Liens :** [Outil en ligne](https://subs.js.org/ass-to-svg/) · [Code source](https://github.com/MontageSubs/ass-to-svg)

### Outil de sous-ensemble et d’incorporation de polices pour ASS

Les polices comptent pour beaucoup dans l’allure d’un sous-titrage de fans. Mais les spectateurs n’ont pas forcément les mêmes polices installées, et une police manquante peut ruiner une mise en page soigneusement composée. L’ASS permet d’incorporer des polices, mais inclure des fichiers de polices entiers peut alourdir inutilement les sous-titres.

Cet outil vous permet d’incorporer des polices dans vos sous-titres et de les réduire à un sous-ensemble ne contenant que les caractères réellement utilisés. Il peut aussi convertir des balises de dessin ASS en polices, ce qui aide à garder des fichiers légers sans altérer le rendu voulu. Tout le traitement se fait localement dans votre navigateur. Vos fichiers de sous-titres et de polices ne sont jamais envoyés à un serveur.

**Contributeurs :** Meow P, NickCollect, JULIANLEEEEE

**Liens :** [Outil en ligne](https://subs.js.org/ass-subset/) · [Code source](https://github.com/MontageSubs/ass-subset/)

---

## Plus de MontageSubs

Vous trouverez d’autres réalisations de notre part sur [GitHub](https://github.com/orgs/MontageSubs/repositories) et sur notre [site officiel](https://subs.js.org/), notamment d’autres outils et projets sur lesquels nous travaillons.

Si vous avez des idées, repérez un bug ou voulez contribuer, nous serons ravis de vous lire. Nous aimons partager ce que nous avons appris et construire des choses qui rendent le sous-titrage un peu plus simple pour tout le monde.

**Bon sous-titrage ! ❤️**
