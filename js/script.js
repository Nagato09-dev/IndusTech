document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");
  const machineGrid = document.getElementById("machineGrid");
  const careerGrid = document.getElementById("careerGrid");
  const emptyState = document.getElementById("emptyState");

  if (searchInput && (machineGrid || careerGrid)) {
    const container = machineGrid || careerGrid;
    const selector = machineGrid ? ".machine-item" : ".career-item";
    let activeCategory = "todos";

    const updateResults = () => {
      const term = searchInput.value.trim().toLocaleLowerCase("pt-BR");
      let visible = 0;
      container.querySelectorAll(selector).forEach(item => {
        const name = (item.dataset.name || item.textContent).toLocaleLowerCase("pt-BR");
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
        document.querySelectorAll("[data-filter]").forEach(item => item.classList.remove("active"));
        button.classList.add("active");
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
