const numbers = document.querySelectorAll(".number");
const statsSection = document.querySelector(".stats-section");
let hasStarted = false;

function startCountup(element) {
  const targetValue = Number(element.dataset.target);
  const duration = 1600;
  const stepTime = 16;
  const totalSteps = Math.ceil(duration / stepTime);
  const increment = targetValue / totalSteps;
  let currentValue = 0;

  const timer = setInterval(() => {
    currentValue += increment;

    if (currentValue >= targetValue) {
      element.textContent = String(targetValue);
      clearInterval(timer);
      return;
    }

    element.textContent = String(Math.floor(currentValue));
  }, stepTime);
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting || hasStarted) {
      return;
    }

    hasStarted = true;
    numbers.forEach((number) => startCountup(number));
    observer.unobserve(statsSection);
  });
}, {
  threshold: 0.3,
});

observer.observe(statsSection);
