const hamburger = document.querySelector(".hamburger");
const nav = document.querySelector("header nav");

if(hamburger){
    hamburger.addEventListener("click", ()=>{
        nav.classList.toggle("active");
    });
}

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});
