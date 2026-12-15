// File: carousel.js  (poori file replace karo)

import { cardAnimate } from "./dom.js";

const cards = [...cardAnimate];
const list = cards[0].parentElement;          // <dl class="details-list">

const INTERVAL = 4000;                        // har card 4 second ruke
const STATES = ["is-active", "is-right", "is-hidden", "is-left"];

let current = 0;
let timer = null;

// ----- Dots banao (HTML mein kuch nahi likhna) -----
const dotsWrap = document.createElement("div");
dotsWrap.className = "carousel-dots";

const dots = cards.map((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", `Show card ${i + 1}`);
    dot.addEventListener("click", () => {
        goTo(i);
        start();                              // click ke baad timer dobara shuru
    });
    dotsWrap.append(dot);
    return dot;
});

list.after(dotsWrap);

// ----- Har card ko uski position ki class do -----
function render() {
    cards.forEach((card, i) => {
        const pos = (i - current + cards.length) % cards.length;
        card.classList.remove(...STATES);
        card.classList.add(STATES[pos]);
    });
    dots.forEach((dot, i) => dot.classList.toggle("is-active", i === current));
}

function goTo(index) {
    current = index;
    render();
}

function showNext() {
    goTo((current + 1) % cards.length);
}

function start() {
    stop();
    timer = setInterval(showNext, INTERVAL);
}

function stop() {
    clearInterval(timer);
}

render();
start();

// Mouse card par ho to ruk jaye (mobile touch par nahi)
list.addEventListener("pointerenter", (e) => {
    if (e.pointerType === "mouse") stop();
});
list.addEventListener("pointerleave", start);