# Les outils IA : lequel pour quoi

Prix en France, par mois et TTC, relevés le 31 décembre 2026.

## Commence par ce que tu paies déjà

| Outil | Prix | Le meilleur usage ici |
|---|---|---|
| [Google AI Studio](https://aistudio.google.com) | 0 € | Tous les prompts de ce parcours : analyser une photo, écouter un morceau, écrire une fiche |
| Google AI Pro | 21,99 € | Limites plus hautes dans AI Studio, et la lecture audio de tes textes |
| Claude Max | 108 € | Ce dépôt, le site, les documents longs, les calculs |
| ChatGPT Plus | 23 € | Un second avis, à la place d'un autre outil |

Sources des prix : [Shiftia](https://shiftia.fr/prix-abonnements-ia/), qui dit les avoir relevés le 25 décembre 2026, et [Narrathèque](https://narratheque.io/2026/06/10/prix-abonnement-ia-2026/). Vérifie-les sur ta propre facture.

**Payer les trois coûterait environ 153 € par mois, plus que le budget entier du test.** Ces outils se recouvrent presque complètement pour ce projet. Garde celui que tu utilises vraiment, essaie un mois sans les autres, et mets l'économie dans le papier et les cadres.

## Les outils à ajouter, un par besoin

| Besoin | Outil | Gratuit | À savoir |
|---|---|---|---|
| Monter les vidéos | [CapCut](https://www.capcut.com) | Oui, en 1080p, sans filigrane si rien n'est marqué « Pro » | Les sous-titres automatiques sont payants. Pro : 19,99 $ par mois aux États-Unis. [Source](https://dupple.com/learn/is-capcut-free) |
| Programmer TikTok et Instagram | [Metricool](https://metricool.com) | 1 marque et 20 publications par mois | Suffit pour deux vidéos par semaine sur deux réseaux. Statistiques sur 30 jours. [Source](https://help.metricool.com/en/article/main-differences-between-free-and-paid-plans-bl0v9/) |
| Affiches, cartons d'invitation | [Canva](https://www.canva.com) | Oui, avec des éléments payants signalés | Mets toujours la vraie photo du tableau |
| Suivre les ventes | [Google Sheets](https://sheets.google.com) | Oui | Colonnes prêtes dans `outils/suivi-ventes.csv` |

Rien d'autre n'est utile avant la première vente.

## Ce qui peut être automatisé, et ce qui ne doit pas l'être

| Tâche | Automatiser ? | Comment |
|---|---|---|
| Fiches en français et en anglais | Oui, avec relecture | Prompt 5 |
| Légendes et calendrier des vidéos | Oui, avec relecture | Prompts 9 et 12 |
| Publication à l'heure choisie | Oui | Metricool |
| Calcul des marges | Oui | `outils/calculateur-prix.html` |
| Réponses aux acheteurs | Brouillon seulement | Une personne relit et envoie |
| Déclarations | Non | La personne qui gère vérifie chaque chiffre |
| Peinture et musique | Non | C'est ce que l'acheteur paie |
| Commentaires et messages de prospection en masse | Non | Risque pour le compte, et cela détruit la confiance |

Un acheteur prêt à payer 100 € pour un tableau fait à la main veut sentir une personne derrière. L'automatisation doit libérer du temps pour lui répondre, pas le remplacer.
