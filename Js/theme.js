import { themeToggle } from "./dom.js";

let themeIcon =  document.querySelector(".theme-toggle i");
themeToggle.addEventListener("click", ()=>{
   document.body.classList.toggle("dark-theme");
   themeIcon.classList.toggle("fa-lightbulb");
   themeIcon.classList.toggle("fa-moon");
   let isDark = document.body.classList.contains("dark-theme");
   if(isDark){
    localStorage.setItem("theme", "dark");
   }else{
     localStorage.setItem("theme", "light");
   }
});
let savedTheme = localStorage.getItem("theme");
if(savedTheme === "dark"){
document.body.classList.add("dark-theme");
themeIcon.classList.remove("fa-moon");
themeIcon.classList.add("fa-lightbulb");
}