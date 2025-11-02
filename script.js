const nav = document.querySelector(".navbar__list");
const menu__toggle = document.querySelector(".menu__toggle");

menu__toggle.addEventListener("click", () => {
  nav.classList.toggle("active");
});