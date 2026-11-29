const testimonials = document.querySelectorAll(".testimonial");

const nextButton = document.querySelector(".next");
const prevButton = document.querySelector(".prev");

const counter = document.querySelector(".slide-counter");

let currentIndex = 0;


// Display the testimonials
function showTestimonial() {

    testimonials.forEach((testimonial) => {
        testimonial.classList.remove("active", "prev", "next");
        testimonial.setAttribute("aria-hidden", "true");
    });

    // Calculate previous and next indexes
    const prevIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;

    const nextIndex = (currentIndex + 1) % testimonials.length;

    // Assign classes
    testimonials[currentIndex].classList.add("active");
    testimonials[prevIndex].classList.add("prev");
    testimonials[nextIndex].classList.add("next");

    testimonials[currentIndex].setAttribute("aria-hidden", "false");

    // Update counter
    counter.textContent = `${currentIndex + 1} / ${testimonials.length}`;
}


// Next testimonial
nextButton.addEventListener("click", () => {

    currentIndex = (currentIndex + 1) % testimonials.length;

    showTestimonial();

});


// Previous testimonial
prevButton.addEventListener("click", () => {

    currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;

    showTestimonial();

});


// Initial display
showTestimonial();