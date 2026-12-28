const links = document.querySelectorAll(".topbar nav a");
const sections = [...links].map((a) => document.querySelector(a.getAttribute("href")));

function mark() {
  const y = window.scrollY + 140;
  let current = sections[0];
  sections.forEach((section) => {
    if (section && section.offsetTop <= y) current = section;
  });
  links.forEach((link) => {
    link.classList.toggle("is-on", current && link.getAttribute("href") === "#" + current.id);
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("in");
  });
}, { threshold: 0.18 });

document.querySelectorAll(".steps li, .cards article, .job, .edu-row article").forEach((el) => observer.observe(el));
window.addEventListener("scroll", mark, { passive: true });
mark();
