// File: stack.js (poori file replace karo)
const stack = document.createElement("div");
stack.className = "stack-cards";

const row = (name, id, unit = "") =>
    `<p><span>${name}</span><i class="bar"></i><b><span data-from="${id}">--</span>${unit}</b></p>`;

stack.innerHTML = `
    <div class="stack-card is-front">${row("Humidity", "humidity", "%")}${row("Wind", "wind-speed", " km/h")}</div>
    <div class="stack-card">${row("UV Index", "uv-index")}${row("Pressure", "pressure", " hPa")}</div>
`;
document.querySelector(".weather-details").after(stack);

function sync() {
    stack.querySelectorAll("[data-from]").forEach((el) => {
        const source = document.getElementById(el.dataset.from);
        el.textContent = source.textContent;
        const percent = source.closest(".detail-item").style.getPropertyValue("--p");
        el.closest("p").style.setProperty("--p", percent || 0);
    });
}
new MutationObserver(sync).observe(document.querySelector(".details-list"), {
    childList: true, subtree: true, characterData: true
});
sync();

const cards = stack.querySelectorAll(".stack-card");
const swap = () => cards.forEach((c) => c.classList.toggle("is-front"));

cards.forEach((card) => {
    let startX = null;
    let dx = 0;

    card.addEventListener("pointerdown", (e) => {
        stack.classList.add("touched");
        startX = e.clientX;
        dx = 0;
        card.setPointerCapture(e.pointerId);
    });

    card.addEventListener("pointermove", (e) => {
        if (startX === null || !card.classList.contains("is-front")) return;
        dx = e.clientX - startX;
        card.style.transition = "none";
        card.style.transform = `translateX(${dx}px) rotate(${dx / 25}deg)`;
    });

    const end = (e) => {
        if (startX === null) return;
        const moved = e.clientX - startX;
        startX = null;
        card.style.transition = "";
        card.style.transform = "";

        if (e.type === "pointercancel") return;
        const isFront = card.classList.contains("is-front");
        if (isFront && Math.abs(dx) > 60) swap();
        else if (!isFront && Math.abs(moved) < 10) swap();
    };
    card.addEventListener("pointerup", end);
    card.addEventListener("pointercancel", end);
});