// Theme Toggle
const toggleBtn = document.getElementById("theme-toggle");
if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-theme");
        if (document.body.classList.contains("dark-theme")) {
            toggleBtn.textContent = "Light Theme";
        } else {
            toggleBtn.textContent = "Dark Theme";
        }
    });
}

// Hamburger Menu
const hamburger = document.getElementById("hamburger");
const navList = document.querySelector(".nav-list");

if (hamburger) {
    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navList.classList.toggle("active");
    });

    // Close menu when link is clicked
    navList.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            hamburger.classList.remove("active");
            navList.classList.remove("active");
        });
    });
}

// Typing Animation
const roles = ["Web Developer", "Frontend Developer", "Full Stack Developer"];
let currentIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingSpeed = 100;
const deletingSpeed = 50;
const pauseTime = 1500;

function startTyping() {
    const typingElement = document.querySelector(".typing");
    if (!typingElement) return;

    const currentRole = roles[currentIndex];

    if (!isDeleting) {
        // Typing forward
        if (charIndex < currentRole.length) {
            typingElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            setTimeout(startTyping, typingSpeed);
        } else {
            // Pause before deleting
            isDeleting = true;
            setTimeout(startTyping, pauseTime);
        }
    } else {
        // Deleting backward
        if (charIndex > 0) {
            charIndex--;
            typingElement.textContent = currentRole.substring(0, charIndex);
            setTimeout(startTyping, deletingSpeed);
        } else {
            // Move to next role
            isDeleting = false;
            currentIndex = (currentIndex + 1) % roles.length;
            setTimeout(startTyping, 300);
        }
    }
}

// Start animation when DOM is ready
document.addEventListener("DOMContentLoaded", startTyping);
