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

function fieldCheck(input, error, message) {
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

function validateUsername() {
  const valid = usernameInput.validity;
  let message = "";

  if (valid.valueMissing) {
    message = "Username is required.";
  } else if (valid.tooShort) {
    message = "Username must be at least 3 characters long.";
  } else if (valid.patternMismatch) {
    message = "Username can only contain letters, numbers, and underscores.";
  }

  return fieldCheck(usernameInput, usernameError, message);
}

function validateEmail() {
  const valid = emailInput.validity;
  let message = "";

  if (valid.valueMissing) {
    message = "Email address is required.";
  } else if (valid.typeMismatch) {
    message = "Please enter a valid email address (e.g., user@example.com).";
  }

  return fieldCheck(emailInput, emailError, message);
}

function validatePassword() {
  const valid = passwordInput.validity;
  let message = "";

  if (valid.valueMissing) {
    message = "Password is required.";
  } else if (valid.tooShort) {
    message = "Password must be at least 8 characters long.";
  } else if (valid.patternMismatch) {
    message = "Password must include uppercase, lowercase, and a number.";
  }

  if (confirmPasswordInput.value !== "") {
    validateConfirmPassword();
  }

  return fieldCheck(passwordInput, passwordError, message);
}

function validateConfirmPassword() {
  const validity = confirmPasswordInput.validity;
  let message = "";

  if (validity.valueMissing) {
    message = "Please confirm your password.";
  } else if (confirmPasswordInput.value !== passwordInput.value) {
    message = "Passwords do not match.";
  }

  return fieldCheck(confirmPasswordInput, confirmPasswordError, message);
}
