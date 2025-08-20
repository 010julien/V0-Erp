function showSection(section) {
  // cacher toutes les sections
  document
    .querySelectorAll(".details-section")
    .forEach((el) => (el.style.display = "none"));
  // désactiver tous les onglets
  document
    .querySelectorAll(".tab-btn")
    .forEach((btn) => btn.classList.remove("active"));
  // afficher la section cliquée
  document.getElementById(section + "Section").style.display = "block";
  // activer l’onglet
  //   event.target.classList.add("active");
}
