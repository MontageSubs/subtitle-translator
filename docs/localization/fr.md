# Aidez à localiser le Traducteur de sous-titres Montage

Le Traducteur de sous-titres Montage est un projet open source maintenu par sa communauté. Nous pensons que la langue ne devrait pas empêcher de profiter d’un contenu sous-titré ni de découvrir les histoires d’autres cultures. Que vous soyez traducteur, sous-titreur, développeur ou simplement attaché aux langues, il y a une place pour vous ici. Chaque contribution, grande ou petite, aide à rendre l’outil meilleur pour tous.

## Notre approche de la traduction

Une bonne localisation ne se résume pas à traduire des mots. Il s’agit de rendre l’outil naturel et simple à utiliser, quelle que soit la langue de chacun. Voici quelques principes qui guident notre travail :

* **Traduisez le sens, pas mot à mot.** Prenez le temps de comprendre à quoi sert un bouton ou une option avant de le traduire. Exprimez ensuite ce sens clairement et naturellement dans la langue cible.
* **Utilisez l’IA comme un outil, pas comme un substitut à la relecture humaine.** L’IA peut aider à traduire, mais elle peut passer à côté du ton, des nuances et du contexte. Nous n’acceptons pas les traductions purement automatiques qui n’ont pas été relues par une personne.
* **Demandez quand quelque chose n’est pas clair.** Les outils de sous-titrage ont leur terminologie spécialisée. Si vous hésitez sur le sens d’une fonction ou d’une option, posez la question dans la communauté ou sur GitHub Discussions. Nous trouverons la bonne formulation ensemble.
* **Gardez des codes de langue cohérents.** Nous suivons les normes [ISO 639](https://fr.wikipedia.org/wiki/ISO_639) et [BCP 47](https://fr.wikipedia.org/wiki/%C3%89tiquette_d%27identification_de_langues_IETF). Utilisez un code à deux lettres dès que possible, comme `en` pour l’anglais. Pour les variantes régionales, utilisez une balise BCP 47, comme `pt-BR` pour le portugais du Brésil.
* **Connaissez la licence.** Toutes les contributions sont publiées sous licence MIT. Lisez notre [Code de conduite](../code-of-conduct/fr.md) avant de contribuer.

---

## Façons de contribuer

La localisation n’est qu’une façon parmi d’autres de s’impliquer. Que vous aimiez travailler sur les mots, sur la documentation ou sur le code, il y a de la place pour votre contribution. Consultez notre [page de contribution](../contribute/fr.md) pour découvrir d’autres façons d’aider.

### 1. Interface utilisateur

Les traductions de l’interface sont gérées via Weblate et Crowdin, et non en modifiant directement des fichiers sur GitHub. Vous pouvez améliorer des traductions existantes ou ajouter une nouvelle langue.

* **Où contribuer :** sur l’une ou l’autre des plateformes ci-dessous.
    * [Weblate](https://hosted.weblate.org/projects/subtitle-translator/web-interface/)
    * [Crowdin](https://crowdin.com/project/montage-subtitle-translator)
* **Pour bien démarrer :** ces plateformes vous sont nouvelles ? [Rejoignez la communauté](../community/fr.md) et nous vous aiderons à vous lancer.
* **Nouvelles langues :** vous pouvez démarrer une nouvelle langue directement sur l’une ou l’autre des plateformes, ou nous le dire via les [GitHub Issues](https://github.com/MontageSubs/subtitle-translator/issues/) ou les [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions).
* **Processus :** envoi sur la plateforme → relecture par les pairs et validation → tests sur la branche `beta` → publication depuis la branche `main`.

### 2. Documentation

Nos guides et documents communautaires sont rédigés en [Markdown](https://fr.wikipedia.org/wiki/Markdown) et stockés dans le répertoire `docs/` du dépôt.

* **Où contribuer :** modifiez un document sur GitHub et soumettez une PR.
* **Modification rapide :** cliquez sur « Améliorer cette page », en haut d’une page ou à côté de son titre, pour ouvrir le fichier correspondant sur GitHub.
    * Si un document n’existe pas encore dans votre langue, le lien vous renvoie vers la version anglaise. Créez alors un nouveau fichier avec le code de langue adéquat, par exemple `pt-BR.md`.
* **Pour éviter les doublons :** avant de commencer, consultez le répertoire `docs/` de la branche `beta` afin de voir si quelqu’un travaille déjà sur le même document.
* **Structure des fichiers :** les noms de dossiers, comme `about/`, font partie de l’URL de la page, et le chemin est le même dans toutes les langues.
* **Processus :** soumission d’une PR → relecture par les mainteneurs principaux → fusion dans `main` pour publication (certains documents passent d’abord par `beta` pour être retravaillés).

### 3. Métadonnées du site

Les métadonnées du site se trouvent dans `app/src/metadata/`, avec un fichier distinct pour chaque langue (comme `en.json`). Elles aident à comprendre de quoi parle le projet, ce qu’il sait faire et où trouver les informations utiles, que l’on navigue sur le site, que l’on utilise les réseaux sociaux ou que l’on interroge des outils d’IA.

De bonnes métadonnées demandent plus qu’une traduction littérale. Pensez à la façon dont les locuteurs de votre langue décriraient naturellement le projet et ses fonctions. Adaptez le nom, la description et les résumés des fonctions pour qu’ils soient clairs et familiers au public local. Utilisez le code de langue ISO 639 ou BCP 47 approprié. Les modifications sont soumises sous forme de PR, testées sur la branche `beta`, puis fusionnées dans la branche `main` pour publication.

### 4. Fiches de modèles

Les descriptions de chaque modèle local se trouvent dans `app/src/model-catalog/`. Chaque modèle a son propre fichier [JSON](https://fr.wikipedia.org/wiki/JavaScript_Object_Notation), et des codes de langue identifient le contenu traduit.

Vous pouvez contribuer à améliorer la description d’un modèle en modifiant son fichier JSON et en soumettant une PR. L’objectif est que les capacités et les caractéristiques de chaque modèle soient claires et faciles à comprendre pour les utilisateurs.

### 5. Traitement des sous-titres propre à chaque langue

Les règles propres à chaque langue se trouvent dans `app/src/lib/subtitle/language/`. Elles couvrent les conventions de sous-titrage, les règles de traitement et les priorités.

Si vous connaissez les pratiques de sous-titrage ou les usages de la communauté dans votre langue, nous serions ravis de votre aide pour affiner ces règles afin qu’elles reflètent mieux la pratique réelle. Nul besoin d’être programmeur pour contribuer. Partagez vos connaissances avec la communauté, et nos mainteneurs et développeurs vous aideront à mettre vos suggestions en pratique.

---

## Rejoignez-nous

Nous sommes une communauté de personnes attachées aux sous-titres, qui aiment apprendre les unes des autres. Que vous soyez un traducteur expérimenté, un développeur intéressé par les outils de sous-titrage ou simplement quelqu’un qui apprécie les bons sous-titres, vous êtes le bienvenu.

Venez dire bonjour, partager vos idées et contribuer à rendre la traduction de sous-titres plus simple pour tous. Vous pouvez aussi consulter notre [page de contribution](../contribute/fr.md) pour trouver d’autres façons de participer.

* **Communauté :** [Rejoindre la communauté](../community/fr.md)
* **Liens du projet :** [GitHub Discussions](https://github.com/MontageSubs/subtitle-translator/discussions) | [Code source](https://github.com/MontageSubs/subtitle-translator)

**Remerciements**

Les contributeurs peuvent être cités sur notre page [Remerciements](../acknowledgements/fr.md). Y figurer, et sous quel nom, ne dépend que de vous : si vous souhaitez y apparaître, ou préférez ne pas y être, dites-le à un mainteneur ou faites-le-nous savoir dans la communauté. Nous ne publions jamais d’informations personnelles sans votre accord.
