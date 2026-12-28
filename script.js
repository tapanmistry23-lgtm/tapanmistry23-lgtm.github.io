const links = document.querySelectorAll(".nav-link");
const sections = [...links].map((link) => document.querySelector(link.getAttribute("href")));

function setActive() {
  const marker = window.scrollY + window.innerHeight * 0.35;
  let current = sections[0];
  sections.forEach((section) => {
    if (section && section.offsetTop <= marker) current = section;
  });
  links.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === "#" + current.id);
  });
}

window.addEventListener("scroll", setActive, { passive: true });
setActive();
