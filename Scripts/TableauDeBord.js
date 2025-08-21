// Récupérer tous les liens du aside
const navLinks = document.querySelectorAll("aside .nav-link");
const currentPage = window.location.pathname.split("/").pop(); // ex: "ventes.html"

navLinks.forEach((link) => {
  let linkPage = link.getAttribute("href");
  if (linkPage === currentPage) {
    link.classList.add("active"); // Marquer actif la page courante
  } else {
    link.classList.remove("active");
  }
});
