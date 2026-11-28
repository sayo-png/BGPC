const menu = document.querySelector(".menu");
const navLinks = document.querySelector(".nav-items");


menu.addEventListener("click", () => {

    navLinks.classList.toggle("active");
    
    const isOpen = navLinks.classList.contains("active");

    menu.setAttribute("aria-expanded", isOpen);
});