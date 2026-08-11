// =======================================
// Personal Portfolio Website
// Developed by Sahana Shanbhag
// =======================================

// Welcome message
window.onload = function () {
    
};

// Contact Form Submission
document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector("form");

    if (form) {

        form.addEventListener("submit", function (event) {

            event.preventDefault();

            alert("Thank you for contacting me! Your message has been received.");

            form.reset();

        });

    }

});

// Display Current Year in Footer
const year = new Date().getFullYear();

const footerYear = document.getElementById("year");

if (footerYear) {
    footerYear.textContent = year;
}