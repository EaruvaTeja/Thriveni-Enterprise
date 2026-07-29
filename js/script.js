/* ================================================================================
   THRIVENI ENTERPRISE — PRODUCTION-READY SCRIPTS (COMBINED DELIVERY FILE)
   ================================================================================
   This single file contains the final, production-ready versions of BOTH:
     1) script.js              (site-wide behaviour — navbar, forms, sliders, etc.)
     2) hero-presentation.js   (homepage hero "Apple monitor" animation controller)
 
   HOW TO USE THIS FILE
   --------------------
   Do NOT upload this file as-is to your project. It is a delivery/reference file
   containing two separate scripts back to back. Copy each half into its own real
   file, exactly where marked below:
 
     - Everything from the top down to the line that says
       "END OF script.js — SAVE THIS PART AS script.js"
       replaces the entire contents of your existing js/script.js.
 
     - Everything after the banner that says
       "HERO-PRESENTATION.JS STARTS HERE — COPY/PASTE THE ENTIRE SECTION BELOW
       INTO YOUR ORIGINAL hero-presentation.js FILE"
       replaces the entire contents of your existing js/hero-presentation.js.
 
   Both files keep loading in the same order as before:
     <script src="js/script.js"></script>
     <script src="js/hero-presentation.js"></script>
   ================================================================================ */

/* ================================================================================
   FILE 1 OF 2 — script.js
   ================================================================================ */

/* ============================================================
   THRIVENI ENTERPRISE — SITE-WIDE SCRIPTS
   Handles: sticky navbar, scroll-reveal animations, animated
   stats counters, FAQ accordion, testimonial slider, back-to-top
   button, active nav-link highlighting, smooth in-page scrolling,
   the solar savings calculator, the mobile hamburger menu, the
   main contact form, and the floating contact popup.
 
   All functionality is wrapped in a single DOMContentLoaded
   listener with defensive existence checks, so this one file can
   safely be shared across every page even if a given page doesn't
   contain every feature (e.g. only the popup form exists on
   about.html / services.html).
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {
  /* --------------------------------------------------------
     SHARED UTILITY — requestAnimationFrame throttle
     Wraps a function so it runs at most once per rendered
     frame, no matter how many times the underlying event
     (scroll / resize) actually fires. Used by every listener
     below that reacts to scrolling or resizing, to avoid
     forcing extra layout work more often than the screen can
     actually redraw.
     -------------------------------------------------------- */
  function rafThrottle(fn) {
    let ticking = false;
    return function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(function () {
          fn();
          ticking = false;
        });
      }
    };
  }

  /* --------------------------------------------------------
     SHARED UTILITY — phone number cleanup
     Strips spaces, hyphens, and parentheses so a visitor who
     types "970-461 8853" or "(970) 461 8853" is still accepted
     as a valid 10-digit number. Deliberately does NOT touch a
     leading "+" or country code — a number that still isn't
     exactly 10 digits after this cleanup is genuinely invalid,
     not just badly formatted.
     -------------------------------------------------------- */
  function cleanPhoneNumber(rawValue) {
    return (rawValue || "").replace(/[\s\-()]/g, "").trim();
  }

  // ============================================================
  // SECTION 1 — STICKY NAVBAR
  // Adds a `.scrolled` class to the navbar once the visitor has
  // scrolled past the hero section, so the navbar only gets its
  // solid background/shadow when it's actually needed. Both the
  // scroll and resize listeners are rAF-throttled and passive so
  // they never block or slow down the browser's own scrolling.
  // ============================================================
  const navbar = document.getElementById("navbar");
  const primaryHero = document.querySelector(
    ".hero, .about-hero, .services-hero, .contact-hero",
  );

  function updateNavbarState() {
    if (!navbar) return;

    const heroRect = primaryHero ? primaryHero.getBoundingClientRect() : null;
    const heroVisible = heroRect
      ? heroRect.top < window.innerHeight * 0.8 && heroRect.bottom > 80
      : false;

    if (window.scrollY > 50 && !heroVisible) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  if (navbar) {
    const throttledNavbarUpdate = rafThrottle(updateNavbarState);
    window.addEventListener("scroll", throttledNavbarUpdate, { passive: true });
    window.addEventListener("resize", throttledNavbarUpdate);
    updateNavbarState();
  }

  // ============================================================
  // SECTION 2 — SCROLL-REVEAL ANIMATION SYSTEM
  // Fades/slides elements with `.reveal`, `.reveal-left`, or
  // `.reveal-right` into place the first time they scroll into
  // view, then stops observing them (they only ever animate once).
  // ============================================================
  function initRevealAnimations() {
    const revealElements = document.querySelectorAll(
      ".reveal, .reveal-left, .reveal-right",
    );
    if (!revealElements.length) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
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

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  }
  initRevealAnimations();

  // ============================================================
  // SECTION 3 — ANIMATED STATS COUNTERS
  // Counts each `.counter[data-target]` element up from 0 to its
  // target value once it scrolls into view, using
  // requestAnimationFrame for smooth, efficient updates.
  // ============================================================
  function animateCounters() {
    const counters = document.querySelectorAll(".counter[data-target]");
    if (!counters.length) return;

    const counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const counter = entry.target;
            const target = parseFloat(counter.getAttribute("data-target"));
            const duration = 2000; // 2 seconds
            const stepTime = 20;
            const steps = duration / stepTime;
            let current = 0;
            const increment = target / steps;

            function updateCounter() {
              current += increment;
              if (current < target) {
                counter.textContent =
                  target % 1 !== 0 ? current.toFixed(1) : Math.floor(current);
                requestAnimationFrame(updateCounter);
              } else {
                counter.textContent =
                  target % 1 !== 0 ? target.toFixed(1) : target;
              }
            }
            updateCounter();
            counterObserver.unobserve(counter);
          }
        });
      },
      { threshold: 0.5 },
    );

    counters.forEach(function (counter) {
      counterObserver.observe(counter);
    });
  }
  animateCounters();

  // ============================================================
  // SECTION 4 — FAQ ACCORDION
  // Opens one FAQ item at a time; opening a new item closes
  // whichever one was previously open, and keeps
  // aria-expanded in sync for screen readers.
  // ============================================================
  function initFaqAccordion() {
    const faqItems = document.querySelectorAll(".faq-item");
    if (!faqItems.length) return;

    faqItems.forEach(function (item, index) {
      const question = item.querySelector(".faq-question");
      const answer = item.querySelector(".faq-answer");
      if (!question || !answer) return;

      const answerId = "faq-answer-" + index;
      answer.id = answerId;
      question.setAttribute("aria-controls", answerId);

      question.addEventListener("click", function () {
        // Close all other items
        faqItems.forEach(function (other, otherIndex) {
          const otherQuestion = other.querySelector(".faq-question");
          if (other !== item) {
            other.classList.remove("active");
            if (otherQuestion) {
              otherQuestion.setAttribute("aria-expanded", "false");
            }
          }
        });

        // Toggle current item
        const isExpanded = question.getAttribute("aria-expanded") === "true";
        question.setAttribute("aria-expanded", !isExpanded);
        item.classList.toggle("active");
      });
    });
  }
  initFaqAccordion();

  // ============================================================
  // SECTION 5 — TESTIMONIAL SLIDER (autoplay + dots + swipe)
  // A small reusable slider engine. On mobile it becomes a
  // swipeable, auto-advancing carousel; on desktop/tablet it
  // stays a static grid (the transform is reset to translateX(0)
  // and autoplay is stopped, matching the desktop CSS layout).
  // The resize listener is rAF-throttled for the same reason as
  // the navbar's in Section 1.
  // ============================================================
  function initSlider(sliderId, trackId, dotsId) {
    const slider = document.getElementById(sliderId);
    const track = document.getElementById(trackId);
    const dotsContainer = document.getElementById(dotsId);
    if (!slider || !track || !dotsContainer) return;

    const cards = Array.from(track.children);
    if (!cards.length) return;

    let currentIndex = 0;
    let autoPlayInterval;
    let isMobileViewport = window.innerWidth <= 768;
    let cardWidth = cards[0].getBoundingClientRect().width;
    const gap = parseFloat(window.getComputedStyle(track).gap) || 0;

    function getStepWidth() {
      const firstCard = cards[0];
      const firstCardWidth = firstCard.getBoundingClientRect().width;
      return firstCardWidth + gap;
    }

    // Recalculates card width after a resize and re-positions the track.
    function updateCardWidth() {
      isMobileViewport = window.innerWidth <= 768;
      cardWidth = getStepWidth();
      if (isMobileViewport) {
        goToSlide(currentIndex);
      } else {
        stopAutoPlay();
        track.style.transform = "translateX(0)";
      }
    }

    // Build the dot indicators.
    dotsContainer.innerHTML = "";
    for (let i = 0; i < cards.length; i++) {
      const dot = document.createElement("button");
      dot.classList.add("dot");
      dot.setAttribute("type", "button");
      dot.setAttribute(
        "aria-label",
        "Go to slide " + (i + 1) + " of " + cards.length,
      );
      if (i === 0) dot.classList.add("active");
      dot.addEventListener("click", function () {
        currentIndex = i;
        if (isMobileViewport) {
          goToSlide(i);
        }
      });
      dotsContainer.appendChild(dot);
    }

    function goToSlide(index) {
      currentIndex = index;

      if (!isMobileViewport) {
        track.style.transform = "translateX(0)";
      } else {
        track.style.transform =
          "translateX(-" + currentIndex * cardWidth + "px)";
      }

      const dots = dotsContainer.querySelectorAll(".dot");
      dots.forEach(function (d, i) {
        d.classList.toggle("active", i === index);
      });
    }

    function nextSlide() {
      if (!isMobileViewport) return;
      currentIndex = (currentIndex + 1) % cards.length;
      goToSlide(currentIndex);
    }

    function startAutoPlay() {
      if (!isMobileViewport) return;
      stopAutoPlay();
      autoPlayInterval = setInterval(nextSlide, 4000);
    }

    function stopAutoPlay() {
      clearInterval(autoPlayInterval);
    }

    goToSlide(0);
    startAutoPlay();

    // Pause autoplay while a pointer is hovering the slider.
    slider.addEventListener("mouseenter", stopAutoPlay);
    slider.addEventListener("mouseleave", startAutoPlay);

    // Touch / swipe support.
    let touchStartX = 0;
    track.addEventListener(
      "touchstart",
      function (e) {
        touchStartX = e.changedTouches[0].screenX;
        stopAutoPlay();
      },
      { passive: true },
    );
    track.addEventListener("touchend", function (e) {
      const touchEndX = e.changedTouches[0].screenX;
      if (isMobileViewport) {
        if (touchStartX - touchEndX > 50) {
          nextSlide();
        } else if (touchEndX - touchStartX > 50) {
          currentIndex = (currentIndex - 1 + cards.length) % cards.length;
          goToSlide(currentIndex);
        }
        startAutoPlay();
      }
    });

    window.addEventListener("resize", rafThrottle(updateCardWidth));
  }

  // Initialise the testimonial slider if this page has one.
  if (document.getElementById("testimonialSlider")) {
    initSlider("testimonialSlider", "testimonialTrack", "testimonialDots");
  }

  // ============================================================
  // SECTION 6 — BACK-TO-TOP BUTTON
  // Shows the button once the visitor has scrolled past 300px,
  // hides it again near the top. Scroll listener is
  // rAF-throttled and passive to avoid any scroll-jank.
  // ============================================================
  const backToTopBtn = document.getElementById("backToTop");
  if (backToTopBtn) {
    const throttledBackToTopUpdate = rafThrottle(function () {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add("visible");
      } else {
        backToTopBtn.classList.remove("visible");
      }
    });
    window.addEventListener("scroll", throttledBackToTopUpdate, {
      passive: true,
    });
    backToTopBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ============================================================
  // SECTION 7 — ACTIVE NAV-LINK HIGHLIGHTING
  // Marks whichever nav link matches the current page as
  // `.active` on page load (runs once, no listeners needed).
  // ============================================================
  function setActiveNavLink() {
    const currentPath = window.location.pathname;
    document.querySelectorAll(".nav-link").forEach(function (link) {
      const href = link.getAttribute("href");
      if (href === currentPath) {
        link.classList.add("active");
      } else {
        link.classList.remove("active");
      }
    });
  }
  setActiveNavLink();

  // ============================================================
  // SECTION 8 — SMOOTH SCROLLING FOR IN-PAGE ANCHOR LINKS
  // Intercepts any `href="#..."` link, smooth-scrolls to the
  // target, and closes the mobile menu if it happens to be open.
  // ============================================================
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href").substring(1);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
        // Close mobile menu if open
        const navMenu = document.getElementById("navMenu");
        const hamburger = document.getElementById("hamburger");
        if (navMenu) navMenu.classList.remove("active");
        if (hamburger) hamburger.classList.remove("active");
      }
    });
  });

  // ============================================================
  // SECTION 9 — SOLAR SAVINGS CALCULATOR (dual slider)
  // Reads the two range sliders (monthly units + electricity
  // rate), computes an estimated monthly bill and annual solar
  // savings, and keeps each slider's fill percentage in sync via
  // a CSS custom property for the visual track-fill effect.
  // ============================================================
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

  // ============================================================
  // SECTION 10 — MOBILE HAMBURGER MENU
  // Opens/closes the mobile nav menu, and auto-closes it when a
  // visitor taps outside the menu or selects a nav link.
  // ============================================================
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", function (e) {
      e.stopPropagation(); // prevent the outside-click handler from firing immediately
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
      hamburger.setAttribute(
        "aria-expanded",
        navMenu.classList.contains("active"),
      );
    });

    // Close the menu when tapping anywhere outside it.
    document.addEventListener("click", function (e) {
      if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
        hamburger.setAttribute("aria-expanded", "false");
      }
    });

    // Close the menu once a nav link is chosen.
    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
        hamburger.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ============================================================
  // SECTION 11 — MAIN CONTACT FORM (Home & Contact pages)
  // Validates phone/email client-side, then submits via fetch()
  // as multipart form data (matching what the Apps Script backend
  // reads via e.parameter.*, and avoiding a CORS preflight, which
  // Apps Script does not support). The on-page message only ever
  // says "success" once the server has actually confirmed the
  // row was saved — never on a blind timer.
  //
  // Production hardening included:
  //   - 15s request timeout via AbortController, so a stalled
  //     network connection can't leave the form stuck on
  //     "Submitting..." forever.
  //   - Phone number is cleaned of spaces/dashes/parentheses
  //     before validation AND before the field is submitted, so
  //     client and server always validate the exact same string.
  //   - Status region is marked aria-live="polite" so screen
  //     reader users hear the result without moving focus.
  // ============================================================
  const leadForm = document.getElementById("leadForm");
  const formStatus = document.getElementById("formStatus");

  if (leadForm && formStatus) {
    formStatus.setAttribute("role", "status");
    formStatus.setAttribute("aria-live", "polite");

    leadForm.addEventListener("submit", function (event) {
      event.preventDefault(); // fetch() replaces the native/iframe submit entirely

      const phoneInput = document.getElementById("customerPhone");
      const emailInput = document.getElementById("customerEmail");

      const phone = cleanPhoneNumber(phoneInput ? phoneInput.value : "");
      const email = (emailInput ? emailInput.value : "").trim();

      // Write the cleaned value back so the exact same string that
      // passes validation here is what actually gets submitted.
      if (phoneInput) phoneInput.value = phone;

      if (!/^[0-9]{10}$/.test(phone)) {
        formStatus.className = "form-status error";
        formStatus.textContent = "Please enter a valid 10-digit mobile number.";
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formStatus.className = "form-status error";
        formStatus.textContent = "Please enter a valid email address.";
        return;
      }

      const submitBtn = leadForm.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      formStatus.className = "form-status success";
      formStatus.textContent = "Submitting your enquiry...";

      const controller = new AbortController();
      const timeoutId = window.setTimeout(function () {
        controller.abort();
      }, 15000);

      fetch(leadForm.action, {
        method: "POST",
        body: new FormData(leadForm),
        signal: controller.signal,
      })
        .then(function (res) {
          return res.json();
        })
        .then(function (data) {
          if (data && data.success === true) {
            formStatus.className = "form-status success";
            formStatus.textContent =
              "Successfully submitted, we will contact you soon!";
            leadForm.reset();
          } else {
            formStatus.className = "form-status error";
            formStatus.textContent =
              "Failed, please try again or WhatsApp/Email us directly.";
            console.error("Lead form rejected by server:", data && data.error);
          }
        })
        .catch(function (err) {
          formStatus.className = "form-status error";
          formStatus.textContent =
            err && err.name === "AbortError"
              ? "The request took too long. Please check your connection and try again, or WhatsApp/Email us directly."
              : "Failed, please try again or WhatsApp/Email us directly.";
          console.error("Lead form network error:", err);
        })
        .finally(function () {
          window.clearTimeout(timeoutId);
          if (submitBtn) submitBtn.disabled = false;
        });
    });
  }

  // ============================================================
  // SECTION 12 — FLOATING CONTACT POPUP
  // Handles opening/closing the popup (via its own button, the
  // close button, an outside click, and an 8-second auto-open on
  // the Home/Contact pages), plus its own contact form submission
  // — same fetch()-based, real success/failure handling and
  // hardening as Section 11's main form.
  // ============================================================
  const popup = document.getElementById("contactPopup");
  const openBtn = document.getElementById("openContactPopup");
  const closeBtn = document.getElementById("closeContactPopup");
  const floatingForm = document.getElementById("floatingLeadForm");
  const popupStatus = document.getElementById("popupStatus");

  if (popup && openBtn) {
    let popupTrigger = null;

    function openPopup() {
      popupTrigger = document.activeElement;
      popup.classList.add("active");
      var firstFocusable = popup.querySelector(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (firstFocusable) {
        firstFocusable.focus();
      }
    }

    function closePopup() {
      popup.classList.remove("active");
      if (popupTrigger && popupTrigger.focus) {
        popupTrigger.focus();
      }
      popupTrigger = null;
    }

    openBtn.addEventListener("click", openPopup);
    openBtn.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openPopup();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", closePopup);
    }

    // Clicking the dimmed backdrop (not the card itself) closes the popup.
    popup.addEventListener("click", function (e) {
      if (e.target === popup) {
        closePopup();
      }
    });

    // Close on Escape key.
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && popup.classList.contains("active")) {
        closePopup();
      }
    });

    // Auto-open once, 8 seconds after landing on the Home or Contact page.
    const page = window.location.pathname.split("/").pop().toLowerCase();
    if (page === "" || page === "contact") {
      window.setTimeout(function () {
        openPopup();
      }, 8000);
    }

    if (floatingForm && popupStatus) {
      popupStatus.setAttribute("role", "status");
      popupStatus.setAttribute("aria-live", "polite");

      floatingForm.addEventListener("submit", function (event) {
        event.preventDefault(); // fetch() replaces the native/iframe submit entirely

        const phoneInput = document.getElementById("popupCustomerPhone");
        const emailInput = document.getElementById("popupCustomerEmail");

        const phone = cleanPhoneNumber(phoneInput ? phoneInput.value : "");
        const email = (emailInput ? emailInput.value : "").trim();

        if (phoneInput) phoneInput.value = phone;

        if (!/^[0-9]{10}$/.test(phone)) {
          popupStatus.className = "popup-status error";
          popupStatus.textContent =
            "Please enter a valid 10-digit mobile number.";
          return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          popupStatus.className = "popup-status error";
          popupStatus.textContent = "Please enter a valid email address.";
          return;
        }

        const submitBtn = floatingForm.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.disabled = true;

        popupStatus.className = "popup-status success";
        popupStatus.textContent = "Submitting your enquiry...";

        const controller = new AbortController();
        const timeoutId = window.setTimeout(function () {
          controller.abort();
        }, 15000);

        fetch(floatingForm.action, {
          method: "POST",
          body: new FormData(floatingForm),
          signal: controller.signal,
        })
          .then(function (res) {
            return res.json();
          })
          .then(function (data) {
            if (data && data.success === true) {
              popupStatus.className = "popup-status success";
              popupStatus.textContent =
                "Successfully submitted, we will contact you soon!";
              floatingForm.reset();
              window.setTimeout(function () {
                popup.classList.remove("active");
              }, 2000);
            } else {
              popupStatus.className = "popup-status error";
              popupStatus.textContent =
                "Failed, please try again or WhatsApp/Email us directly.";
              console.error(
                "Popup form rejected by server:",
                data && data.error,
              );
            }
          })
          .catch(function (err) {
            popupStatus.className = "popup-status error";
            popupStatus.textContent =
              err && err.name === "AbortError"
                ? "The request took too long. Please check your connection and try again, or WhatsApp/Email us directly."
                : "Failed, please try again or WhatsApp/Email us directly.";
            console.error("Popup form network error:", err);
          })
          .finally(function () {
            window.clearTimeout(timeoutId);
            if (submitBtn) submitBtn.disabled = false;
          });
      });
    }
  }
}); // end DOMContentLoaded

/* ============================================================
   END OF script.js — SAVE THIS PART AS script.js
   ============================================================ */
