const buttons = document.querySelectorAll(".manage-btn");
const detailsSection = document.getElementById("storeDetails");
const storeTitle = document.getElementById("storeTitle");
const storeContent = document.getElementById("storeContent");

const storesInfo = {
  central: {
    title: "Magasin Central",
    content: `
      <ul>
        <li><strong>Gérant:</strong> Pierre Durand</li>
        <li><strong>Valeur Stock:</strong> 2 500 000 FC</li>
        <li><strong>Commandes en attente:</strong> 5</li>
        <li><strong>Livraisons du jour:</strong> 12</li>
        <li><strong>Produits:</strong> Articles divers</li>
      </ul>
    `,
  },
  secondaire: {
    title: "Magasin Secondaire",
    content: `
      <ul>
        <li><strong>Gérant:</strong> Sophie Martin</li>
        <li><strong>Valeur Stock:</strong> 1 200 000 FC</li>
        <li><strong>Commandes en attente:</strong> 2</li>
        <li><strong>Livraisons du jour:</strong> 8</li>
        <li><strong>Produits:</strong> Accessoires et pièces détachées</li>
      </ul>
    `,
  },
  casse: {
    title: "Magasin Casse",
    content: `
      <ul>
        <li><strong>Gérant:</strong> Paul Reconditionnement</li>
        <li><strong>Valeur Stock:</strong> 350 000 FC</li>
        <li><strong>Commandes en attente:</strong> 1</li>
        <li><strong>Livraisons du jour:</strong> 3</li>
        <li><strong>Produits:</strong> Pièces à reconditionner</li>
      </ul>
    `,
  },
};

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const storeKey = btn.getAttribute("data-store");
    const info = storesInfo[storeKey];

    storeTitle.innerHTML = `<i class="bi bi-shop"></i> ${info.title}`;
    storeContent.innerHTML = info.content;
    detailsSection.style.display = "block";
    detailsSection.scrollIntoView({ behavior: "smooth" });
  });
});
