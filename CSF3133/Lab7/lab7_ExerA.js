// 1. Automatic slideshow
let slideIndex = 0;

function showSlides() {
  const slides = document.getElementsByClassName("slide");
  if (slides.length === 0) return;

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  slideIndex = (slideIndex + 1) % slides.length;
  slides[slideIndex].style.display = "block";

  setTimeout(showSlides, 3000);
}

// Start slideshow on page load
showSlides();

// 2. Volunteer registration progress bar, reset button, and cap at 100%
let progress = 0;
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset-btn");
const bar = document.getElementById("bar");
const statusMsg = document.getElementById("status-msg");

function updateProgressUI() {
  bar.style.width = progress + "%";
  bar.textContent = progress + "%";

  if (progress >= 100) {
    statusMsg.textContent = "Registration full!";
    joinBtn.disabled = true;
  } else {
    statusMsg.textContent = "";
    joinBtn.disabled = false;
  }
}

joinBtn.addEventListener("click", function () {
  if (progress < 100) {
    progress = Math.min(100, progress + 10);
    updateProgressUI();
  }
});

resetBtn.addEventListener("click", function () {
  progress = 0;
  updateProgressUI();
});

// 3. Independent collapsible FAQ sections
const collapsibles = document.querySelectorAll(".collapsible");

collapsibles.forEach(function (btn) {
  btn.addEventListener("click", function () {
    const panel = btn.nextElementSibling;
    if (!panel || !panel.classList.contains("content")) return;

    if (panel.style.display === "block") {
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
});