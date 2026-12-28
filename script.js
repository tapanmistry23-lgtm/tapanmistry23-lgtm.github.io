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

(function () {
  const units = document.getElementById("units");
  const cables = document.getElementById("cables");
  if (!units) return;
  const NS = "http://www.w3.org/2000/svg";
  const make = (tag, attrs) => {
    const el = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    return el;
  };
  const ports = [];
  for (let i = 0; i < 8; i++) {
    const y = 52 + i * 42;
    units.appendChild(make("rect", { class: "unit", x: 82, y, width: 166, height: 34, rx: 3 }));
    for (let p = 0; p < 12; p++) {
      const px = 92 + p * 11.5;
      units.appendChild(make("rect", { class: "port", x: px, y: y + 14, width: 8, height: 9, rx: 1 }));
      if (i < 5) ports.push([px + 4, y + 18]);
    }
    const led = make("circle", { class: "led" + (i % 3 === 0 ? " o" : ""), cx: 238, cy: y + 8, r: 2.6 });
    led.style.animationDelay = (i * 0.17) + "s";
    units.appendChild(led);
  }
  const ends = [[332, 214], [332, 214], [332, 214]];
  const classes = ["c1", "c2", "c3"];
  [[0, 60], [1, 30], [2, 90]].forEach(([n, pick]) => {
    const start = ports[pick % ports.length];
    const end = ends[n];
    const d = `M${start[0]} ${start[1]} C 280 ${start[1] + 70}, 300 ${end[1] + 60}, ${end[0]} ${end[1] + 6}`;
    cables.appendChild(make("path", { class: "cable " + classes[n], d }));
  });

  const g = document.getElementById("graph");
  const g2 = document.getElementById("graph2");
  const label = document.getElementById("mbps");
  const N = 24, a = Array(N).fill(40), b = Array(N).fill(60);
  function pts(arr) {
    return arr.map((v, i) => `${644 + i * 7.2},${300 - v}`).join(" ");
  }
  setInterval(() => {
    a.shift(); a.push(30 + Math.random() * 55);
    b.shift(); b.push(15 + Math.random() * 40);
    g.setAttribute("points", pts(a));
    g2.setAttribute("points", pts(b));
    label.textContent = Math.round(a[N - 1] * 8);
  }, 450);
})();
