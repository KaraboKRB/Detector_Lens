// =========================================
// DETECTOR_LENS — LEARN MORE
// Interactive Effects
// =========================================


// 1. SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(
    ".section-heading, .about-story, .feature-card, " +
    ".process-card, .responsible-content, .vision-story, " +
    ".future-card, .closing-section"
);

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {

    revealElements.forEach(element => {
        element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

}


// 2. ACTIVE NAVIGATION

const navigationLinks = document.querySelectorAll(
    ".nav-links a"
);

const pageSections = document.querySelectorAll(
    "main section[id]"
);

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    navigationLinks.forEach(link => {

                        link.classList.remove("active");

                        if (
                            link.getAttribute("href") ===
                            `#${entry.target.id}`
                        ) {
                            link.classList.add("active");
                        }

                    });

                }

            });

        },
        {
            rootMargin: "-35% 0px -55% 0px"
        }
    );

    pageSections.forEach(section => {
        sectionObserver.observe(section);
    });

}


// 3. NAVIGATION SCROLL OFFSET

navigationLinks.forEach(link => {

    link.addEventListener("click", event => {

        const targetId = link.getAttribute("href");

        if (!targetId || !targetId.startsWith("#")) {
            return;
        }

        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: prefersReducedMotion ? "auto" : "smooth",
                block: "start"
            });

        }

    });

});


// 3b. HEADER SCROLLED STATE

const mainHeader = document.querySelector(".main-header");

if (mainHeader) {

    const updateHeader = () => {
        mainHeader.classList.toggle("scrolled", window.scrollY > 10);
    };

    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();

}


// 4. SUBTLE BACKGROUND MOVEMENT

const background = document.querySelector(
    ".background-effects"
);

if (background && !prefersReducedMotion) {

    window.addEventListener("scroll", () => {

        const scrollPosition = window.scrollY;

        background.style.setProperty(
            "--scroll-position",
            `${scrollPosition * 0.12}px`
        );

    }, { passive: true });

}


// 5. CURRENT YEAR IN FOOTER

const footerYear = document.querySelector(
    ".main-footer .copyright-year"
);

if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}