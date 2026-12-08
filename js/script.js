// Hamburger Navigation Menu

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navbar = document.querySelector(".navbar");

function closeMenu() {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
}

// Open and close menu
menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close menu when a navigation link is clicked
navLinks.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", closeMenu);

});

// Close menu using Escape key
document.addEventListener("keydown", function (event) {

    if (event.key === "Escape" &&
        menuToggle.getAttribute("aria-expanded") === "true") {
        closeMenu();
        menuToggle.focus();
    }

});

// Reset menu when switching to wider screens
window.matchMedia("(max-width: 820px)")
    .addEventListener("change", closeMenu);

// Enable hamburger navigation
navbar.classList.add("menu-ready");


// Contact Form

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const submitButton = contactForm.querySelector("button");

contactForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    submitButton.disabled = true;
    formStatus.textContent = "Sending your message...";
    formStatus.style.color = "var(--accent-color)";

    try {

        const response = await fetch(contactForm.action, {
            method: "POST",
            body: new FormData(contactForm),
            headers: {
                "Accept": "application/json"
            }
        });

        if (response.ok) {

            formStatus.textContent =
                "Thank you! Your message has been submitted successfully.";

            formStatus.style.color = "#22C55E";

            contactForm.reset();

        } else {

            formStatus.textContent =
                "Unable to send your message. Please try again.";

            formStatus.style.color = "#EF4444";
        }

    } catch (error) {

        formStatus.textContent =
            "Connection error. Please try again.";

        formStatus.style.color = "#EF4444";

    } finally {

        submitButton.disabled = false;

    }
});

