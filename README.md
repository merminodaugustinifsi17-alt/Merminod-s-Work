# Aquarelles et musique : le parcours

Une aquarelle peinte à la main, une musique originale composée pour elle, vendues ensemble en ligne. Ce dépôt contient le chemin à suivre, les prompts à coller dans Google AI Studio et les premiers outils.

**Le test proposé :** 8 œuvres, trois mois de vente, 150 € au maximum. Le tableau et la musique restent faits à la main. L'IA aide pour les textes, les outils et l'organisation.

## Commence ici

L'ordre choisi : la musique, puis TikTok, puis Instagram, puis la boutique.

1. **Un premier morceau**, avec l'[étape 1](etapes/1-premiere-oeuvre.md). Fais-le écouter avant d'écrire les autres.
2. **Une dizaine de morceaux** de deux minutes au maximum, avec le [guide de direction artistique](guides/direction-artistique.md). Les huit meilleurs iront dans le test.
3. **TikTok, puis Instagram**, avec le [guide des réseaux](guides/tiktok-instagram.md). Aucun tableau n'est montré avant l'accord de la peintre.
4. **Dix conversations** avec des acheteurs possibles, avec le [guide du public](guides/public-et-expositions.md), avant toute dépense.

| Étape | Qui | Résultat attendu | Coût |
|---|---|---|---|
| [1. La première œuvre](etapes/1-premiere-oeuvre.md) | Peintre et compositeur | Un tableau et sa musique, prêts à montrer | 0 € |
| [2. L'accord de la famille](etapes/2-accord-famille.md) | Tous les trois | Une page signée : rôles, partage, budget | 0 € |
| [3. Les démarches](etapes/3-demarches.md) | Gestion | Activité déclarée, suivi des comptes prêt | 0 € prévu |
| [4. Les photos et les fiches](etapes/4-photos-et-fiches.md) | Compositeur | 8 fiches en français et en anglais | 0 € |
| [5. La page d'écoute](etapes/5-page-ecoute.md) | Compositeur | Une page par œuvre et son certificat | Nom de domaine et hébergement, prix à vérifier |
| [6. La boutique Etsy](etapes/6-boutique-etsy.md) | Compositeur et gestion | 8 œuvres en vente | Environ 1,50 € d'annonces, plus les frais d'ouverture |
| [7. Les vidéos](etapes/7-videos.md), dès les premiers morceaux | Peintre et compositeur | Deux vidéos courtes par semaine | 0 € |
| [8. Le bilan](etapes/8-bilan.md) | Tous les trois | Continuer, corriger ou arrêter | 0 € |

Les étapes 2, 3 et 7 avancent pendant que la musique s'écrit. Aucune vente avant la fin de l'étape 3.

## Les guides

- [Les outils IA](guides/outils-ia.md) : lequel pour quoi, les prix, ce qui peut être automatisé.
- [TikTok, puis Instagram](guides/tiktok-instagram.md) : le compte, les idées de vidéos, le rythme.
- [Trouver le public](guides/public-et-expositions.md) : public catholique, Paris, acheteurs étrangers, expositions.
- [La direction artistique](guides/direction-artistique.md) : trois directions, dix morceaux, des pistes pour améliorer l'idée.

## Les outils déjà prêts

Télécharge le dépôt (bouton vert **Code**, puis **Download ZIP**), décompresse-le et ouvre les fichiers dans ton navigateur.

- `outils/calculateur-prix.html` : ce qu'il reste sur une vente, et combien de ventes il faut par mois.
- `outils/page-ecoute/index.html` : la page que l'acheteur ouvre pour écouter la musique.
- `outils/page-ecoute/certificat.html` : le certificat à imprimer et à signer.
- `outils/suivi-ventes.csv` : les colonnes du suivi, à importer dans un Google Sheet privé.

## Google AI Studio en bref

Informations vérifiées le 31 décembre 2026.

- **Sans abonnement :** le site [aistudio.google.com](https://aistudio.google.com) donne chaque jour un quota modeste, avec les modèles Gemini Helium et Gemini Hydrogen. Cela suffit pour essayer les prompts de ce parcours. [Source](https://aistudio.google.com/docs/google-ai-plans)
- **Avec Google AI Pro :** les limites montent dans AI Studio et d'autres modèles s'ouvrent, dont Nano Banana 3 pour les images. L'abonnement ne couvre pas les applications extérieures qui utilisent une clé API. Il donne 10 $ de crédits API par mois, à activer séparément. [Source](https://aistudio.google.com/docs/google-ai-plans)
- **Ce qui est toujours payant par l'API :** les images, la vidéo et la musique générées. Rien dans ce parcours n'en a besoin. [Source](https://aistudio.google.com/docs/pricing)
- **Playground :** pour les textes, les images et les sons que tu lui donnes à analyser. **Build :** pour fabriquer une petite application à partir d'une description.
- **Une limite importante en Europe :** une application qui appelle Gemini et que tu proposes à d'autres personnes doit utiliser le service payant. Garde donc tes applications Gemini pour toi. La page d'écoute n'appelle pas Gemini. [Source](https://ai.google.dev/terms)

Si AI Studio propose d'ajouter une carte ou une clé payante, arrête-toi : ce parcours n'en a pas besoin.

## Ce dépôt est public

Tout le monde peut le lire. N'y mets ni adresse, ni téléphone, ni pièce d'identité, ni chiffres de vente, ni photo des tableaux, ni musique inédite. Garde-les dans ton Drive. Un dossier nommé `prive/` est ignoré par Git, mais un envoi depuis le site de GitHub ne tient pas compte de cette protection.

## L'indépendance financière, honnêtement

À 100 € le tableau, il resterait environ 60 € par vente à partager, avant impôt sur le revenu. Pour dégager 1 000 € par mois à partager, il faudrait environ 17 ventes par mois, donc 17 aquarelles et 17 musiques. Le test dira si quelqu'un achète, pas si le projet peut faire vivre la famille. Les reproductions, qui se vendent plusieurs fois, ne valent la peine d'être étudiées qu'après de premières ventes.
