import { themeToggle } from "./dom.js";

let themeIcon =  document.querySelector(".theme-toggle i");
let iconTimer = null;

themeToggle.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-theme");
    localStorage.setItem("theme", isDark ? "dark" : "light");

    // icon dheere se gayab ho aur wapas aaye
    themeIcon.animate(
        [
            { opacity: 1, rotate: "0deg" },
            { opacity: 0, rotate: "180deg" },
            { opacity: 1, rotate: "360deg" },
        ],
        { duration: 300, easing: "ease-in-out" }
    );

    // aadhe raaste mein (jab icon chhupa ho) icon badlo
    clearTimeout(iconTimer);
    iconTimer = setTimeout(() => {
        themeIcon.classList.toggle("fa-lightbulb", isDark);
        themeIcon.classList.toggle("fa-moon", !isDark);
    }, 175);
});