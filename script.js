const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

document.querySelectorAll("[data-simple-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.querySelector(".form-message").textContent =
      "Thank you. Our team will review your details and guide you.";
  });
});

document.querySelectorAll("[data-wizard]").forEach((wizard) => {
  const steps = [...wizard.querySelectorAll(".step")];
  const progress = wizard.querySelector(".progress span");
  const prev = wizard.querySelector("[data-prev]");
  const next = wizard.querySelector("[data-next]");
  const submit = wizard.querySelector("[data-submit]");
  const message = wizard.querySelector(".form-message");
  let current = 0;

  const update = () => {
    steps.forEach((step, index) => step.classList.toggle("active", index === current));
    progress.style.width = `${((current + 1) / steps.length) * 100}%`;
    prev.disabled = current === 0;
    prev.classList.toggle("hidden", current === 0);
    next.classList.toggle("hidden", current === steps.length - 1);
    submit.classList.toggle("hidden", current !== steps.length - 1);
    message.textContent = "";
  };

  const currentStepIsValid = () => {
    const fields = [...steps[current].querySelectorAll("input, select")];
    return fields.every((field) => field.reportValidity());
  };

  prev.addEventListener("click", () => {
    current = Math.max(0, current - 1);
    update();
  });

  next.addEventListener("click", () => {
    if (!currentStepIsValid()) return;
    current = Math.min(steps.length - 1, current + 1);
    update();
  });

  wizard.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!currentStepIsValid()) return;
    message.textContent =
      "Thank you. Our team will review your details and guide you on whether you should continue, upgrade, buy new, or port your health insurance.";
    wizard.reset();
    current = 0;
    update();
    message.textContent =
      "Thank you. Our team will review your details and guide you on whether you should continue, upgrade, buy new, or port your health insurance.";
  });

  update();
});

window.addEventListener("load", () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }
});
