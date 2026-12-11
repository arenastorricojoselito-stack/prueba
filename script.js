const careers = [
  { name: "Sistemas Informáticos", image: "sis001.png", area: "comercial" },
  { name: "Contaduría General", image: "conta001.png", area: "comercial" },
  { name: "Administración de Empresas", image: "admin001.png", area: "comercial" },
  { name: "Mercadotecnia", image: "mkt001.png", area: "comercial" },
  { name: "Secretariado Ejecutivo", image: "sec001.png", area: "comercial" },
  { name: "Comercio Internacional y Administración Aduanera", image: "inter001.png", area: "comercial" },
  { name: "Enfermería", image: "enfermera003.png", area: "salud", level: "Técnico Medio", duration: "2 años" },
  { name: "Fisioterapia", image: "fisio001.png", area: "salud" },
];

const courses = [
  { name: "Operador de computadoras", duration: "4 meses" },
  { name: "Reparación y mantenimiento de computadoras", duration: "6 meses" },
  { name: "Diseño gráfico", duration: "6 meses" },
  { name: "Reparación de celulares", duration: "3 meses" },
  { name: "Diseño de páginas web", duration: "1 mes" },
  { name: "Dactilografía", duration: "3 meses" },
];

function inquiryUrl(name) {
  const message = `Hola, quisiera información sobre la inscripción en ${name}.`;
  return `https://wa.me/59163832699?text=${encodeURIComponent(message)}`;
}

const careerList = document.querySelector("#career-list");
const careerTemplate = document.querySelector("#career-template");
const careerCards = careers.map(({ name, image, area, level = "Técnico Superior", duration = "3 años" }) => {
  const card = careerTemplate.content.firstElementChild.cloneNode(true);
  card.querySelector("img").src = `assets/${image}`;
  card.querySelector(".card-area").textContent = `Área ${area}`;
  card.querySelector("h3").textContent = name;
  card.querySelector(".card-meta").textContent = `${level} · ${duration}`;
  const link = card.querySelector("a");
  link.href = inquiryUrl(name);
  link.setAttribute("aria-label", `Consultar inscripción en ${name}`);
  careerList.append(card);
  return { card, area };
});

const filters = document.querySelectorAll("[data-filter]");
const status = document.querySelector("#career-status");
filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    for (const button of filters) {
      button.setAttribute("aria-pressed", String(button === filter));
    }
    let visible = 0;
    for (const { card, area } of careerCards) {
      const matches = filter.dataset.filter === "todas" || filter.dataset.filter === area;
      card.hidden = !matches;
      if (matches) visible += 1;
    }
    status.textContent = `${visible} carreras disponibles con este filtro.`;
  });
});

const courseList = document.querySelector("#course-list");
const courseTemplate = document.querySelector("#course-template");
for (const { name, duration } of courses) {
  const course = courseTemplate.content.firstElementChild.cloneNode(true);
  course.querySelector("h3").textContent = name;
  course.querySelector("p").textContent = duration;
  const link = course.querySelector("a");
  link.href = inquiryUrl(name);
  link.setAttribute("aria-label", `Consultar inscripción en ${name}`);
  courseList.append(course);
}

const menu = document.querySelector("#navegacion");
const toggle = document.querySelector(".menu-toggle");
function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  menu.classList.toggle("open", open);
}

toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") === "false"));
menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    if (toggle.getClientRects().length) toggle.focus();
  }
});

const themeButton = document.querySelector(".theme-toggle");
const themeIcon = themeButton.querySelector("span");
const themeStorageKey = "instituto-ibm-theme";

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = theme;
  themeButton.setAttribute("aria-pressed", String(isDark));
  themeIcon.textContent = isDark ? "☀" : "☾";
}

let savedTheme;
try {
  savedTheme = localStorage.getItem(themeStorageKey);
} catch {
  // The theme button still works when storage is unavailable.
}
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
applyTheme(savedTheme === "dark" || savedTheme === "light" ? savedTheme : systemTheme);
themeButton.hidden = false;

themeButton.addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(theme);
  try {
    localStorage.setItem(themeStorageKey, theme);
  } catch {
    // Keep the selected theme for the current page.
  }
});
