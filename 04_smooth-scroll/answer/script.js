const scrollLinks = document.querySelectorAll(".scroll-link");
const header = document.querySelector(".site-header");

scrollLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    const targetSelector = link.getAttribute("href");
    const targetElement = document.querySelector(targetSelector);
    const headerHeight = header.offsetHeight;
    const targetPosition = targetElement.offsetTop - headerHeight - 12;

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth",
    });
  });
});
