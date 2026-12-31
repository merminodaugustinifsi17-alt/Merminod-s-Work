# 6. La boutique Etsy

**Résultat :** 8 œuvres en vente. À commencer après les étapes 3 et 5.

## Avant d'ouvrir

Etsy demande une pièce d'identité valide au même nom que le compte bancaire, un selfie, une carte bancaire et la validation en deux étapes. L'ouverture comporte des frais uniques et non remboursables, dont le montant s'affiche pendant l'inscription. [Source](https://help.etsy.com/hc/fr/articles/115015672808-Comment-ouvrir-une-boutique-Etsy)

Note ce montant avant de payer. S'il fait dépasser le budget décidé ensemble, arrêtez-vous et parlez-en.

Le titulaire du compte doit être la personne désignée par la réponse de l'Urssaf.

## Fixer le prix

Ouvre `outils/calculateur-prix.html`. Les réglages de départ viennent de :

| Frais | Valeur | Source |
|---|---|---|
| Annonce, pour 4 mois | 0,20 $ | [Etsy](https://help.etsy.com/hc/fr/articles/115014483627-Frais-et-taxes-de-vente-sur-Etsy) |
| Transaction | 6,5 %, port compris | [Etsy](https://help.etsy.com/hc/fr/articles/115014483627-Frais-et-taxes-de-vente-sur-Etsy) |
| Publicité hors site | 15 % des ventes qui en viennent | [Etsy](https://help.etsy.com/hc/fr/articles/115014483627-Frais-et-taxes-de-vente-sur-Etsy) |
| Paiement | 4 % + 0,30 € | [Atelier des marges](https://atelierdesmarges.fr/blog/frais-etsy-france-2026-guide-complet), source non officielle |
| Frais réglementaires, France | 1,14 % depuis le 22 juin 2026 | [Les petits poissons](https://lespetitspoissontbleus.fr/frais-exploitation-reglementaires-etsy/), source non officielle |
| TVA sur les frais | 20 % | Hypothèse prudente |
| Cotisations sociales | 13,04 % des recettes | Calcul d'après les [taux 2026](https://entreprendre.service-public.gouv.fr/vosdroits/F23749), régime micro-BNC |

**La publicité hors site change beaucoup le résultat.** Sur un tableau à 100 €, il reste environ 40 € au lieu de 60 €. Cherche le réglage « Offsite Ads » dès l'ouverture et désactive-le si Etsy te le permet.

## Mettre en ligne

1. Commence par une seule œuvre et relis l'annonce sur ton téléphone.
2. Place en premier la photo de l'œuvre entière.
3. Écris clairement que la musique est incluse et comment elle est livrée.
4. Dans les options d'annonce, indique une œuvre faite par toi ou ta famille, sans aide de l'IA pour le tableau ni la musique.
5. Attends un jour, corrige, puis ajoute les autres.

**La vidéo d'une annonce Etsy est muette.** Etsy retire le son à l'envoi. [Source](https://help.etsy.com/hc/en-us/articles/360053206073-How-to-Add-a-Listing-Video) L'acheteur n'y entendra donc pas ta musique avant de commander. Les vidéos de l'étape 7 servent à cela, et le texte de l'annonce doit donner envie sans le son.

## Prompt 8 : relire une annonce comme un acheteur

Joins des captures de ton annonce :

```text
Tu es un acheteur exigeant qui ne connaît pas cette boutique. Voici des captures de l'annonce.

1. Dis en une phrase ce que tu crois recevoir exactement.
2. Liste les questions sans réponse : taille, cadre, papier, délai, retour, musique.
3. Signale toute phrase vague, exagérée ou contradictoire avec les photos.
4. Donne les 3 corrections les plus utiles, dans l'ordre, avec le texte de remplacement.

N'évalue pas mes chances de vendre et n'invente aucun chiffre de marché.
```

## Après une vente

- La personne qui gère remplit une ligne du suivi le jour même.
- L'acheteur a 14 jours pour se rétracter. Gardez l'argent de côté pendant ce délai. [Source](https://www.service-public.gouv.fr/particuliers/vosdroits/F10485)
- Demande à l'acheteur, sans insister : « Qu'est-ce qui vous a décidé ? »

## C'est fini quand

- [ ] Le prix choisi laisse un reste positif, même avec la publicité hors site.
- [ ] Une personne extérieure a compris l'annonce sans explication.
- [ ] Les 8 œuvres sont en ligne.
