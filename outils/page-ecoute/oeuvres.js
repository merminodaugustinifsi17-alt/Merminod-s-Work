// Le seul fichier à modifier pour ajouter une œuvre.
// Mets l'image et la musique dans le dossier « medias », puis recopie un bloc { ... }.
window.ATELIER = {
  nom: "Nom de l'atelier",
  // Adresse publique de cette page, par exemple "https://ton-domaine.fr/ecoute/".
  // Laisse vide tant qu'elle n'est pas définitive : aucun QR code ne sera créé.
  adresse: "",
  oeuvres: [
    {
      id: "exemple",                       // sans espace ni accent, ne change plus après la vente
      titre: "Œuvre d'exemple",
      image: "medias/exemple.svg",
      description: "Dessin de démonstration : un horizon et un soleil.", // lu aux personnes malvoyantes
      musique: "medias/exemple.wav",       // un MP3 convient très bien
      peintre: "Nom de la peintre",
      compositeur: "Nom du compositeur",
      annee: "2027",
      technique: "Aquarelle sur papier",
      format: "30 × 40 cm",
      texte: "Trois phrases sur le lieu, la lumière et ce que la musique a cherché à en garder. Ce son et ce dessin sont des exemples à remplacer."
    }
  ]
};
