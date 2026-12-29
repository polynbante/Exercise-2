
document.addEventListener("DOMContentLoaded", function () {

  // MOBILE MENU
  const button = document.getElementById("menuBtn");
  const menu = document.getElementById("menu");

  if (button && menu) {

    button.addEventListener("click", function () {
      const isOpen = menu.classList.toggle("open");
      button.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menu.classList.remove("open");
        button.setAttribute("aria-expanded", "false");
      });
    });

  }

  // AUTOMATIC COPYRIGHT YEAR
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // HERO ANIMATION
  const hero = document.querySelector(".hero");

  if (!hero) return;

  const title = hero.querySelector("h1");
  const intro = hero.querySelector("h1 + p");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  function move(x, y) {

    if (title) {
      title.style.transform =
        `translate(${x * 30}px, ${y * 20}px)`;
    }

    if (intro) {
      intro.style.transform =
        `translate(${x * 15}px, ${y * 10}px)`;
    }

  }

  if (!reducedMotion) {

    hero.addEventListener("pointermove", function (event) {

      const box = hero.getBoundingClientRect();

      if (!box.width || !box.height) return;

      const x = (event.clientX - box.left) / box.width - 0.5;
      const y = (event.clientY - box.top) / box.height - 0.5;

      move(x, y);

    });

    hero.addEventListener("pointerleave", function () {
      move(0, 0);
    });

  }

});
