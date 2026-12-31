import { themeToggle } from "./dom.js";

let themeIcon =  document.querySelector(".theme-toggle i");
let iconTimer = null;
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-theme");
    themeIcon.classList.replace("fa-moon", "fa-lightbulb");
}

themeToggle.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-theme");
    localStorage.setItem("theme", isDark ? "dark" : "light");

    // icon dheere se gayab ho aur wapas aaye
     themeIcon.animate(
        [{ opacity: 1 }, { opacity: 0 }, { opacity: 1 }],
        { duration: 500, easing: "ease-in-out" }   // stretch ke barabar time
    );

    // beech mein (jab icon chhupa ho) icon badlo
    clearTimeout(iconTimer);
    iconTimer = setTimeout(() => {
        themeIcon.classList.toggle("fa-lightbulb", isDark);
        themeIcon.classList.toggle("fa-moon", !isDark);
    }, 250);
});
themeToggle.addEventListener("click", () => {
   if (!window.matchMedia("(max-width: 700px)").matches) return;

   const isDark = document.body.classList.contains("dark-theme");

   themeToggle.animate(
     [
       { width: "44px", translate: isDark ? "0px" : "40px" },   // shuru
       { width: "84px", translate: "0px", offset: 0.5 },        // poora stretch
       { width: "44px", translate: isDark ? "40px" : "0px" },   // wapas gol
     ],
     { duration: 500, easing: "ease-in-out" }
   );
});