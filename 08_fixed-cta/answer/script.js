const fixedCta = document.querySelector(".fixed-cta");
const showPoint = 400;

function toggleFixedCta() {
  if (window.scrollY > showPoint) {
    fixedCta.classList.add("is-visible");
  } else {
    fixedCta.classList.remove("is-visible");
  }
}

window.addEventListener("scroll", toggleFixedCta);
toggleFixedCta();
