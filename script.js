// Faqja punon edhe pa JavaScript. Skripti bën vetëm dy gjëra:
// 1. shënon seksionin aktiv në menu, 2. vë në punë shembullin te rasti PISA Praktik.

(() => {
  const links = [...document.querySelectorAll(".menu a")];
  if (!links.length) return;
  const sections = links.map((link) => document.querySelector(link.hash));

  function update() {
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    let active = -1;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= window.innerHeight / 3) active = i;
    });
    if (atEnd) active = sections.length - 1;
    links.forEach((link, i) => {
      if (i === active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
})();

(() => {
  const demo = document.getElementById("demo");
  if (!demo) return;

  const steps = [
    {
      context: "Drini dëshiron të blejë atlete. Çmimi është 80 €, dhe dyqani ofron 25% zbritje.",
      question: "Sa paguan Drini për atletet pas zbritjes?",
      answers: ["20 €", "55 €", "60 €", "75 €"],
      right: 2,
      good: "Saktë. 25% e 80 € është 20 €, pra 80 − 20 = 60 €.",
      hint: "Jo ende. 25% është një e katërta e çmimit. Gjeje zbritjen dhe hiqe nga 80 €.",
    },
    {
      context: "Familja e Besës harxhoi 350 kWh rrymë këtë muaj. Çmimi (i thjeshtuar) është 0,09 € për 1 kWh.",
      question: "Sa është fatura e rrymës për këtë muaj?",
      answers: ["3,15 €", "315 €", "35,90 €", "31,50 €"],
      right: 3,
      good: "Saktë. 350 × 0,09 € = 31,50 €.",
      hint: "Jo ende. Shumëzo sasinë e kWh me çmimin e një kWh dhe kontrollo vendin e presjes.",
    },
  ];

  const context = document.getElementById("demo-context");
  const question = document.getElementById("demo-question");
  const answers = document.getElementById("demo-answers");
  const feedback = document.getElementById("demo-feedback");
  const next = document.getElementById("demo-next");
  const bar = document.getElementById("demo-bar");
  const value = document.getElementById("demo-value");
  let current = 0;

  function setProgress(percent) {
    bar.setAttribute("aria-valuenow", percent);
    bar.firstElementChild.style.width = `${percent}%`;
    value.textContent = `${percent}%`;
  }

  function setFeedback(text, state) {
    feedback.textContent = text;
    feedback.className = state ? `feedback ${state}` : "feedback";
  }

  function choose(button, index) {
    if (button.getAttribute("aria-disabled") === "true") return;
    const step = steps[current];
    const buttons = [...answers.children];
    buttons.forEach((b) => b.classList.remove("is-right", "is-wrong"));

    if (index !== step.right) {
      button.classList.add("is-wrong");
      setFeedback(step.hint, "is-wrong");
      return;
    }

    button.classList.add("is-right");
    buttons.forEach((b) => b.setAttribute("aria-disabled", "true"));
    setFeedback(step.good, "is-right");
    setProgress(Math.round(((current + 1) / steps.length) * 100));
    next.textContent = current + 1 < steps.length ? "Vazhdo" : "Fillo përsëri";
    next.hidden = false;
  }

  function render() {
    const step = steps[current];
    context.textContent = step.context;
    question.textContent = step.question;
    answers.replaceChildren(
      ...step.answers.map((text, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "answer";
        button.textContent = text;
        button.addEventListener("click", () => choose(button, index));
        return button;
      })
    );
    setFeedback("", "");
    next.hidden = true;
  }

  next.addEventListener("click", () => {
    current = (current + 1) % steps.length;
    if (current === 0) setProgress(0);
    render();
    question.focus();
  });

  render();
})();
