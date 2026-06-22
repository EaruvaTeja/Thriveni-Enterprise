/* ============================================
   THRIVENI ENTERPRISE — PREMIUM SCRIPTS (UPDATED)
   ============================================ */

document.addEventListener("DOMContentLoaded", () => {
  // ---------- 1. STICKY NAVBAR ----------
  const navbar = document.getElementById("navbar");
  if (navbar) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    });
  }

  // ---------- 2. REVEAL ANIMATION SYSTEM (IntersectionObserver) ----------
  function initRevealAnimations() {
    const revealElements = document.querySelectorAll(
      ".reveal, .reveal-left, .reveal-right",
    );
    if (!revealElements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target); // animate only once
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px",
      },
    );

    revealElements.forEach((el) => observer.observe(el));
  }
  initRevealAnimations();

  // ---------- 3. COUNTER ANIMATION FOR STATS ----------
  function animateCounters() {
    const counters = document.querySelectorAll(".counter[data-target]");
    if (!counters.length) return;

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const counter = entry.target;
            const target = parseFloat(counter.getAttribute("data-target"));
            const duration = 2000; // 2 seconds
            const stepTime = 20;
            const steps = duration / stepTime;
            let current = 0;
            const increment = target / steps;

            const updateCounter = () => {
              current += increment;
              if (current < target) {
                counter.textContent =
                  target % 1 !== 0 ? current.toFixed(1) : Math.floor(current);
                requestAnimationFrame(updateCounter);
              } else {
                counter.textContent =
                  target % 1 !== 0 ? target.toFixed(1) : target;
              }
            };
            updateCounter();
            counterObserver.unobserve(counter);
          }
        });
      },
      { threshold: 0.5 },
    );

    counters.forEach((counter) => counterObserver.observe(counter));
  }
  animateCounters();

  // ---------- 4. FAQ ACCORDION ----------
  function initFaqAccordion() {
    const faqItems = document.querySelectorAll(".faq-item");
    if (!faqItems.length) return;

    faqItems.forEach((item) => {
      const question = item.querySelector(".faq-question");
      if (!question) return;

      question.addEventListener("click", () => {
        faqItems.forEach((other) => {
          const otherQuestion = other.querySelector(".faq-question");
          if (other !== item) {
            other.classList.remove("active");
            if (otherQuestion) {
              otherQuestion.setAttribute("aria-expanded", "false");
            }
          }
        });

        const isExpanded = question.getAttribute("aria-expanded") === "true";
        question.setAttribute("aria-expanded", !isExpanded);
        item.classList.toggle("active");
      });
    });
  }
  initFaqAccordion();

  // ---------- 5. TESTIMONIAL SLIDER (Autoplay + Dots) ----------
  function initSlider(sliderId, trackId, dotsId) {
    const slider = document.getElementById(sliderId);
    const track = document.getElementById(trackId);
    const dotsContainer = document.getElementById(dotsId);
    if (!slider || !track || !dotsContainer) return;

    const cards = track.children;
    if (!cards.length) return;

    let currentIndex = 0;
    let autoPlayInterval;
    let cardWidth = cards[0].getBoundingClientRect().width;

    function updateCardWidth() {
      cardWidth = cards[0].getBoundingClientRect().width;
      goToSlide(currentIndex);
    }

    dotsContainer.innerHTML = "";
    for (let i = 0; i < cards.length; i++) {
      const dot = document.createElement("span");
      dot.classList.add("dot");
      if (i === 0) dot.classList.add("active");
      dot.addEventListener("click", () => goToSlide(i));
      dotsContainer.appendChild(dot);
    }

    function goToSlide(index) {
      currentIndex = index;
      track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
      const dots = dotsContainer.querySelectorAll(".dot");
      dots.forEach((d, i) => {
        d.classList.toggle("active", i === index);
      });
    }

    function nextSlide() {
      currentIndex = (currentIndex + 1) % cards.length;
      goToSlide(currentIndex);
    }

    function startAutoPlay() {
      stopAutoPlay();
      autoPlayInterval = setInterval(nextSlide, 4000);
    }

    function stopAutoPlay() {
      clearInterval(autoPlayInterval);
    }

    goToSlide(0);
    startAutoPlay();

    slider.addEventListener("mouseenter", stopAutoPlay);
    slider.addEventListener("mouseleave", startAutoPlay);

    let touchStartX = 0;
    track.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
        stopAutoPlay();
      },
      { passive: true },
    );
    track.addEventListener("touchend", (e) => {
      const touchEndX = e.changedTouches[0].screenX;
      if (touchStartX - touchEndX > 50) {
        nextSlide();
      } else if (touchEndX - touchStartX > 50) {
        currentIndex = (currentIndex - 1 + cards.length) % cards.length;
        goToSlide(currentIndex);
      }
      startAutoPlay();
    });

    window.addEventListener("resize", updateCardWidth);
  }

  if (document.getElementById("testimonialSlider")) {
    initSlider("testimonialSlider", "testimonialTrack", "testimonialDots");
  }
  if (document.getElementById("projectSlider")) {
    initSlider("projectSlider", "projectTrack", "projectDots");
  }

  // ---------- 6. BACK-TO-TOP BUTTON ----------
  const backToTopBtn = document.getElementById("backToTop");
  if (backToTopBtn) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add("visible");
      } else {
        backToTopBtn.classList.remove("visible");
      }
    });
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ---------- 7. ACTIVE NAV LINK HIGHLIGHTING ----------
  function setActiveNavLink() {
    const currentPath =
      window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-link").forEach((link) => {
      const href = link.getAttribute("href");
      if (href === currentPath) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  }
  setActiveNavLink();

  // ---------- 8. SMOOTH SCROLLING FOR ANCHOR LINKS (in-page) ----------
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href").substring(1);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
        const navMenu = document.getElementById("navMenu");
        const hamburger = document.getElementById("hamburger");
        if (navMenu) navMenu.classList.remove("active");
        if (hamburger) hamburger.classList.remove("active");
      }
    });
  });

  // ---------- 9. SOLAR SAVINGS CALCULATOR (Dual Slider with --fill) ----------
  function initSolarCalculator() {
    const unitsSlider = document.getElementById("monthlyUnits");
    const rateSlider = document.getElementById("electricityRate");
    if (!unitsSlider || !rateSlider) return;

    const unitsValue = document.getElementById("unitsValue");
    const rateValue = document.getElementById("rateValue");
    const monthlyBillResult = document.getElementById("monthlyBillResult");
    const annualSavingsResult = document.getElementById("annualSavingsResult");

    function updateSliderBackground(slider) {
      const min = parseFloat(slider.min) || 0;
      const max = parseFloat(slider.max) || 100;
      const value = parseFloat(slider.value);
      const percentage = ((value - min) / (max - min)) * 100;
      slider.style.setProperty("--fill", percentage + "%");
    }

    function calculate() {
      const units = parseFloat(unitsSlider.value) || 0;
      const rate = parseFloat(rateSlider.value) || 0;
      const monthlyBill = units * rate;
      const annualBill = monthlyBill * 12;
      const estimatedSolarOffset = 0.85;
      const annualSavings = annualBill * estimatedSolarOffset;

      if (unitsValue) unitsValue.textContent = units + " kWh";
      if (rateValue) rateValue.textContent = "₹" + rate.toFixed(1);
      if (monthlyBillResult)
        monthlyBillResult.textContent =
          "₹" + monthlyBill.toLocaleString("en-IN");
      if (annualSavingsResult)
        annualSavingsResult.textContent =
          "₹" + Math.round(annualSavings).toLocaleString("en-IN");

      updateSliderBackground(unitsSlider);
      updateSliderBackground(rateSlider);
    }

    calculate();
    unitsSlider.addEventListener("input", calculate);
    rateSlider.addEventListener("input", calculate);
  }
  initSolarCalculator();

  // ---------- 10. MOBILE HAMBURGER MENU ENGINE (RE-BUILT FOR LEFT-SIDE ALIGNMENT) ----------
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");
  
  if (hamburger && navMenu) {
    hamburger.addEventListener("click", (e) => {
      e.stopPropagation(); // Prevents instant closing triggers
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
    });

    // Clean Close Trigger when clicking anywhere outside menu bounds
    document.addEventListener("click", (e) => {
      if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
      }
    });

    // Clean link active reset
    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
      });
    });
  }


  // document.getElementById("year").textContent =
  // new Date().getFullYear();

  // ---------- 11. CONTACT FORM SUCCESS MESSAGE ----------
  const leadForm = document.getElementById("leadForm");
  const formStatus = document.getElementById("formStatus");

  if (leadForm && formStatus) {
    leadForm.addEventListener("submit", (event) => {
      const phone = document.getElementById("customerPhone")?.value.trim();
      const email = document.getElementById("customerEmail")?.value.trim();

      if (!/^[0-9]{10}$/.test(phone)) {
        formStatus.className = "form-status error";
        formStatus.textContent = "Please enter a valid 10-digit mobile number.";
        event.preventDefault();
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formStatus.className = "form-status error";
        formStatus.textContent = "Please enter a valid email address.";
        event.preventDefault();
        return;
      }

      formStatus.className = "form-status success";
      formStatus.textContent = "Submitting your enquiry...";

      setTimeout(() => {
        formStatus.className = "form-status success";
        formStatus.textContent =
          "Thank you! Your enquiry has been submitted successfully.";
        leadForm.reset();
      }, 1500);
    });
  }

/* ==========================================
   FLOATING CONTACT POPUP
========================================== */

const popup =
document.getElementById("contactPopup");

const openBtn =
document.getElementById("openContactPopup");

const closeBtn =
document.getElementById("closeContactPopup");

const floatingForm =
document.getElementById("floatingLeadForm");

const popupStatus =
document.getElementById("popupStatus");

if (popup && openBtn) {

    // Open popup
    openBtn.addEventListener("click", () => {
        popup.classList.add("active");
    });

    // Close popup
    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            popup.classList.remove("active");
        });
    }

    // Close on outside click
    popup.addEventListener("click", (e) => {
        if (e.target === popup) {
            popup.classList.remove("active");
        }
    });

    // Auto popup on Home + Contact pages
    const page =
        window.location.pathname
        .split("/")
        .pop()
        .toLowerCase();

    if (
        page === "" ||
        page === "index.html" ||
        page === "contact.html"
    ) {

        setTimeout(() => {
            popup.classList.add("active");
        }, 1500);

    }

    // Success message
    if (floatingForm && popupStatus) {

        floatingForm.addEventListener(
            "submit",
            () => {

                popupStatus.className =
                    "popup-status success";

                popupStatus.textContent =
                    "Submitting your enquiry...";

                setTimeout(() => {

                    popupStatus.textContent =
                        "Thank you! Your enquiry has been submitted successfully.";

                    floatingForm.reset();

                    setTimeout(() => {
                        popup.classList.remove("active");
                    }, 2000);

                }, 1500);

            }
        );

    }
}

});