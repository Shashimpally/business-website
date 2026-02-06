/* ===============================
   MAIN JAVASCRIPT FILE
   Handles global site interactions
================================ */

document.addEventListener("DOMContentLoaded", () => {

    console.log("Main JS Loaded");

    /* ===============================
       MOBILE MENU TOGGLE
    =============================== */

    const menuBtn = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuBtn && navLinks) {
        menuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("active");
        });
    }

    /* ===============================
       CLOSE MENU AFTER CLICK (MOBILE)
    =============================== */

    const navItems = document.querySelectorAll(".nav-links a");

    navItems.forEach(link => {
        link.addEventListener("click", () => {
            if (navLinks.classList.contains("active")) {
                navLinks.classList.remove("active");
            }
        });
    });

    /* ===============================
       SMOOTH SCROLLING
    =============================== */

    const anchors = document.querySelectorAll('a[href^="#"]');

    anchors.forEach(anchor => {
        anchor.addEventListener("click", function (e) {

            const targetId = this.getAttribute("href");

            if (targetId === "#") return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                e.preventDefault();

                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

});
