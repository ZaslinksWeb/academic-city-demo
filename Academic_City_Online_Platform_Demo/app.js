
console.log("Academic City Online platform demo loaded");

// Sidebar tab switching (for all dashboards)
document.querySelectorAll("[data-panel-target]").forEach(btn => {
  btn.addEventListener("click", () => {
    const targetId = btn.dataset.panelTarget;
    const container = btn.closest(".dashboard-shell");
    if (!container) return;
    container.querySelectorAll(".sidebar-link").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    container.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
    const panel = container.querySelector(`#${targetId}`);
    if (panel) panel.classList.add("active");
  });
});
