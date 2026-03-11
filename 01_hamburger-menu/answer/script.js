const hamburgerButton = document.querySelector(".hamburger");
const nav = document.querySelector(".nav");
const navLinks = document.querySelectorAll(".nav a");

hamburgerButton.addEventListener("click", () => {
  hamburgerButton.classList.toggle("is-open");
  nav.classList.toggle("is-open");

  const isOpen = nav.classList.contains("is-open");
  hamburgerButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    hamburgerButton.classList.remove("is-open");
    nav.classList.remove("is-open");
    hamburgerButton.setAttribute("aria-expanded", "false");
  });
});
