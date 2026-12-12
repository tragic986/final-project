
// =================================
// PEAK FITNESS - JAVASCRIPT
// =================================

// =================================
// PART 1: AUTOMATIC IMAGE SLIDESHOW
// =================================

const slides = document.querySelectorAll(".slide");
const nextButton = document.getElementById("next-slide");
const previousButton = document.getElementById("previous-slide");
const slideCounter = document.getElementById("slide-counter");
const slideshow = document.getElementById("slideshow");

// Arrays used by the website
const membershipTypes = ["Basic", "Premium", "Student", "Family"];
const validationErrors = [];

let currentSlide = 0;
let slideTimer;

// Display the selected slide
function showSlide(index) {
    slides.forEach(function(slide) {
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");
    slideCounter.textContent = (index + 1) + " / " + slides.length;

    currentSlide = index;
}

// Move to the next slide
function nextSlide() {
    let nextIndex = (currentSlide + 1) % slides.length;
    showSlide(nextIndex);
}

// Move to the previous slide
function previousSlide() {
    let previousIndex = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(previousIndex);
}

// Start the automatic slideshow
function startSlideshow() {
    stopSlideshow();

    slideTimer = setInterval(function() {
        nextSlide();
    }, 4000);
}

// Stop the automatic slideshow
function stopSlideshow() {
    clearInterval(slideTimer);
}

// Set up slideshow controls
if (slideshow && slides.length > 0) {

    nextButton.addEventListener("click", function() {
        nextSlide();
        startSlideshow();
    });

    previousButton.addEventListener("click", function() {
        previousSlide();
        startSlideshow();
    });

    slideshow.addEventListener("mouseenter", stopSlideshow);
    slideshow.addEventListener("mouseleave", startSlideshow);

    startSlideshow();
}

// Return the monthly price for a selected membership
function getMembershipPrice(plan) {

    let price;

    switch (plan) {
        case "Basic":
            price = 49.99;
            break;

        case "Premium":
            price = 99.99;
            break;

        case "Student":
            price = 39.99;
            break;

        case "Family":
            price = 149.99;
            break;

        default:
            price = 0;
    }

    return price;
}

// =================================
// PART 2: MEMBERSHIP FORM VALIDATION
// =================================

const registrationForm = document.getElementById("registration-form");

// Display an error beside a form field
function showFieldError(field, message) {
    const error = document.createElement("span");

    error.className = "field-error";
    error.id = "error-" + field.id;
    error.textContent = message;

    field.insertAdjacentElement("afterend", error);
    field.setAttribute("aria-describedby", error.id);
}

// Check the registration form
function validateRegistration() {

    const fullName = document.getElementById("fullName");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const age = document.getElementById("age");
    const membership = document.getElementById("membership");
    const startDate = document.getElementById("startDate");
    const goals = document.getElementById("goals");
    const terms = document.getElementById("terms");

    const formMessage = document.getElementById("form-message");

    let isValid = true;

    // Remove previous error messages
    document.querySelectorAll(".field-error").forEach(function(error) {
        error.remove();
    });

    document.querySelectorAll("[aria-describedby]").forEach(function(field) {
        field.removeAttribute("aria-describedby");
    });

    formMessage.textContent = "";
    formMessage.className = "";

    // Validate full name
    if (fullName.value.trim().length < 2) {
        showFieldError(fullName, "Please enter your full name.");
        isValid = false;
    }

    // Validate email address
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.value.trim())) {
        showFieldError(email, "Please enter a valid email address.");
        isValid = false;
    }

    // Validate phone number
    const phoneDigits = phone.value.replace(/\D/g, "");

    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
        showFieldError(phone, "Enter a valid phone number.");
        isValid = false;
    }

    // Validate age
    const userAge = Number(age.value);

    if (!Number.isInteger(userAge) || userAge < 16 || userAge > 100) {
        showFieldError(age, "Age must be between 16 and 100.");
        isValid = false;
    }

    // Validate membership selection
    if (membership.value === "") {
        showFieldError(membership, "Please select a membership plan.");
        isValid = false;
    }

    // Validate preferred start date
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const chosenDate = startDate.value
        ? new Date(startDate.value + "T00:00:00")
        : null;

    if (!chosenDate || chosenDate < today) {
        showFieldError(startDate, "Please choose today or a future date.");
        isValid = false;
    }

    // Validate workout time selection
    const selectedTime = document.querySelector(
        'input[name="workoutTime"]:checked'
    );

    if (!selectedTime) {
        const timeGroup = document.querySelector(".form-question");
        const error = document.createElement("span");

        error.className = "field-error";
        error.textContent = "Please select a preferred workout time.";

        timeGroup.insertAdjacentElement("afterend", error);
        isValid = false;
    }

    // Validate fitness goals
    if (goals.value.trim().length < 10) {
        showFieldError(goals, "Please describe your fitness goals in at least 10 characters.");
        isValid = false;
    }

    // Validate terms and conditions
    if (!terms.checked) {
        const error = document.createElement("span");

        error.className = "field-error";
        error.textContent = "You must agree to the terms and conditions.";

        terms.closest(".checkbox-option").insertAdjacentElement("afterend", error);
        isValid = false;
    }

    return isValid;
}

// Handle registration form submission
if (registrationForm) {

    registrationForm.addEventListener("submit", function(event) {

        // Prevent normal form submission
        event.preventDefault();

        if (validateRegistration()) {

            const formMessage = document.getElementById("form-message");

            formMessage.textContent =
                "Thank you! Your registration information has been accepted.";

            formMessage.className = "success";

        } else {

            const formMessage = document.getElementById("form-message");

            formMessage.textContent =
                "Please correct the errors above before continuing.";

            formMessage.className = "error";
        }
    });
}
