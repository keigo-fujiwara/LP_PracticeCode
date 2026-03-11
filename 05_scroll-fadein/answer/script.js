const fadeItems = document.querySelectorAll(".fade-item");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) {
      return;
    }

    entry.target.classList.add("is-visible");
    observer.unobserve(entry.target);
  });
}, {
  threshold: 0.2,
});

fadeItems.forEach((item) => {
  observer.observe(item);
});
