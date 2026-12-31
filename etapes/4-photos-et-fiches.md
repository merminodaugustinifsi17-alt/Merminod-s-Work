# 4. Les photos et les fiches

**Résultat :** 8 œuvres avec leurs photos et leurs textes, en français et en anglais.

## Les photos

Pour chaque tableau, prends cinq vraies photos : l'œuvre entière, un détail du papier, la signature, le tableau dans une pièce, le tableau tenu en main pour donner l'échelle.

Etsy a annoncé en octobre 2026 que chaque annonce devra montrer au moins une photo non retouchée de l'objet réel, sur un vrai fond. Les images aidées par l'IA restent permises en complément si elles représentent fidèlement l'objet. [Source](https://ppc.land/etsy-forces-sellers-to-show-one-unaltered-photo-in-every-listing/)

Mon conseil : n'utilise aucune image générée pendant le test. De vraies photos évitent toute confusion sur ce que l'acheteur reçoit.

## Prompt 5 : la fiche d'une œuvre

Joins la photo et colle :

```text
Rédige la fiche de vente d'une aquarelle originale accompagnée d'une musique originale.

Faits, à ne jamais modifier ni compléter :
- Titre : [TITRE]
- Dimensions de la feuille : [L × H en cm]
- Papier et technique : [PAPIER]
- Année : [ANNÉE]
- Encadrée ou non : [OUI/NON]
- Ce que la peintre en dit : [SES MOTS]
- La musique : [DURÉE, INSTRUMENT, INTENTION]
- Comment l'acheteur reçoit la musique : [MÉTHODE]

Écris :
1. Un titre français et un titre anglais, clairs, de moins de 100 caractères.
2. Une description française de 120 à 160 mots. Les deux premières phrases disent ce que l'on voit et ce que l'on reçoit. Viennent ensuite l'histoire du tableau, la musique, puis les faits en liste.
3. La même description en anglais naturel, pas une traduction mot à mot.
4. 13 mots-clés anglais de 20 caractères au maximum, que quelqu'un taperait vraiment.
5. Un texte de 3 phrases pour la page d'écoute.
6. Une description de l'image pour une personne malvoyante.

Interdits : promesse d'investissement, « chef-d'œuvre », rareté inventée, avis client, lieu ou émotion que je n'ai pas donnés.
Termine par « À vérifier » : tout ce dont tu n'es pas certain.
```

Relis chaque dimension avec une règle à la main. Une erreur de taille peut entraîner un retour.

## Prompt 6 : fabriquer ton atelier de fiches

À faire seulement si tu trouves le copier-coller pénible. Dans AI Studio, ouvre **Build** :

```text
Crée une application web en français, pour mon usage personnel, nommée « Atelier de fiches ».

Je dépose la photo d'une aquarelle et je remplis : titre, dimensions, papier, année, encadrement, mots de la peintre, description de la musique, méthode de livraison de la musique.

L'application utilise Gemini avec un modèle du niveau gratuit pour proposer : titres français et anglais, descriptions française et anglaise, 13 mots-clés anglais de 20 caractères au maximum, texte de 3 phrases, description de l'image pour malvoyants.

Contraintes :
- Les faits que je saisis s'affichent tels quels et ne sont jamais modifiés par Gemini.
- Chaque texte proposé est modifiable et possède un bouton « Copier ».
- Affiche une liste « À vérifier » avant les textes.
- Compte les caractères des mots-clés et signale ceux qui dépassent 20.
- Un bouton exporte la fiche en fichier texte.
- N'enregistre rien en ligne, n'ajoute ni compte ni base de données.
- N'utilise aucun modèle payant et ne génère aucune image.
- Interface sobre, lisible sur téléphone.
```

Garde cette application privée et ne la publie pas : en Europe, une application Gemini proposée à d'autres personnes doit passer par le service payant.

## C'est fini quand

- [ ] Chaque œuvre a 5 vraies photos, dont une sans aucune retouche.
- [ ] La peintre a relu ce qui est dit de ses tableaux.
- [ ] Toutes les dimensions ont été revérifiées.
