const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
      if (entry.isIntersecting) {
          entry.target.classList.add('show');
          observer.unobserve(entry.target);
      }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(element => {
  observer.observe(element);
});

// Close mobile navigation after selecting a section
document.querySelectorAll('#navigation .nav-link').forEach(link => {
  link.addEventListener('click', () => {
      const menu = document.getElementById('navigation');

      if (menu.classList.contains('show')) {
          bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
  });
});

// =================================
// EXTRA PORTFOLIO INTERACTIONS
// =================================

// SCROLL PROGRESS BAR
const progressBar = document.getElementById("scrollProgress");

window.addEventListener("scroll", () => {
    const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollable > 0
        ? (window.scrollY / scrollable) * 100
        : 0;

    progressBar.style.width = progress + "%";
}, { passive: true });


// BACK TO TOP BUTTON
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 450);
}, { passive: true });

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// MOUSE FOLLOWING GLOW
const cursorGlow = document.getElementById("cursorGlow");

if (window.matchMedia("(pointer: fine)").matches) {
    document.addEventListener("mousemove", (event) => {
        cursorGlow.style.left = event.clientX + "px";
        cursorGlow.style.top = event.clientY + "px";
        cursorGlow.style.opacity = "1";
    });

    document.addEventListener("mouseleave", () => {
        cursorGlow.style.opacity = "0";
    });
}

/* =========================================
   PREMIUM GSAP ANIMATIONS
   ========================================= */

   document.addEventListener("DOMContentLoaded", () => {

    // Check browser support and accessibility preference
    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
        console.warn("GSAP animations could not be loaded.");
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    // -------------------------------------
    // 1. CINEMATIC HERO INTRO
    // -------------------------------------

    const heroTimeline = gsap.timeline({
        defaults: {
            ease: "power3.out"
        }
    });

    heroTimeline
        .from(".hero-topline", {
            y: 20,
            opacity: 0,
            duration: 0.8
        })
        .from(".hero-line", {
            y: 75,
            opacity: 0,
            rotateX: -35,
            duration: 0.7,
            stagger: 0.18,
            transformOrigin: "top center"
        }, "-=0.45")
        .from(".hero-description", {
            y: 25,
            opacity: 0,
            duration: 0.8
        }, "-=0.5")
        .from(".hero-buttons a", {
            y: 20,
            opacity: 0,
            duration: 0.6,
            stagger: 0.12
        }, "-=0.45")
        .from(".hero-art", {
            x: 70,
            opacity: 0,
            scale: 0.92,
            duration: 1.2,
            ease: "power3.out"
        }, "-=1")
        .from(".hero-foot span", {
            y: 15,
            opacity: 0,
            stagger: 0.1,
            duration: 0.6
        }, "-=0.5");

    // -------------------------------------
    // 2. SCROLL-TRIGGERED SECTION ANIMATIONS
    // -------------------------------------

    const revealTargets = [
        ".edu-entry",
        ".skill-category",
        ".project",
        ".fact",
        ".milestone",
        ".milestone-feature",
        ".certificate",
        ".about-note",
        ".skill-aside",
        ".contact-panel"
    ];

    revealTargets.forEach(selector => {
        gsap.utils.toArray(selector).forEach((element, index) => {

            gsap.fromTo(element,
                {
                    y: 45,
                    opacity: 0
                },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.85,
                    delay: (index % 3) * 0.07,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: element,
                        start: "top 88%",
                        once: true
                    }
                }
            );

        });
    });

    // -------------------------------------
    // 3. SECTION HEADING REVEALS
    // -------------------------------------

    gsap.utils.toArray(
        ".section-heading, .about-heading"
    ).forEach(heading => {

        gsap.fromTo(heading,
            {
                y: 35,
                opacity: 0,
                clipPath: "inset(0 0 100% 0)"
            },
            {
                y: 0,
                opacity: 1,
                clipPath: "inset(0 0 0% 0)",
                duration: 0.7,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: heading,
                    start: "top 95%",
                    once: true
                }
            }
        );

    });

    // -------------------------------------
    // 4. PROJECT CARD 3D TILT
    // -------------------------------------

    const canHover = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    if (canHover) {

        document.querySelectorAll(".project-art").forEach(card => {

            card.addEventListener("mousemove", event => {

                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateY = ((x - centerX) / centerX) * 5;
                const rotateX = ((centerY - y) / centerY) * 5;

                card.style.transform =
                    `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;

            });

            card.addEventListener("mouseleave", () => {

                card.style.transform =
                    "perspective(900px) rotateX(0deg) rotateY(0deg)";

            });

        });

    }

    // -------------------------------------
    // 5. MAGNETIC BUTTONS
    // -------------------------------------

    if (canHover) {

        const magneticElements = document.querySelectorAll(
            ".btn-ink, .btn-outline, .nav-cta"
        );

        magneticElements.forEach(button => {

            button.addEventListener("mousemove", event => {

                const rect = button.getBoundingClientRect();

                const x = event.clientX - rect.left - rect.width / 2;
                const y = event.clientY - rect.top - rect.height / 2;

                gsap.to(button, {
                    x: x * 0.12,
                    y: y * 0.18,
                    duration: 0.3,
                    ease: "power2.out"
                });

            });

            button.addEventListener("mouseleave", () => {

                gsap.to(button, {
                    x: 0,
                    y: 0,
                    duration: 0.6,
                    ease: "elastic.out(1, 0.4)"
                });

            });

        });

    }

    // -------------------------------------
    // 6. SKILL CHIP ENTRANCES
    // -------------------------------------

    gsap.utils.toArray(".skill").forEach((chip, index) => {

        gsap.from(chip, {
            y: 20,
            opacity: 0,
            scale: 0.85,
            duration: 0.5,
            delay: (index % 4) * 0.08,
            ease: "back.out(1.7)",
            scrollTrigger: {
                trigger: chip,
                start: "top 92%",
                once: true
            }
        });

    });

    // -------------------------------------
    // 7. PARALLAX HERO PHOTO
    // -------------------------------------

    if (canHover) {

        const heroArt = document.querySelector(".hero-art");

        if (heroArt) {

            heroArt.addEventListener("mousemove", event => {

                const rect = heroArt.getBoundingClientRect();

                const x = (event.clientX - rect.left) / rect.width - 0.5;
                const y = (event.clientY - rect.top) / rect.height - 0.5;

                gsap.to(".photo-frame", {
                    x: x * 10,
                    y: y * 10,
                    duration: 0.6,
                    ease: "power2.out"
                });

                gsap.to(".photo-sticker", {
                    x: x * -15,
                    y: y * -12,
                    duration: 0.7,
                    ease: "power2.out"
                });

            });

            heroArt.addEventListener("mouseleave", () => {

                gsap.to(
                    ".photo-frame, .photo-sticker",
                    {
                        x: 0,
                        y: 0,
                        duration: 0.8,
                        ease: "power3.out"
                    }
                );

            });

        }

    }

    // -------------------------------------
    // 8. FOOTER ENTRANCE
    // -------------------------------------

    gsap.from("footer .container > *", {
        y: 20,
        opacity: 0,
        stagger: 0.07,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
            trigger: "footer",
            start: "top 95%",
            once: true
        }
    });

    // Refresh positions after images and fonts load
    window.addEventListener("load", () => {
        ScrollTrigger.refresh();
    });

});
