// =====================================
// RIMSHA BATool - PORTFOLIO JAVASCRIPT
// =====================================


// 1. WELCOME MESSAGE

function showWelcome() {

    alert(
        "Welcome to Rimsha Batool's Personal Portfolio! ✨"
    );

}


// 2. DARK AND LIGHT THEME TOGGLE

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeBtn.innerHTML = "☀️";

    } else {

        themeBtn.innerHTML = "🌙";

    }

});


// 3. MOBILE NAVIGATION MENU

const menuBtn = document.getElementById("menuBtn");

const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function() {

    navbar.classList.toggle("active");

    if (navbar.classList.contains("active")) {

        menuBtn.innerHTML = "✕";

    } else {

        menuBtn.innerHTML = "☰";

    }

});


// 4. CLOSE MENU AFTER CLICKING A LINK

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navbar.classList.remove("active");

        menuBtn.innerHTML = "☰";

    });

});


// 5. CONTACT FORM DEMO SUBMISSION

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("visitorName").value;

    alert(
        "Thank you, " + name +
        "! Your message form has been submitted successfully."
    );

    contactForm.reset();

});