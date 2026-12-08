// Reveal on scroll
const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("visible"), i * 80);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 },
);
reveals.forEach((el) => observer.observe(el));

// Lightbox
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lightbox-img");
const lbClose = document.getElementById("lightbox-close");
const lbCaption = document.getElementById("lightbox-caption");

document.querySelectorAll(".project-img-wrap").forEach((wrap) => {
  wrap.setAttribute("role", "button");
  wrap.setAttribute("tabindex", "0");
  wrap.setAttribute("aria-label", "Enlarge " + wrap.querySelector("img").alt);
  wrap.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      wrap.click();
    }
  });
  wrap.addEventListener("click", () => {
    const img = wrap.querySelector("img");
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbCaption.textContent = img.alt;
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
    lbClose.focus();
  });
});

function closeLb() {
  lb.classList.remove("open");
  document.body.style.overflow = "";
}

// Click outside image closes
lb.addEventListener("click", (e) => {
  if (e.target === lb) closeLb();
});
document.getElementById("lightbox-close").addEventListener("click", closeLb);

// ESC key closes
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLb();
});

// Mobile menu
const burger = document.getElementById("navBurger");
const navLinks = document.getElementById("navLinks");
function setMenu(open) {
  navLinks.classList.toggle("open", open);
  burger.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
}
burger.addEventListener("click", () =>
  setMenu(!navLinks.classList.contains("open")),
);
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => setMenu(false)),
);

// Project filters
const filters = document.querySelectorAll(".filter");
filters.forEach((btn) =>
  btn.addEventListener("click", () => {
    filters.forEach((b) => b.classList.toggle("active", b === btn));
    document.querySelectorAll(".project-card").forEach((card) => {
      const tag = card.querySelector(".project-tag").textContent.trim();
      card.hidden = btn.dataset.filter !== "all" && tag !== btn.dataset.filter;
    });
  }),
);
