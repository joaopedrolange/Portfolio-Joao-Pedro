const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.documentElement.classList.add("js");

const revealTargets = document.querySelectorAll(
  ".intro .eyebrow, .intro-content, .section-heading, .focus-grid article, .project-item, .timeline-item, .stack .eyebrow, .stack-list, .contact .eyebrow, .contact h2, .contact-links"
);

revealTargets.forEach((element) => element.classList.add("reveal"));

if (reduceMotion) {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );

  revealTargets.forEach((element) => observer.observe(element));

  const heroElements = document.querySelectorAll(".hero-copy > *, .hero-visual");
  heroElements.forEach((element, index) => {
    element.classList.add("hero-enter");
    element.style.setProperty("--enter-delay", `${index * 110}ms`);
  });

  const visual = document.querySelector(".hero-visual");
  if (visual && window.matchMedia("(pointer: fine)").matches) {
    visual.addEventListener("pointermove", (event) => {
      const bounds = visual.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      visual.style.setProperty("--image-x", `${x * -10}px`);
      visual.style.setProperty("--image-y", `${y * -10}px`);
    });
    visual.addEventListener("pointerleave", () => {
      visual.style.setProperty("--image-x", "0px");
      visual.style.setProperty("--image-y", "0px");
    });
  }
}
