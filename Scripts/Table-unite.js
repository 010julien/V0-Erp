function showDetails(nom, gerant, stock, ventes, besoins, inventaire) {
  document.getElementById("detailTitle").innerText = nom;
  document.getElementById("detailGerant").innerText = gerant;
  document.getElementById("detailStock").innerText = stock;
  document.getElementById("detailVentes").innerText = ventes;
  document.getElementById("detailBesoins").innerText = besoins;
  document.getElementById("detailInventaire").innerText = inventaire;

  document.getElementById("detailsSection").style.display = "block";
  document
    .getElementById("detailsSection")
    .scrollIntoView({ behavior: "smooth" });
}
