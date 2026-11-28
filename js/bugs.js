const headers = document.querySelectorAll(".accordion-header");

headers.forEach(header => {
    header.addEventListener("click", () => {

        const content = header.nextElementSibling;
        const icon = header.querySelector(".icon");


        content.classList.toggle("active");


        if (content.classList.contains("active")){
            icon.textContent = "-";
        } else {
            icon.textContent = "+";
        }
    });
});