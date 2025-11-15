const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    const icon = menuToggle.querySelector("i");
    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-times");
});

// Mobile dropdown toggle
if (window.innerWidth <= 768) {
    document.querySelectorAll(".dropdown > a").forEach((link) => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const parent = link.parentElement;

            // Close other dropdowns
            document.querySelectorAll(".dropdown").forEach((dropdown) => {
                if (dropdown !== parent) {
                    dropdown.classList.remove("active");
                }
            });

            parent.classList.toggle("active");
        });
    });
}

// Close menu when clicking on a dropdown item
document.querySelectorAll(".dropdown-item").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        const icon = menuToggle.querySelector("i");
        icon.classList.add("fa-bars");
        icon.classList.remove("fa-times");
    });
});

// Scroll to Top Button
const scrollToTopBtn = document.getElementById("scrollToTop");
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add("visible");
    } else {
        scrollToTopBtn.classList.remove("visible");
    }

    // Header scroll effect
    if (window.pageYOffset > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

scrollToTopBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth",
    });
});

// Duplicate carousel items for infinite scroll
const carouselTrack = document.getElementById("carouselTrack");
const carouselItems = Array.from(carouselTrack.children);

// Clone items to create seamless loop
carouselItems.forEach((item) => {
    const clone = item.cloneNode(true);
    carouselTrack.appendChild(clone);
});

// ============================================
// Language Toggle Functionality
// ============================================

const langToggle = document.getElementById("langToggle");
const currentLangSpan = document.getElementById("currentLang");

// Get saved language from localStorage or default to 'en'
let currentLang = localStorage.getItem("language") || "en";

// Function to change language
function changeLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("language", lang);

    // Update button text
    currentLangSpan.textContent = lang === "en" ? "AR" : "EN";

    // Update all elements with data-en and data-ar attributes
    document.querySelectorAll("[data-en][data-ar]").forEach((element) => {
        const text = lang === "en" ? element.getAttribute("data-en") : element.getAttribute("data-ar");
        element.textContent = text;
    });
}

// Initialize language on page load
changeLanguage(currentLang);

// Language toggle button click event
langToggle.addEventListener("click", () => {
    const newLang = currentLang === "en" ? "ar" : "en";
    changeLanguage(newLang);

    // Add animation effect
    langToggle.style.transform = "scale(0.9)";
    setTimeout(() => {
        langToggle.style.transform = "scale(1)";
    }, 150);
});

// Keyboard accessibility for language toggle
langToggle.addEventListener("keypress", (e) => {
    if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        langToggle.click();
    }
});