const sliderTrack = document.querySelector(".slider-track");
const slides = document.querySelectorAll(".slide");
const prevButton = document.querySelector(".prev-button");
const nextButton = document.querySelector(".next-button");
let currentIndex = 0;

function updateSlider() {
  sliderTrack.style.transform = "translateX(-" + currentIndex * 100 + "%)";
}

nextButton.addEventListener("click", () => {
  currentIndex += 1;

  if (currentIndex >= slides.length) {
    currentIndex = 0;
  }

  updateSlider();
});

prevButton.addEventListener("click", () => {
  currentIndex -= 1;

  if (currentIndex < 0) {
    currentIndex = slides.length - 1;
  }

  updateSlider();
});
