# 5. La page d'écoute

**Résultat :** chaque œuvre a une page avec sa musique, et un certificat à signer.

La page est déjà construite dans `outils/page-ecoute/`. Elle marche sans abonnement, sans publicité et sans Gemini.

## Mettre ta première œuvre

1. Télécharge le dépôt et travaille sur cette copie, pas en ligne.
2. Mets la photo et le MP3 dans `outils/page-ecoute/medias/`.
3. Ouvre `oeuvres.js` avec le Bloc-notes et remplace les textes de l'exemple.
4. Ouvre `index.html` : ton œuvre s'affiche et se joue.

Dès que tu as deux œuvres, ajoute `?o=identifiant` à la fin de l'adresse pour choisir celle qui s'ouvre.

## Un point à régler avant de compter sur le QR code

Les règles d'Etsy citent, parmi les pratiques interdites, le fait d'« utiliser un QR code pour diriger des utilisateurs hors de la plateforme ». [Source](https://www.etsy.com/legal/policy/off-platform-transactions/1254654515806) La page ne dit pas si un code glissé avec un tableau déjà payé, menant à une musique et non à une vente, est concerné.

Demande-le au support d'Etsy avant de mettre une œuvre en vente :

> Hello, I sell original watercolours, each with an original piece of music I composed for it. The music is part of the item the buyer pays for on Etsy. May I include in the parcel a card with a QR code that opens a page where the buyer can only listen to that music? The page has no shop link, no prices and no contact form. If this is not allowed, how should I deliver the audio file to the buyer? Thank you.

Garde la réponse écrite. Si elle est négative, le QR code peut servir aux ventes en direct, et il faut une autre livraison de la musique pour Etsy. Dans tous les cas, ne mets sur cette page ni lien de boutique ni prix.

## Publier

Rien ne presse : pour montrer la première œuvre à la famille, le fichier sur ton ordinateur suffit.

- **Pour essayer en ligne :** AI Studio peut publier jusqu'à 2 applications sans carte bancaire, si ton compte est éligible. Un compte qui a déjà eu une facturation Google Cloud peut être refusé. [Source](https://ai.google.dev/gemini-api/docs/aistudio-deploying)
- **Pour un code imprimé sur un tableau vendu :** il faut une adresse qui t'appartient, donc un nom de domaine et un hébergement. C'est la première vraie dépense. Compare les prix de renouvellement, pas seulement celui de la première année.
- **À éviter :** GitHub Pages, dont les règles excluent l'hébergement d'une activité commerciale. [Source](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)

Vérifie aussi quelles mentions légales la page doit afficher.

## Prompt 7 : adapter la page dans Build

Dans **Build**, ouvre le menu **+** puis **Import from GitHub** et choisis ce dépôt. Colle :

```text
Travaille uniquement dans outils/page-ecoute/. C'est une page HTML simple : garde-la sans framework, sans Gemini, sans suivi des visiteurs et sans service extérieur.

Modification demandée : [UNE SEULE CHOSE, par exemple « le fond reprend la teinte du papier de l'aquarelle »].

Conserve :
- le fichier oeuvres.js comme seul endroit où j'ajoute une œuvre ;
- le bouton de lecture utilisable au clavier et au pouce ;
- l'image entière, jamais recadrée ni recolorée ;
- un contraste lisible.

Montre-moi le résultat sur téléphone et explique en 3 phrases ce que tu as changé.
```

## Le certificat

Ouvre `certificat.html`. Sans adresse publique dans `oeuvres.js`, il s'imprime sans QR code. Avec une adresse, le code apparaît. Scanne-le avec deux téléphones avant d'imprimer, puis signez à la main.

## C'est fini quand

- [ ] La musique se lance en un geste sur un iPhone et un Android.
- [ ] Etsy a répondu par écrit au sujet du QR code.
- [ ] L'adresse est définitive avant le premier certificat imprimé.
- [ ] Le fichier audio est aussi conservé à deux endroits.
