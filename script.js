// THEME SYSTEM
const body = document.body;
const storedTheme = localStorage.getItem("theme");

// Apply saved / system theme
if (!storedTheme) {
  if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    body.setAttribute("data-theme", "dark");
  }
} else {
  body.setAttribute("data-theme", storedTheme);
}

// Toggle theme
document.querySelectorAll(".theme-toggle").forEach(btn=>{
  btn.addEventListener("click", () => {
    const newTheme = body.getAttribute("data-theme") === "dark" ? "light" : "dark";
    body.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  });
});

// REVEAL ANIMATION
const reveals = document.querySelectorAll(".reveal");
function reveal() {
  reveals.forEach(el => {
    const rect = el.getBoundingClientRect().top;
    if(rect < window.innerHeight - 80) el.classList.add("active");
  });
}
window.addEventListener("scroll", reveal);
reveal();
