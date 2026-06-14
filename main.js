/* =====================================================
   D MESLANE PROJECTS
   MAIN JAVASCRIPT
   Version: 1.0
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    initMobileMenu();
    initStickyHeader();
    initAnimatedCounters();
    initProjectFilter();
    initScrollReveal();
    initContactForm();
    initSmoothScroll();
    initBackToTop();

});

/* =====================================================
   MOBILE NAVIGATION
===================================================== */

function initMobileMenu() {

    const menuBtn = document.getElementById("menu-btn");
    const nav = document.getElementById("nav");

    if (!menuBtn || !nav) return;

    menuBtn.addEventListener("click", () => {

        nav.classList.toggle("active");

        if (nav.classList.contains("active")) {
            menuBtn.innerHTML = "✕";
        } else {
            menuBtn.innerHTML = "☰";
        }

    });

    const links = nav.querySelectorAll("a");

    links.forEach(link => {

        link.addEventListener("click", () => {

            nav.classList.remove("active");
            menuBtn.innerHTML = "☰";

        });

    });

}

/* =====================================================
   STICKY HEADER
===================================================== */

function initStickyHeader() {

    const header = document.querySelector(".header");

    if (!header) return;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

    });

}

/* =====================================================
   ANIMATED COUNTERS
===================================================== */

function initAnimatedCounters() {

    const counters = document.querySelectorAll("[data-target]");

    if (!counters.length) return;

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const counter = entry.target;
            const target = parseInt(counter.dataset.target);

            animateCounter(counter, target);

            observer.unobserve(counter);

        });

    }, {
        threshold: 0.5
    });

    counters.forEach(counter => {
        observer.observe(counter);
    });

}

function animateCounter(element, target) {

    let current = 0;

    const increment = target / 100;

    const timer = setInterval(() => {

        current += increment;

        if (current >= target) {

            element.innerText = target + "+";
            clearInterval(timer);
            return;

        }

        element.innerText = Math.floor(current);

    }, 20);

}

/* =====================================================
   PROJECT FILTERING
===================================================== */

function initProjectFilter() {

    const buttons = document.querySelectorAll(".filter-btn");
    const projects = document.querySelectorAll(".project-card");

    if (!buttons.length || !projects.length) return;

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            buttons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            const filter = button.dataset.filter;

            projects.forEach(project => {

                if (
                    filter === "all" ||
                    project.classList.contains(filter)
                ) {

                    project.style.display = "block";

                } else {

                    project.style.display = "none";

                }

            });

        });

    });

}

/* =====================================================
   SCROLL REVEAL ANIMATION
===================================================== */

function initScrollReveal() {

    const revealElements = document.querySelectorAll(
        ".service-card, .service-box, .project-card, .feature-box, .value-card, .process-card, .info-card, .stat-box"
    );

    if (!revealElements.length) return;

    revealElements.forEach(el => {
        el.classList.add("fade-up");
    });

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    }, {
        threshold: 0.15
    });

    revealElements.forEach(el => {
        observer.observe(el);
    });

}

/* =====================================================
   CONTACT FORM VALIDATION
===================================================== */

function initContactForm() {

    const form = document.getElementById("quoteForm");

    if (!form) return;

    form.addEventListener("submit", function(e) {

        e.preventDefault();

        const name =
            form.querySelector('[name="name"]').value.trim();

        const email =
            form.querySelector('[name="email"]').value.trim();

        const phone =
            form.querySelector('[name="phone"]').value.trim();

        const service =
            form.querySelector('[name="service"]').value.trim();

        const message =
            form.querySelector('[name="message"]').value.trim();

        if (
            name === "" ||
            email === "" ||
            phone === "" ||
            service === "" ||
            message === ""
        ) {

            alert("Please complete all required fields.");

            return;
        }

        if (!validateEmail(email)) {

            alert("Please enter a valid email address.");

            return;
        }

        alert(
            "Thank you for your enquiry. We will contact you shortly."
        );

        form.reset();

    });

}

function validateEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

}

/* =====================================================
   SMOOTH SCROLL
===================================================== */

function initSmoothScroll() {

    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {

        link.addEventListener("click", function(e) {

            const targetId = this.getAttribute("href");

            if (targetId === "#") return;

            const target =
                document.querySelector(targetId);

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });

}

/* =====================================================
   BACK TO TOP BUTTON
===================================================== */

function initBackToTop() {

    const button = document.createElement("button");

    button.innerHTML = "↑";

    button.id = "backToTop";

    document.body.appendChild(button);

    button.style.position = "fixed";
    button.style.bottom = "105px";
    button.style.right = "25px";
    button.style.width = "50px";
    button.style.height = "50px";
    button.style.border = "none";
    button.style.borderRadius = "50%";
    button.style.cursor = "pointer";
    button.style.fontSize = "22px";
    button.style.fontWeight = "bold";
    button.style.background = "#f57c00";
    button.style.color = "#fff";
    button.style.display = "none";
    button.style.zIndex = "999";

    window.addEventListener("scroll", () => {

        if (window.scrollY > 500) {

            button.style.display = "block";

        } else {

            button.style.display = "none";

        }

    });

    button.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

/* =====================================================
   PRELOADER SUPPORT (OPTIONAL)
===================================================== */

window.addEventListener("load", () => {

    const loader =
        document.querySelector(".preloader");

    if (loader) {

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        }, 500);

    }

});

/* =====================================================
   WHATSAPP QUICK QUOTE
===================================================== */

function sendWhatsAppQuote() {

    const message =
        encodeURIComponent(
            "Hello D Meslane Projects. I would like to request a quotation."
        );

    window.open(
        `https://wa.me/27736250211?text=${message}`,
        "_blank"
    );

}

/* =====================================================
   CURRENT YEAR AUTO UPDATE
===================================================== */

(function () {

    const yearElements =
        document.querySelectorAll(".current-year");

    const year = new Date().getFullYear();

    yearElements.forEach(el => {

        el.textContent = year;

    });

})();
