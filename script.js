// =========
// Typewriter effect
// =========
const typewriterEl = document.getElementById("typewriter");
const roles = [
  "Cybersecurity & Web Development Engineer",
  "Web Application Security Enthusiast",
  "Network & Anomaly Detection Practitioner",
  "Secure Front-End Developer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  if (!typewriterEl) return;
  const current = roles[roleIndex];
  const speed = deleting ? 40 : 70;

  if (!deleting) {
    typewriterEl.textContent = current.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === current.length + 3) {
      deleting = true;
    }
  } else {
    typewriterEl.textContent = current.slice(0, charIndex);
    charIndex--;
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeLoop, speed);
}

typeLoop();

// =========
// Smooth scroll + active nav
// =========
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".section, #hero");

navLinks.forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.getAttribute("data-target");
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

function updateActiveNav() {
  let bestId = "hero";
  let bestOffset = Infinity;

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    const offset = Math.abs(rect.top - 80);
    if (offset < bestOffset) {
      bestOffset = offset;
      bestId = section.id;
    }
  });

  navLinks.forEach((btn) => {
    const id = btn.getAttribute("data-target");
    btn.classList.toggle("active", id === bestId);
  });
}

window.addEventListener("scroll", updateActiveNav);
window.addEventListener("load", updateActiveNav);

// =========
/* Code rain background (Matrix-style) */
// =========
const canvas = document.getElementById("code-rain");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

const letters = "01abcdef";
let fontSize = 16;
let columns = Math.floor(window.innerWidth / fontSize);
let drops = Array.from({ length: columns }, () => Math.floor(Math.random() * -20));

function drawRain() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.08)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#00ff6a";
  ctx.font = fontSize + "px monospace";

  for (let i = 0; i < drops.length; i++) {
    const text = letters.charAt(Math.floor(Math.random() * letters.length));
    const x = i * fontSize;
    const y = drops[i] * fontSize;

    ctx.fillText(text, x, y);

    if (y > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i]++;
  }

  requestAnimationFrame(drawRain);
}
drawRain();

// =========
// CRT noise toggle
// =========
const noiseToggle = document.getElementById("noise-toggle");
const noiseLayer = document.getElementById("screen-noise");
const modeIndicator = document.getElementById("mode-indicator");

if (noiseToggle) {
  noiseToggle.addEventListener("change", () => {
    if (noiseToggle.checked) {
      noiseLayer.style.opacity = "0.9";
      modeIndicator.textContent = "hacker";
    } else {
      noiseLayer.style.opacity = "0";
      modeIndicator.textContent = "clean";
    }
  });
}

// =========
// Footer year
// =========
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
