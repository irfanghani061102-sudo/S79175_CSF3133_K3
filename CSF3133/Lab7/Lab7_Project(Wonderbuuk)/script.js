// 4. Automatic Slideshow + Manual Controls
let slideIndex = 1;
let autoSlideTimer;

function showSlides(n) {
    const slides = document.getElementsByClassName("slide");
    const dots = document.getElementsByClassName("dot");
    if (slides.length === 0) return;

    if (n > slides.length) slideIndex = 1;
    if (n < 1) slideIndex = slides.length;

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    for (let i = 0; i < dots.length; i++) {
        dots[i].classList.remove("active");
    }

    slides[slideIndex - 1].style.display = "block";
    if (dots[slideIndex - 1]) {
        dots[slideIndex - 1].classList.add("active");
    }
}

function changeSlide(n) {
    clearTimeout(autoSlideTimer);
    showSlides(slideIndex += n);
    startAutoSlideshow();
}

function currentSlide(n) {
    clearTimeout(autoSlideTimer);
    showSlides(slideIndex = n);
    startAutoSlideshow();
}

function startAutoSlideshow() {
    autoSlideTimer = setTimeout(() => {
        slideIndex++;
        showSlides(slideIndex);
        startAutoSlideshow();
    }, 3500);
}

// 6. Progress Bar Animation
function animateProgressBars() {
    const fills = document.querySelectorAll(".progress-fill");
    const percents = document.querySelectorAll(".skill-percent");

    fills.forEach((fill, idx) => {
        fill.style.transition = "none";
        fill.style.width = "0%";

        const target = parseInt(percents[idx]?.dataset.target || "0", 10);
        const widthVal = fill.dataset.width || `${target}%`;

        if (percents[idx]) {
            percents[idx].textContent = "0%";
        }

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                fill.style.transition = "width 1.1s ease-out";
                fill.style.width = widthVal;

                let current = 0;
                const stepTime = 20;
                const totalSteps = 1100 / stepTime;
                const increment = target / totalSteps;

                const counter = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        current = target;
                        clearInterval(counter);
                    }
                    if (percents[idx]) {
                        percents[idx].textContent = `${Math.round(current)}%`;
                    }
                }, stepTime);
            });
        });
    });
}

// 7. Collapsible Sections
function initCollapsibles() {
    const buttons = document.querySelectorAll(".collapsible-btn");
    buttons.forEach((btn) => {
        btn.addEventListener("click", function () {
            this.classList.toggle("active");
            const panel = this.nextElementSibling;
            if (panel.style.maxHeight) {
                panel.style.maxHeight = null;
            } else {
                panel.style.maxHeight = panel.scrollHeight + "px";
            }
        });
    });
}

// 2. Demo Login Form Feedback
function initLoginForm() {
    const form = document.getElementById("demoLoginForm");
    const msg = document.getElementById("login-message");
    if (!form || !msg) return;

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        const emailVal = document.getElementById("login-email").value.trim();
        msg.textContent = `Welcome back, ${emailVal}! (Front-end demo submission)`;
    });
}

// Initialize on Page Load
document.addEventListener("DOMContentLoaded", function () {
    showSlides(slideIndex);
    startAutoSlideshow();
    initCollapsibles();
    initLoginForm();

    // Trigger progress bar once when skills section enters viewport
    const profileSec = document.getElementById("profile-sec");
    if ("IntersectionObserver" in window && profileSec) {
        let triggered = false;
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && !triggered) {
                    triggered = true;
                    animateProgressBars();
                    observer.disconnect();
                }
            });
        }, { threshold: 0.25 });
        observer.observe(profileSec);
    } else {
        animateProgressBars();
    }
});