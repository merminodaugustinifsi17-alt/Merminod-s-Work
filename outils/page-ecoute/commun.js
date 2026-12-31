// Trouve l'œuvre demandée dans l'adresse (?o=identifiant).
window.trouverOeuvre = function () {
  const id = new URLSearchParams(location.search).get("o");
  const liste = window.ATELIER.oeuvres;
  if (id === null) return liste.length === 1 ? liste[0] : null;
  return liste.find((o) => o.id === id) || null;
};
