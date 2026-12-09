const spots = ".current-weather, .detail-item, .area-card";
 document.addEventListener("pointermove", (e) => {
  let el = e.target.closest(spots);
  while (el) {
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
    el = el.parentElement && el.parentElement.closest(spots);
  }
});