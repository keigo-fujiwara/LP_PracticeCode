const form = document.querySelector(".contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const successMessage = document.querySelector(".success-message");
const nameError = document.querySelector('[data-error-for="name"]');
const emailError = document.querySelector('[data-error-for="email"]');

function resetError() {
  nameError.textContent = "";
  emailError.textContent = "";
  successMessage.textContent = "";
  nameInput.classList.remove("is-error");
  emailInput.classList.remove("is-error");
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  resetError();

  const nameValue = nameInput.value.trim();
  const emailValue = emailInput.value.trim();
  let hasError = false;

  if (nameValue === "") {
    nameError.textContent = "お名前を入力してください。";
    nameInput.classList.add("is-error");
    hasError = true;
  }

  if (emailValue === "") {
    emailError.textContent = "メールアドレスを入力してください。";
    emailInput.classList.add("is-error");
    hasError = true;
  } else if (!isValidEmail(emailValue)) {
    emailError.textContent = "メールアドレスの形式を確認してください。";
    emailInput.classList.add("is-error");
    hasError = true;
  }

  if (hasError) {
    return;
  }

  successMessage.textContent = "送信完了です。お問い合わせありがとうございます。";
  form.reset();
});
