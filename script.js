const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  navLinks.classList.toggle("is-open", !isExpanded);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navLinks.classList.remove("is-open");
  }
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  const formStatus = document.querySelector("#form-status");
  const fields = [
    { input: document.querySelector("#name"), error: document.querySelector("#name-error"), message: "Please enter your name." },
    { input: document.querySelector("#email"), error: document.querySelector("#email-error"), message: "Please enter a valid email address." },
    { input: document.querySelector("#message"), error: document.querySelector("#message-error"), message: "Please add a message." },
  ];

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "";
    formStatus.classList.remove("error");

    let firstInvalidField;
    fields.forEach(({ input, error, message }) => {
      const isValid = input.value.trim() !== "" && input.validity.valid;
      input.setAttribute("aria-invalid", String(!isValid));
      error.textContent = isValid ? "" : message;
      if (!isValid && !firstInvalidField) firstInvalidField = input;
    });

    if (firstInvalidField) {
      formStatus.textContent = "Please correct the highlighted fields.";
      formStatus.classList.add("error");
      firstInvalidField.focus();
      return;
    }

    formStatus.textContent = "Looks good! This demo doesn't send messages yet — connect an email service to receive submissions.";
    contactForm.reset();
    fields.forEach(({ input }) => input.removeAttribute("aria-invalid"));
  });

  fields.forEach(({ input, error }) => {
    input.addEventListener("input", () => {
      if (input.validity.valid && input.value.trim() !== "") {
        input.removeAttribute("aria-invalid");
        error.textContent = "";
      }
    });
  });
}
