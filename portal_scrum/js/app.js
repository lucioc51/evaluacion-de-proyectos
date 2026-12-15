const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
    menuToggle.textContent = "☰";
  });
});

const flowNodes = document.querySelectorAll(".flow-node");
const tooltipTitle = document.querySelector("#tooltipTitle");
const tooltipDescription = document.querySelector("#tooltipDescription");

function showStage(node) {
  flowNodes.forEach(item => item.classList.toggle("active", item === node));
  tooltipTitle.textContent = node.dataset.title;
  tooltipDescription.textContent = node.dataset.description;
}

flowNodes.forEach(node => {
  node.addEventListener("mouseenter", () => showStage(node));
  node.addEventListener("focus", () => showStage(node));
  node.addEventListener("click", () => showStage(node));
});
