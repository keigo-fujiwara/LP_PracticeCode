const accordionButtons = document.querySelectorAll(".accordion-question");

accordionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const accordionItem = button.closest(".accordion-item");
    accordionItem.classList.toggle("is-open");

    const isOpen = accordionItem.classList.contains("is-open");
    button.setAttribute("aria-expanded", String(isOpen));
  });
});
