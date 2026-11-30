// ===== Before / After sliders =====
document.querySelectorAll(".compare__frame").forEach((frame) => {
  const range = frame.querySelector(".compare__range");
  const pastTag = frame.querySelector(".compare__tag--past");
  const presentTag = frame.querySelector(".compare__tag--present");

  const update = () => {
    const value = Number(range.value);
    frame.style.setProperty("--pos", value + "%");
    // Fade a year tag out when its photo is almost hidden
    if (pastTag) pastTag.style.opacity = value < 12 ? 0 : 1;
    if (presentTag) presentTag.style.opacity = value > 88 ? 0 : 1;
    range.setAttribute("aria-valuetext", value + "% past photo shown");
  };

  range.addEventListener("input", update);
  update();
});

// ===== Reading progress bar =====
const bar = document.querySelector(".progress span");
function setProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
}
window.addEventListener("scroll", setProgress, { passive: true });
window.addEventListener("resize", setProgress);
setProgress();

// ===== Fade sections in as you scroll =====
const items = document.querySelectorAll(".text, .compare, .stats");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("is-visible");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
}
