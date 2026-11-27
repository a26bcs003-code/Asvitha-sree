
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


// DARK AND LIGHT MODE

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");

    themeToggle.textContent = isLight ? "☾" : "☼";

    themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark mode" : "Switch to light mode"
    );

    localStorage.setItem(
        "portfolio-theme",
        isLight ? "light" : "dark"
    );
});

// Load saved theme
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
    document.body.classList.add("light");
    themeToggle.textContent = "☾";
    themeToggle.setAttribute("aria-label", "Switch to dark mode");
}


// TYPING ANIMATION

const typing = document.getElementById("typing");

const words = [
    "Frontend Developer",
    "Web Designer",
    "Creative Student",
    "AI Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typing.textContent = currentWord.substring(0, charIndex);

    let speed = deleting ? 50 : 100;

    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1200;
    }

    else if (deleting && charIndex === 0) {
        deleting = false;

        wordIndex = (wordIndex + 1) % words.length;

        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

if (reducedMotion) {
    typing.textContent = words[0];
} else {
    typeEffect();
}


// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".section, .project-card, .education-card, .skill"
);

if ("IntersectionObserver" in window && !reducedMotion) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                    observer.unobserve(entry.target);
                }

            });

        },
        { threshold: 0.15 }
    );

    revealElements.forEach(element => {
        element.classList.add("reveal");
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("show");
    });

}


// ANIMATED SKILL PROGRESS BARS

const skillsSection = document.getElementById("skills");
const skillBars = document.querySelectorAll(".progress-bar");

function animateSkills() {

    skillBars.forEach(bar => {
        bar.style.width = bar.dataset.width;
    });

}

if ("IntersectionObserver" in window && !reducedMotion) {

    const skillObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    animateSkills();
                    observer.unobserve(entry.target);
                }

            });

        },
        { threshold: 0.2 }
    );

    skillObserver.observe(skillsSection);

} else {
    animateSkills();
}


// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    const formMessage = document.getElementById("formMessage");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 2) {

        formMessage.textContent = "Please enter a valid name.";
        formMessage.style.color = "#ff8585";

    }

    else if (!emailPattern.test(email)) {

        formMessage.textContent = "Please enter a valid email address.";
        formMessage.style.color = "#ff8585";

    }

    else if (message.length < 10) {

        formMessage.textContent =
            "Message must contain at least 10 characters.";

        formMessage.style.color = "#ff8585";

    }

    else {

        formMessage.textContent =
            "Thank you, " + name +
            "! Your details are valid. This demo does not send emails.";

        formMessage.style.color = "#00c98d";

        contactForm.reset();

    }

});


// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();
