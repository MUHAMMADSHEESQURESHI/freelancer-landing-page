// Mobile Menu Toggle
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
}

// FAQ Accordion
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const btn = item.querySelector("button");
  const content = item.querySelector(".faq-content");

  btn.addEventListener("click", () => {
    content.classList.toggle("hidden");
    btn.classList.toggle("rotate-180");
  });
});

// Simple Testimonial Slider
let slideIndex = 0;
const slides = document.querySelectorAll(".testimonial-slide");

function showSlide(idx) {
  slides.forEach((slide) => slide.classList.add("hidden"));
  slides[idx].classList.remove("hidden");
}

if (slides.length > 0) {
  showSlide(slideIndex);
}

// Slider next/prev
const nextBtn = document.getElementById("nextSlide");
const prevBtn = document.getElementById("prevSlide");

if (nextBtn) {
  nextBtn.addEventListener("click", () => {
    slideIndex = (slideIndex + 1) % slides.length;
    showSlide(slideIndex);
  });
}

if (prevBtn) {
  prevBtn.addEventListener("click", () => {
    slideIndex = (slideIndex - 1 + slides.length) % slides.length;
    showSlide(slideIndex);
  });
}
