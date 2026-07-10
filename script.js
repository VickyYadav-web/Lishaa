// ==========================================
// SLIDE ENGINE
// ==========================================

let currentSlide = 0;
const slides = document.querySelectorAll(".slide");

function nextSlide() {

    slides[currentSlide].classList.remove("active");

    currentSlide++;

    if (currentSlide < slides.length) {
        slides[currentSlide].classList.add("active");
    }

}


// ==========================================
// SLIDE 4
// ==========================================

let clickCount = 0;

const noBtn = document.getElementById("noBtn");
const truthText = document.getElementById("truthText");

function moveButton() {

    clickCount++;

    if (clickCount === 1) {
        truthText.innerHTML = "🤨 Sach Sach Batao... ❤️";
        return;
    }

    let x = Math.random() * 350 - 175;
    let y = Math.random() * 220 - 110;

    noBtn.style.transform = `translate(${x}px, ${y}px)`;

}

function openSlide5() {
    nextSlide();
}