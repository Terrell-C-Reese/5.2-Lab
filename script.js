const registrationForm = document.getElementById("registrationForm");
const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

const usernameError = document.getElementById("usernameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");
const formStatus = document.getElementById("formStatus");

window.addEventListener("DOMContentLoaded", function () {
  const savedUsername = localStorage.getItem("userSaved");
  if (savedUsername) {
    usernameInput.value = savedUsername;
    validateUsername();
  }
});

function setFieldState(input, error, message) {
  error.textContent = message;
  if (message) {
    input.classList.add("invalid");
    input.classList.remove("valid");
    return false;
  } else {
    input.classList.remove("invalid");
    input.classList.add("valid");
    return true;
  }
}