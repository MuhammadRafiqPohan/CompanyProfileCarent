
(() => {
    "use strict";

    const hero = document.querySelector("#beranda");

    if (!hero) return;

    // Hormati pengaturan aksesibilitas pengguna.
    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    const background = hero.querySelector(".hero-bg-img");
    const fog = hero.querySelector(".coldwater-fog-canvas");
    const headline = hero.querySelector(".hero-headline-wrap");
    const panel = hero.querySelector(".hero-identity-panel");

    if (!background || !headline || !panel) return;

    let ticking = false;
    let visible = false;

    let lastScrollY = window.scrollY;
    let lastTime = performance.now();

    let targetSkew = 0;
    let currentSkew = 0;
    let targetPanelSkew = 0;
    let currentPanelSkew = 0;

    let animationFrame = null;

    const clamp = (value, min, max) =>
        Math.min(Math.max(value, min), max);

    // -------------------------------------
    // PARALLAX
    // -------------------------------------

    function updateParallax() {
        const rect = hero.getBoundingClientRect();

        // Jarak scroll relatif terhadap posisi awal hero.
        const distance = Math.max(0, -rect.top);

        if (background) {
            background.style.setProperty(
                "--parallax-y",
                `${distance * 0.22}px`
            );
        }

        if (fog) {
            fog.style.setProperty(
                "--parallax-y",
                `${distance * 0.14}px`
            );
        }

        if (panel) {
            panel.style.setProperty(
                "--panel-parallax-y",
                `${distance * 0.08}px`
            );
        }
    }

    // -------------------------------------
    // VELOCITY SKEW
    // -------------------------------------

    function measureScrollVelocity() {
        const now = performance.now();
        const currentScrollY = window.scrollY;

        const deltaScroll = currentScrollY - lastScrollY;
        const deltaTime = Math.max(now - lastTime, 1);

        // Kecepatan scroll dalam pixel per milidetik.
        const velocity = deltaScroll / deltaTime;

        // Batasi kemiringan agar tidak berlebihan.
        targetSkew = clamp(
            velocity * -2.2,
            -2.2,
            2.2
        );

        targetPanelSkew = clamp(
            velocity * -0.55,
            -0.55,
            0.55
        );

        lastScrollY = currentScrollY;
        lastTime = now;
    }

    function animateSkew() {
        // Easing membuat gerakan terasa halus.
        currentSkew +=
            (targetSkew - currentSkew) * 0.13;

        currentPanelSkew +=
            (targetPanelSkew - currentPanelSkew) * 0.12;

        headline.style.setProperty(
            "--velocity-skew",
            `${currentSkew.toFixed(3)}deg`
        );

        panel.style.setProperty(
            "--panel-skew",
            `${currentPanelSkew.toFixed(3)}deg`
        );

        // Ketika scroll berhenti, target kembali ke nol.
        targetSkew *= 0.88;
        targetPanelSkew *= 0.88;

        const stillMoving =
            Math.abs(currentSkew) > 0.01 ||
            Math.abs(currentPanelSkew) > 0.01 ||
            Math.abs(targetSkew) > 0.01;

        if (stillMoving && visible) {
            animationFrame = requestAnimationFrame(animateSkew);
        } else {
            currentSkew = 0;
            currentPanelSkew = 0;

            headline.style.setProperty(
                "--velocity-skew",
                "0deg"
            );

            panel.style.setProperty(
                "--panel-skew",
                "0deg"
            );

            animationFrame = null;
        }
    }

    // -------------------------------------
    // SCROLL EVENT
    // -------------------------------------

    function onScroll() {
        if (!visible) return;

        updateParallax();
        measureScrollVelocity();

        if (!animationFrame) {
            animationFrame =
                requestAnimationFrame(animateSkew);
        }
    }

    window.addEventListener(
        "scroll",
        onScroll,
        { passive: true }
    );

    // -------------------------------------
    // VISIBILITY OPTIMIZATION
    // -------------------------------------

    const observer = new IntersectionObserver(
        (entries) => {
            visible = entries[0].isIntersecting;

            if (visible) {
                lastScrollY = window.scrollY;
                lastTime = performance.now();
                updateParallax();
            } else {
                targetSkew = 0;
                targetPanelSkew = 0;

                if (animationFrame) {
                    cancelAnimationFrame(animationFrame);
                    animationFrame = null;
                }

                headline.style.setProperty(
                    "--velocity-skew",
                    "0deg"
                );

                panel.style.setProperty(
                    "--panel-skew",
                    "0deg"
                );
            }
        },
        { threshold: 0 }
    );

    observer.observe(hero);

    // Posisi awal dan perubahan ukuran layar.
    window.addEventListener(
        "resize",
        updateParallax,
        { passive: true }
    );

    updateParallax();

})();