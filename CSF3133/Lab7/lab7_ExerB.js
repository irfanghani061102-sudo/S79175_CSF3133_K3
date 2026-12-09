// 1. Coach Contact Button Interaction
const contactBtn = document.getElementById("contact-btn");
const contactInfo = document.getElementById("contact-info");

contactBtn.addEventListener("click", function () {
  contactInfo.textContent = "Email Coach Daniel at coach.daniel@kampusfit.edu.my or meet at the Gym Desk (Mon–Fri, 4 PM–6 PM).";
});


// 2. Form Completion Progress Bar (25% per field)
const form = document.getElementById("membership-form");
const trackedFields = [
  document.getElementById("fullname"),
  document.getElementById("email"),
  document.getElementById("phone"),
  document.getElementById("activity")
];
const progressBar = document.getElementById("form-progress");
const readyMsg = document.getElementById("ready-msg");
const formFeedback = document.getElementById("form-feedback");

function updateFormProgress() {
  let filledCount = 0;

  trackedFields.forEach(function (field) {
    if (field.value.trim() !== "") {
      filledCount++;
    }
  });

  // Each of the 4 required fields contributes 25%
  const percentage = filledCount * 25;
  progressBar.style.width = percentage + "%";
  progressBar.textContent = percentage + "%";

  if (percentage === 100) {
    readyMsg.textContent = "Ready to submit!";
  } else {
    readyMsg.textContent = "";
  }
}

// Listen to both input (typing/clearing) and change (select dropdown/autofill)
trackedFields.forEach(function (field) {
  field.addEventListener("input", updateFormProgress);
  field.addEventListener("change", updateFormProgress);
});

// Handle form submission
form.addEventListener("submit", function (event) {
  event.preventDefault();
  formFeedback.textContent = "Thank you for joining KampusFit! Your membership request has been recorded.";
});