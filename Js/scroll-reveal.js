// File: Js/scroll-reveal.js (nayi file)

const items = document.querySelectorAll(
    ".weather-info, .status-block, .forecast, .sun-card, .clock-card, .footer"
);

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            entry.target.classList.toggle("is-out", entry.intersectionRatio < 0.25);
        });
    },
    { threshold: [0, 0.35] }
);

items.forEach((item) => {
    item.classList.add("scroll-fade");
    observer.observe(item);
});