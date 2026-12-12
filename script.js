document.addEventListener("DOMContentLoaded", () => {
    const heroSection = document.querySelector(".hero-section");
    const heroImage = document.getElementById("heroImage");

    if (heroSection && heroImage) {
        heroSection.addEventListener("mousemove", (e) => {
            // Only apply parallax on desktop viewports
            if (window.innerWidth > 900) {
                const xAxis = (window.innerWidth / 2 - e.pageX) / 35;
                const yAxis = (window.innerHeight / 2 - e.pageY) / 35;
                
                heroImage.style.transform = `translate(${xAxis}px, ${yAxis}px)`;
            }
        });

        // Reset position smoothly when mouse leaves the hero section
        heroSection.addEventListener("mouseleave", () => {
            heroImage.style.transform = "translate(0px, 0px)";
        });
    }
});

// navigation bar
document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.getElementById("navbar");
    const hamburgerBtn = document.getElementById("hamburgerBtn");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-link");

    // 1. Toggle Mobile Menu
    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener("click", () => {
            const isOpen = navMenu.classList.toggle("open");
            hamburgerBtn.classList.toggle("active");
            hamburgerBtn.setAttribute("aria-expanded", isOpen);
        });
    }

    // 2. Close Mobile Menu & Set Active State on Link Click
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.forEach((item) => item.classList.remove("active"));
            link.classList.add("active");

            if (navMenu.classList.contains("open")) {
                navMenu.classList.remove("open");
                hamburgerBtn.classList.remove("active");
                hamburgerBtn.setAttribute("aria-expanded", "false");
            }
        });
    });

    // 3. Add Scroll Shadow Effect
    window.addEventListener("scroll", () => {
        if (window.scrollY > 20) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });
});

// footer
document.addEventListener("DOMContentLoaded", () => {
    // 1. Dynamic Copyright Year
    const yearSpan = document.getElementById("currentYear");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Smooth Scroll Back to Top
    const backToTopBtn = document.getElementById("backToTopBtn");
    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
});
// about section code
document.addEventListener("DOMContentLoaded", () => {
    const revealElements = document.querySelectorAll(".reveal-on-scroll");
    const counters = document.querySelectorAll("[data-target]");
    let countersStarted = false;

    // 1. Scroll Reveal Observer
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");

                // Trigger number counters once the About section becomes visible
                if (!countersStarted && entry.target.closest("#about")) {
                    countersStarted = true;
                    animateCounters();
                }

                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    revealElements.forEach((el) => revealObserver.observe(el));

    // 2. Smooth Number Counter Animation
    function animateCounters() {
        counters.forEach((counter) => {
            const target = +counter.getAttribute("data-target");
            const duration = 1500; // ms
            const stepTime = Math.max(Math.floor(duration / target), 25);
            let current = 0;

            const timer = setInterval(() => {
                current += 1;
                counter.textContent = current;
                if (current >= target) {
                    counter.textContent = target;
                    clearInterval(timer);
                }
            }, stepTime);
        });
    }
});
// skill section code
document.addEventListener("DOMContentLoaded", () => {
    const skillTabs = document.querySelectorAll(".skill-tab");
    const skillCards = document.querySelectorAll(".skill-card");
    const progressFills = document.querySelectorAll(".progress-fill");
    const skillsSection = document.getElementById("skills");

    // 1. Animate Progress Bars on Scroll
    function fillProgressBars() {
        progressFills.forEach((bar) => {
            const targetWidth = bar.getAttribute("data-width");
            bar.style.width = targetWidth;
        });
    }

    if (skillsSection) {
        const skillsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    fillProgressBars();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        skillsObserver.observe(skillsSection);
    }

    // 2. Category Filter Tabs
    skillTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            // Update active tab styling
            skillTabs.forEach((btn) => {
                btn.classList.remove("active");
                btn.setAttribute("aria-selected", "false");
            });
            tab.classList.add("active");
            tab.setAttribute("aria-selected", "true");

            const filter = tab.getAttribute("data-filter");

            skillCards.forEach((card) => {
                const category = card.getAttribute("data-category");
                if (filter === "all" || category === filter) {
                    card.classList.remove("hide");
                    card.classList.add("visible");
                } else {
                    card.classList.add("hide");
                }
            });
        });
    });
});
// project section code
document.addEventListener("DOMContentLoaded", () => {
    const projectTabs = document.querySelectorAll(".project-tab");
    const projectCards = document.querySelectorAll(".project-card");

    projectTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            projectTabs.forEach((btn) => {
                btn.classList.remove("active");
                btn.setAttribute("aria-selected", "false");
            });
            tab.classList.add("active");
            tab.setAttribute("aria-selected", "true");

            const filter = tab.getAttribute("data-filter");

            projectCards.forEach((card) => {
                const category = card.getAttribute("data-category");
                if (filter === "all" || category === filter) {
                    card.classList.remove("hide");
                    card.classList.add("visible");
                } else {
                    card.classList.add("hide");
                }
            });
        });
    });
});
// gallery section code
document.addEventListener("DOMContentLoaded", () => {
    const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
    const lightboxModal = document.getElementById("lightboxModal");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxCategory = document.getElementById("lightboxCategory");
    const lightboxCounter = document.getElementById("lightboxCounter");
    const closeBtn = document.getElementById("lightboxClose");
    const prevBtn = document.getElementById("lightboxPrev");
    const nextBtn = document.getElementById("lightboxNext");

    let currentIndex = 0;

    function openLightbox(index) {
        currentIndex = index;
        updateLightboxContent();
        lightboxModal.classList.add("open");
        lightboxModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
        lightboxModal.classList.remove("open");
        lightboxModal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    function updateLightboxContent() {
        const item = galleryItems[currentIndex];
        const img = item.querySelector(".gallery-img");
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxTitle.textContent = item.getAttribute("data-title") || "";
        lightboxCategory.textContent = item.getAttribute("data-category") || "";
        lightboxCounter.textContent = `${currentIndex + 1} / ${galleryItems.length}`;
    }

    function showNext() {
        currentIndex = (currentIndex + 1) % galleryItems.length;
        updateLightboxContent();
    }

    function showPrev() {
        currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
        updateLightboxContent();
    }

    if (galleryItems.length && lightboxModal) {
        galleryItems.forEach((item, index) => {
            item.addEventListener("click", () => openLightbox(index));
        });

        closeBtn.addEventListener("click", closeLightbox);
        nextBtn.addEventListener("click", showNext);
        prevBtn.addEventListener("click", showPrev);

        // Close when clicking outside the image
        lightboxModal.addEventListener("click", (e) => {
            if (e.target === lightboxModal) {
                closeLightbox();
            }
        });

        // Keyboard navigation (Escape, Left/Right Arrows)
        document.addEventListener("keydown", (e) => {
            if (!lightboxModal.classList.contains("open")) return;
            if (e.key === "Escape") closeLightbox();
            if (e.key === "ArrowRight") showNext();
            if (e.key === "ArrowLeft") showPrev();
        });
    }
});
// contact section code
document.addEventListener("DOMContentLoaded", () => {
    // 1. One-Click Copy Email
    const copyEmailBtn = document.getElementById("copyEmailBtn");
    const emailText = document.getElementById("emailText");

    if (copyEmailBtn && emailText) {
        copyEmailBtn.addEventListener("click", () => {
            navigator.clipboard.writeText(emailText.textContent.trim()).then(() => {
                const originalHTML = copyEmailBtn.innerHTML;
                copyEmailBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
                copyEmailBtn.title = "Copied!";
                setTimeout(() => {
                    copyEmailBtn.innerHTML = originalHTML;
                    copyEmailBtn.title = "Copy Email";
                }, 2000);
            });
        });
    }

    // 2. Contact Form Validation & Submission
    const contactForm = document.getElementById("contactForm");
    const nameInput = document.getElementById("senderName");
    const emailInput = document.getElementById("senderEmail");
    const messageInput = document.getElementById("senderMessage");
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");
    const formStatus = document.getElementById("formStatus");

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            let isValid = true;

            // Reset errors
            nameError.textContent = "";
            emailError.textContent = "";
            messageError.textContent = "";
            formStatus.className = "form-status";
            formStatus.textContent = "";

            // Validate Name
            if (nameInput.value.trim().length < 2) {
                nameError.textContent = "Please enter your name.";
                isValid = false;
            }

            // Validate Email
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(emailInput.value.trim())) {
                emailError.textContent = "Please enter a valid email address.";
                isValid = false;
            }

            // Validate Message
            if (messageInput.value.trim().length < 10) {
                messageError.textContent = "Please write at least 10 characters about your project.";
                isValid = false;
            }

            if (isValid) {
                formStatus.classList.add("success");
                formStatus.textContent = `Thanks, ${nameInput.value.trim()}! Your message has been sent. Mim will reply soon.`;
                contactForm.reset();
            }
        });
    }
});