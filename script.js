// Simple infinite carousel
let currentSlide = 0;
const slides = document.querySelector(".slides");
const slideCount = document.querySelectorAll(".slide").length;

function nextSlide() {
  currentSlide = (currentSlide + 1) % slideCount;
  slides.style.transform = `translateX(-${currentSlide * 100}%)`;
}

// Auto-slide every 3 seconds
setInterval(nextSlide, 3000);
