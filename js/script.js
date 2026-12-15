// Interações do IndusHub: pesquisa, filtros e modal de informações.
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");
  const machineGrid = document.getElementById("machineGrid");
  const careerGrid = document.getElementById("careerGrid");
  const emptyState = document.getElementById("emptyState");

  // Pesquisa dinâmica na página de máquinas ou profissionais.
  if (searchInput && (machineGrid || careerGrid)) {
    const itemsContainer = machineGrid || careerGrid;
    const itemSelector = machineGrid ? ".machine-item" : ".career-item";

    const filterItems = () => {
      const term = searchInput.value.trim().toLocaleLowerCase("pt-BR");
      let visible = 0;

      itemsContainer.querySelectorAll(itemSelector).forEach(item => {
        const name = (item.dataset.name || item.textContent).toLocaleLowerCase("pt-BR");
        const matches = name.includes(term) && (!machineGrid || item.dataset.category === activeCategory || activeCategory === "todos");
        item.classList.toggle("d-none", !matches);
        if (matches) visible++;
      });

      if (emptyState) emptyState.classList.toggle("d-none", visible !== 0);
    };

    let activeCategory = "todos";
    searchInput.addEventListener("input", filterItems);

    document.querySelectorAll("[data-filter]").forEach(button => {
      button.addEventListener("click", () => {
        document.querySelectorAll("[data-filter]").forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
        activeCategory = button.dataset.filter;
        filterItems();
      });
    });
  }

  // Preenche o modal de detalhes dos equipamentos usando os atributos do botão.
  const infoModal = document.getElementById("infoModal");
  if (infoModal) {
    infoModal.addEventListener("show.bs.modal", event => {
      const trigger = event.relatedTarget;
      document.getElementById("modalTitle").textContent = trigger.dataset.title || "Detalhes";
      document.getElementById("modalInfo").textContent = trigger.dataset.info || "";
    });
  }
});
