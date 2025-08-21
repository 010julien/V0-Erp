const reports = [
  {
    id: "RPT-INV-001",
    type: "inventaire",
    title: "Inventaire Boutique A – Janvier 2024",
    site: "Site Principal • Boutique A",
    periodLabel: "Période: Janvier 2024",
    createdAt: "2024-01-20",
    status: "Généré",
  },
  {
    id: "RPT-VTE-002",
    type: "ventes",
    title: "Ventes – Semaine 03",
    site: "Boutique B",
    periodLabel: "Période: 15-21 Jan 2024",
    createdAt: "2024-01-21",
    status: "Généré",
  },
  {
    id: "RPT-FIN-003",
    type: "financiers",
    title: "Compte de Résultat – Janvier 2024",
    site: "Site Principal",
    periodLabel: "Période: Janvier 2024",
    createdAt: "2024-01-22",
    status: "Généré",
  },
  {
    id: "RPT-STK-004",
    type: "stock",
    title: "Mouvements de Stock – Q1 2024",
    site: "Tous sites",
    periodLabel: "Période: T1 2024",
    createdAt: "2024-04-05",
    status: "Généré",
  },
];

let exportsThisMonth = 23,
  prints = 18,
  scheduled = 5;

// ======== Helpers dates ========
const toDate = (d) => (d instanceof Date ? d : new Date(d + "T00:00:00"));
const fmtDate = (d) => new Date(d).toLocaleDateString("fr-FR");
function periodRange(key) {
  const now = new Date();
  const start = new Date(now),
    end = new Date(now);
  if (key === "today") {
    /* start & end today */
  } else if (key === "yesterday") {
    start.setDate(start.getDate() - 1);
    end.setDate(end.getDate() - 1);
  } else if (key === "week") {
    const day = now.getDay() || 7;
    start.setDate(now.getDate() - day + 1);
  } else if (key === "month") {
    start.setDate(1);
  } else if (key === "quarter") {
    const qStartMonth = Math.floor(now.getMonth() / 3) * 3;
    start.setMonth(qStartMonth, 1);
  } else if (key === "year") {
    start.setMonth(0, 1);
  }
  return {
    start: new Date(start.setHours(0, 0, 0, 0)),
    end: new Date(end.setHours(23, 59, 59, 999)),
  };
}

// ======== Rendu ========
const listEl = document.getElementById("reportsList");
const kpiGenerated = document.getElementById("kpi-generated");
const kpiExports = document.getElementById("kpi-exports");
const kpiPrints = document.getElementById("kpi-prints");
const kpiScheduled = document.getElementById("kpi-scheduled");

function renderKPIs() {
  kpiGenerated.textContent = reports.length;
  kpiExports.textContent = exportsThisMonth;
  kpiPrints.textContent = prints;
  kpiScheduled.textContent = scheduled;
}

function badgeFor(type) {
  const map = {
    inventaire: ["Inventaire", "secondary"],
    ventes: ["Ventes", "dark"],
    financiers: ["Financier", "primary"],
    stock: ["Stock", "warning"],
  };
  const [label, color] = map[type] || ["Rapport", "secondary"];
  return `<span class="badge bg-${color} badge-rounded ms-2">${label}</span>`;
}

function reportCard(r) {
  return `
      <div class="report-card">
        <div class="d-flex flex-wrap justify-content-between align-items-start gap-2">
          <div>
            <div class="h5 mb-1">${r.title} ${badgeFor(
    r.type
  )} <span class="badge bg-dark-subtle text-dark-emphasis badge-rounded ms-2">${
    r.status
  }</span></div>
            <div class="text-muted small">${r.site} • ${r.periodLabel}</div>
            <div class="text-muted small">Créé le: ${fmtDate(r.createdAt)}</div>
          </div>
          <div class="d-flex flex-wrap gap-2">
            <button class="btn btn-outline-secondary btn-sm btn-icon" onclick="onView('${
              r.id
            }')"><i class='bi bi-eye'></i> Voir</button>
            <button class="btn btn-outline-secondary btn-sm btn-icon" onclick="onPrint('${
              r.id
            }')"><i class='bi bi-printer'></i> Imprimer</button>
            <button class="btn btn-outline-secondary btn-sm btn-icon" onclick="onExport('${
              r.id
            }','PDF')"><i class='bi bi-filetype-pdf'></i> PDF</button>
            <button class="btn btn-outline-secondary btn-sm btn-icon" onclick="onExport('${
              r.id
            }','Excel')"><i class='bi bi-filetype-xls'></i> Excel</button>
            <button class="btn btn-outline-secondary btn-sm btn-icon" onclick="onExport('${
              r.id
            }','CSV')"><i class='bi bi-filetype-csv'></i> CSV</button>
          </div>
        </div>
      </div>`;
}

function applyFilters() {
  const activeType = document.querySelector(".pill-nav .btn.active").dataset
    .type;
  const periodKey = document.getElementById("filter-period").value;
  const site = document.getElementById("filter-site").value;
  const startVal = document.getElementById("filter-start").value;
  const endVal = document.getElementById("filter-end").value;

  let range = null;
  if (periodKey !== "custom") range = periodRange(periodKey);
  else if (startVal && endVal)
    range = {
      start: toDate(startVal),
      end: new Date(toDate(endVal).setHours(23, 59, 59, 999)),
    };

  const filtered = reports.filter((r) => {
    if (activeType !== "all" && r.type !== activeType) return false;
    if (site !== "all" && !r.site.includes(site)) return false;
    if (range) {
      const d = toDate(r.createdAt);
      if (d < range.start || d > range.end) return false;
    }
    return true;
  });

  listEl.innerHTML =
    filtered.map(reportCard).join("") ||
    `<div class='text-center text-muted p-5'>Aucun rapport trouvé avec ces filtres.</div>`;
}

// ======== Actions ========
function onView(id) {
  alert("Ouverture du rapport " + id + " (prévisualisation simulée)");
}
function onPrint(id) {
  prints++;
  renderKPIs();
  alert("Impression du rapport " + id + " (simulée)");
}
function onExport(id, fmt) {
  exportsThisMonth++;
  renderKPIs();
  alert("Export " + fmt + " du rapport " + id + " (simulé)");
}
window.onView = onView;
window.onPrint = onPrint;
window.onExport = onExport;

// ======== Events UI ========
document.querySelectorAll(".pill-nav .btn").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    document
      .querySelectorAll(".pill-nav .btn")
      .forEach((b) => b.classList.remove("active"));
    e.currentTarget.classList.add("active");
    applyFilters();
    window.scrollTo({
      top: document.getElementById("reportsList").offsetTop - 80,
      behavior: "smooth",
    });
  });
});

["filter-period", "filter-site", "filter-start", "filter-end"].forEach((id) => {
  document.getElementById(id).addEventListener("change", () => {
    // si période personnalisée non sélectionnée, on vide les dates custom pour éviter la confusion
    if (
      id === "filter-period" &&
      document.getElementById("filter-period").value !== "custom"
    ) {
      document.getElementById("filter-start").value = "";
      document.getElementById("filter-end").value = "";
    }
    applyFilters();
  });
});

// Nouveau rapport - toggle programmation
document.getElementById("scheduleSwitch").addEventListener("change", (e) => {
  document
    .getElementById("scheduleGroup")
    .classList.toggle("d-none", !e.target.checked);
});

// Nouveau rapport - création
document.getElementById("createReportBtn").addEventListener("click", () => {
  const form = document.getElementById("newReportForm");
  const fd = new FormData(form);
  const type = fd.get("type");
  const site = fd.get("site");
  const period = fd.get("period");
  const start = fd.get("start");
  const end = fd.get("end");
  const scheduledFlag = fd.get("scheduled") === "on";
  const frequency = fd.get("frequency");

  // validations simples
  if (period === "custom" && (!start || !end)) {
    alert("Veuillez sélectionner une date de début et de fin.");
    return;
  }

  const id =
    "RPT-" +
    type.substring(0, 3).toUpperCase() +
    "-" +
    Math.random().toString(36).slice(2, 6).toUpperCase();
  const titleMap = {
    inventaire: "Inventaire",
    ventes: "Ventes",
    financiers: "Compte",
    stock: "Mouvements de Stock",
  };
  const title = `${titleMap[type] || "Rapport"} – ${new Date().toLocaleString(
    "fr-FR",
    { year: "numeric", month: "long" }
  )}`;
  const periodLabel =
    period === "custom" && start && end
      ? `Période: ${fmtDate(start)} – ${fmtDate(end)}`
      : `Période: ${
          document.querySelector(
            '#newReportForm select[name="period"] option:checked'
          ).textContent
        }`;

  reports.unshift({
    id,
    type,
    title,
    site,
    periodLabel,
    createdAt: new Date(),
    status: "Généré",
  });
  if (scheduledFlag) {
    scheduled++;
  }
  form.reset();
  const modal = bootstrap.Modal.getInstance(
    document.getElementById("newReportModal")
  );
  modal.hide();
  renderKPIs();
  applyFilters();
});

// ======== Init ========
renderKPIs();
applyFilters();
