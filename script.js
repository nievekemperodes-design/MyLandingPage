const slides = document.querySelectorAll(".image-carrousel-slide");
const dots = document.querySelectorAll(".image-carrousel-dot");
const previousImage = document.getElementById("previousImage");
const nextImage = document.getElementById("nextImage");

let current = 0;

function showSlide(index) {
    slides[current].classList.remove("active");
    if (dots[current]) dots[current].classList.remove("active");

    current = (index + slides.length) % slides.length;

    slides[current].classList.add("active");
    if (dots[current]) dots[current].classList.add("active");
}

nextImage.addEventListener("click", function () {
    showSlide(current + 1);
});

previousImage.addEventListener("click", function () {
    showSlide(current - 1);
});

for (let i = 0; i < dots.length; i++) {
    dots[i].addEventListener("click", function () {
        showSlide(i);
    });
}

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

const links = document.querySelectorAll(".nav-links a");

for (let i = 0; i < links.length; i++) {
    links[i].addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
}