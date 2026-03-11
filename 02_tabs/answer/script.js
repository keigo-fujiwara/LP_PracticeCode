const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const targetId = button.dataset.tab;
    const targetPanel = document.getElementById(targetId);

    tabButtons.forEach((item) => item.classList.remove("is-active"));
    tabPanels.forEach((panel) => panel.classList.remove("is-active"));

    button.classList.add("is-active");
    targetPanel.classList.add("is-active");
  });
});
