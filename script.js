// Shënon në menu seksionin që po lexohet. Faqja punon edhe pa JavaScript.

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
