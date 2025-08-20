const form = document.getElementById("addBoutiqueForm");
const boutiqueList = document.getElementById("boutiqueList");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("boutiqueName").value;
  let manager = document.getElementById("boutiqueManager").value;
  let desc = document.getElementById("boutiqueDescription").value;

  let col = document.createElement("div");
  col.className = "col-md-6";
  col.innerHTML = `
    <div class="item-card">
      <h6><i class="bi bi-shop text-primary"></i> ${name}</h6>
      <p class="mb-1 text-muted">${desc} - <small>Gérant: ${manager}</small></p>
      <div class="actions">
        <i class="bi bi-pencil-square text-primary"></i>
        <i class="bi bi-trash text-danger"></i>
      </div>
    </div>
  `;

  boutiqueList.appendChild(col);
  form.reset();
});
