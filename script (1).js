const links = document.querySelectorAll(".topbar nav a");
const sections = [...links].map((link) => document.querySelector(link.getAttribute("href")));

function mark() {
  const y = window.scrollY + 120;
  let current = sections[0];
  sections.forEach((section) => {
    if (section && section.offsetTop <= y) current = section;
  });
  links.forEach((link) => {
    const on = current && link.getAttribute("href") === "#" + current.id;
    link.style.color = on ? "#8a3416" : "";
  });
}
window.addEventListener("scroll", mark, { passive: true });
mark();
