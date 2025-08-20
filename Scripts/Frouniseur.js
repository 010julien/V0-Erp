function filterSuppliers(type) {
  document.querySelectorAll(".supplier-card").forEach((card) => {
    if (type === "all" || card.classList.contains(type)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
  document
    .querySelectorAll(".btn-group .btn")
    .forEach((btn) => btn.classList.remove("active"));
  event.target.classList.add("active");
}
