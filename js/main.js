
// Find elements to animate
const els = document.querySelectorAll(
    ".section-heading, .about-content, .journey > *, .skills > *, .projects > *, .contact > *"
);

// Add animation class
els.forEach((el) => {
    el.classList.add("reveal");
});

// Show elements when they enter the screen
const obs = new IntersectionObserver((items) => {
    items.forEach((item) => {
        if (item.isIntersecting) {
            item.target.classList.add("is-visible");
            obs.unobserve(item.target);
        }
    });
}, {
    threshold: 0.15
});

// Watch all elements
els.forEach((el) => obs.observe(el));


// Mobile navigation
const menuBtn = document.getElementById("menuToggle");
const nav = document.getElementById("navLinks");

if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("show");

        menuBtn.classList.toggle("open", isOpen);
        menuBtn.setAttribute("aria-expanded", isOpen);
    });

    // Close menu after selecting a page
    nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            nav.classList.remove("show");
            menuBtn.classList.remove("open");
            menuBtn.setAttribute("aria-expanded", "false");
        });
    });
}

// Highlight the current page
const page = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll(".nav-links a").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === page);
});
