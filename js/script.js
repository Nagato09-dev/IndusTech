document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");
  const machineGrid = document.getElementById("machineGrid");
  const careerGrid = document.getElementById("careerGrid");
  const emptyState = document.getElementById("emptyState");

  if (searchInput && (machineGrid || careerGrid)) {
    const container = machineGrid || careerGrid;
    const selector = machineGrid ? ".machine-item" : ".career-item";
    let activeCategory = "todos";
    const normalize = value => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR");

    const updateResults = () => {
      const term = normalize(searchInput.value.trim());
      let visible = 0;
      container.querySelectorAll(selector).forEach(item => {
        const name = normalize(`${item.dataset.name || ""} ${item.textContent}`);
        const categoryMatches = !machineGrid || activeCategory === "todos" || item.dataset.category === activeCategory;
        const matches = name.includes(term) && categoryMatches;
        item.classList.toggle("d-none", !matches);
        if (matches) visible++;
      });
      if (emptyState) emptyState.classList.toggle("d-none", visible > 0);
    };

    searchInput.addEventListener("input", updateResults);
    document.querySelectorAll("[data-filter]").forEach(button => {
      button.addEventListener("click", () => {
        document.querySelectorAll("[data-filter]").forEach(item => {
          const isActive = item === button;
          item.classList.toggle("active", isActive);
          item.setAttribute("aria-pressed", String(isActive));
        });
        activeCategory = button.dataset.filter;
        updateResults();
      });
    });
  }

  const infoModal = document.getElementById("infoModal");
  if (infoModal) {
    infoModal.addEventListener("show.bs.modal", event => {
      const trigger = event.relatedTarget;
      document.getElementById("modalTitle").textContent = trigger.dataset.title || "Detalhes";
      document.getElementById("modalInfo").textContent = trigger.dataset.info || "";
    });
  }
});
