const manageButtons = document.querySelectorAll(".manage-btn");
const detailSection = document.getElementById("detailSection");
const detailTitle = document.getElementById("detailTitle");
const detailInfo = document.getElementById("detailInfo");

manageButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const boutique = btn.dataset.boutique;
    detailSection.style.display = "block";
    detailTitle.innerHTML = `<i class="bi bi-shop"></i> Détails de la Boutique ${boutique}`;
    detailInfo.textContent = `Informations détaillées et gestion pour la Boutique ${boutique}.`;
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  });
});
