const beforeForm = document.querySelector("#before-form");
const beforeErrors = document.querySelector("#before-errors");
const beforeErrorList = document.querySelector("#before-error-list");

const afterForm = document.querySelector("#after-form");
const afterEmail = document.querySelector("#after-email");
const afterPassword = document.querySelector("#after-password");
const afterConfirm = document.querySelector("#after-confirm");
const afterSubmit = document.querySelector("#after-submit");
const afterSuccess = document.querySelector("#after-success");

const emailMessage = document.querySelector("#after-email-message");
const confirmMessage = document.querySelector("#after-confirm-message");
const checklistItems = document.querySelectorAll("#password-checklist li");

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function getPasswordState(value) {
  return {
    length: value.length >= 8,
    number: /\d/.test(value),
    uppercase: /[A-Z]/.test(value)
  };
}

function isPasswordValid(value) {
  const state = getPasswordState(value);
  return state.length && state.number && state.uppercase;
}

function setFieldState(input, messageElement, isValid, message) {
  const field = input.closest(".validated-field");
  const icon = field.querySelector(".state-icon");
  const hasValue = input.value.trim().length > 0;

  field.classList.toggle("is-valid", hasValue && isValid);
  field.classList.toggle("is-invalid", hasValue && !isValid);
  input.setAttribute("aria-invalid", String(hasValue && !isValid));

  if (icon) {
    icon.textContent = hasValue ? (isValid ? "✓" : "!") : "";
  }

  if (messageElement) {
    messageElement.textContent = hasValue && !isValid ? message : "";
    messageElement.classList.toggle("is-visible", hasValue && !isValid);
  }
}

function updatePasswordChecklist() {
  const state = getPasswordState(afterPassword.value);

  checklistItems.forEach((item) => {
    const rule = item.dataset.rule;
    const isMet = state[rule];
    const marker = item.querySelector("span");

    item.classList.toggle("is-met", isMet);
    marker.textContent = isMet ? "✓" : "○";
  });

  const field = afterPassword.closest(".validated-field");
  const icon = document.querySelector("#after-password-icon");
  const hasValue = afterPassword.value.length > 0;
  const valid = isPasswordValid(afterPassword.value);

  field.classList.toggle("is-valid", hasValue && valid);
  field.classList.toggle("is-invalid", hasValue && !valid);
  afterPassword.setAttribute("aria-invalid", String(hasValue && !valid));
  icon.textContent = hasValue ? (valid ? "✓" : "!") : "";
}

function validateAfterForm() {
  const emailValid = isValidEmail(afterEmail.value);
  const passwordValid = isPasswordValid(afterPassword.value);
  const confirmValid = afterConfirm.value.length > 0 && afterConfirm.value === afterPassword.value;

  setFieldState(
    afterEmail,
    emailMessage,
    emailValid,
    "Enter a valid email address, like name@example.com."
  );

  updatePasswordChecklist();

  setFieldState(
    afterConfirm,
    confirmMessage,
    confirmValid,
    "Passwords do not match."
  );

  afterSubmit.disabled = !(emailValid && passwordValid && confirmValid);
  afterSuccess.hidden = true;
}

function getBeforeErrors() {
  const errors = [];
  const email = document.querySelector("#before-email").value;
  const password = document.querySelector("#before-password").value;
  const confirm = document.querySelector("#before-confirm").value;

  if (!isValidEmail(email)) {
    errors.push("Invalid input");
  }

  if (!isPasswordValid(password)) {
    errors.push("Password error");
  }

  if (confirm !== password || confirm.length === 0) {
    errors.push("Something went wrong");
  }

  return errors;
}

beforeForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const errors = getBeforeErrors();
  beforeErrorList.innerHTML = "";

  errors.forEach((error) => {
    const item = document.createElement("li");
    item.textContent = error;
    beforeErrorList.append(item);
  });

  beforeErrors.hidden = errors.length === 0;
});

[afterEmail, afterPassword, afterConfirm].forEach((input) => {
  input.addEventListener("input", validateAfterForm);
  input.addEventListener("blur", validateAfterForm);
});

afterForm.addEventListener("submit", (event) => {
  event.preventDefault();

  validateAfterForm();

  if (!afterSubmit.disabled) {
    afterSuccess.hidden = false;
  }
});

validateAfterForm();
