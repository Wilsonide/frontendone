const form = document.getElementById("contact-form");
const successMessage = document.getElementById("success-message");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  // Get form fields
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const subject = document.getElementById("subject");
  const message = document.getElementById("message");

  // Get error display elements
  const errorName = document.getElementById("error-name");
  const errorEmail = document.getElementById("error-email");
  const errorSubject = document.getElementById("error-subject");
  const errorMessage = document.getElementById("error-message");

  // Reset previous errors
  errorName.textContent = "";
  errorEmail.textContent = "";
  errorSubject.textContent = "";
  errorMessage.textContent = "";
  successMessage.classList.add("hidden");

  let isValid = true;

  // Validation
  if (name.value.trim() === "") {
    errorName.textContent = "Full name is required.";
    isValid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email.value.trim() === "") {
    errorEmail.textContent = "Email is required.";
    isValid = false;
  } else if (!emailPattern.test(email.value)) {
    errorEmail.textContent = "Enter a valid email address.";
    isValid = false;
  }

  if (subject.value.trim() === "") {
    errorSubject.textContent = "Subject is required.";
    isValid = false;
  }

  if (message.value.trim().length < 10) {
    errorMessage.textContent = "Message must be at least 10 characters.";
    isValid = false;
  }

  // If valid, show success message
  if (isValid) {
    successMessage.classList.remove("hidden");
    form.reset();
  }
});
