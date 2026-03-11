const openButton = document.querySelector(".open-modal-button");
const closeButton = document.querySelector(".close-modal-button");
const modal = document.querySelector(".modal");
const modalOverlay = document.querySelector(".modal-overlay");

function openModal() {
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
}

openButton.addEventListener("click", openModal);
closeButton.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", closeModal);
