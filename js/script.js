/* ============================================================
   THRIVENI ENTERPRISE — PRODUCTION SCRIPTS
   All functionality wrapped in DOMContentLoaded for safety.
   ============================================================ */

document.addEventListener("DOMContentLoaded", function() {

  // ---------- 1. STICKY NAVBAR ----------
  const navbar = document.getElementById("navbar");
  if (navbar) {
    window.addEventListener("scroll", function() {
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
      ".reveal, .reveal-left, .reveal-right"
    );
    if (!revealElements.length) return;

    const observer = new IntersectionObserver(
      function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target); // animate only once
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    revealElements.forEach(function(el) {
      observer.observe(el);
    });
  }
  initRevealAnimations();

  // ---------- 3. COUNTER ANIMATION FOR STATS ----------
  function animateCounters() {
    const counters = document.querySelectorAll(".counter[data-target]");
    if (!counters.length) return;

    const counterObserver = new IntersectionObserver(
      function(entries) {
        entries.forEach(function(entry) {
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
      { threshold: 0.5 }
    );

    counters.forEach(function(counter) {
      counterObserver.observe(counter);
    });
  }
  animateCounters();

  // ---------- 4. FAQ ACCORDION ----------
  function initFaqAccordion() {
    const faqItems = document.querySelectorAll(".faq-item");
    if (!faqItems.length) return;

    faqItems.forEach(function(item) {
      const question = item.querySelector(".faq-question");
      if (!question) return;

      question.addEventListener("click", function() {
        // Close all other items
        faqItems.forEach(function(other) {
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

    // Update card width on resize and re-position
    function updateCardWidth() {
      cardWidth = cards[0].getBoundingClientRect().width;
      goToSlide(currentIndex);
    }

    // Build dots
    dotsContainer.innerHTML = "";
    for (let i = 0; i < cards.length; i++) {
      const dot = document.createElement("span");
      dot.classList.add("dot");
      if (i === 0) dot.classList.add("active");
      dot.addEventListener("click", function() {
        goToSlide(i);
      });
      dotsContainer.appendChild(dot);
    }

    function goToSlide(index) {
      currentIndex = index;
      track.style.transform = "translateX(-" + (currentIndex * cardWidth) + "px)";
      const dots = dotsContainer.querySelectorAll(".dot");
      dots.forEach(function(d, i) {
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

    // Pause on hover
    slider.addEventListener("mouseenter", stopAutoPlay);
    slider.addEventListener("mouseleave", startAutoPlay);

    // Touch support
    let touchStartX = 0;
    track.addEventListener(
      "touchstart",
      function(e) {
        touchStartX = e.changedTouches[0].screenX;
        stopAutoPlay();
      },
      { passive: true }
    );
    track.addEventListener("touchend", function(e) {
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

  // Initialize sliders if they exist
  if (document.getElementById("testimonialSlider")) {
    initSlider("testimonialSlider", "testimonialTrack", "testimonialDots");
  }
  if (document.getElementById("projectSlider")) {
    initSlider("projectSlider", "projectTrack", "projectDots");
  }

  // ---------- 6. BACK-TO-TOP BUTTON ----------
  const backToTopBtn = document.getElementById("backToTop");
  if (backToTopBtn) {
    window.addEventListener("scroll", function() {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add("visible");
      } else {
        backToTopBtn.classList.remove("visible");
      }
    });
    backToTopBtn.addEventListener("click", function() {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ---------- 7. ACTIVE NAV LINK HIGHLIGHTING ----------
  function setActiveNavLink() {
    const currentPath = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-link").forEach(function(link) {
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
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener("click", function(e) {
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
        monthlyBillResult.textContent = "₹" + monthlyBill.toLocaleString("en-IN");
      if (annualSavingsResult)
        annualSavingsResult.textContent = "₹" + Math.round(annualSavings).toLocaleString("en-IN");

      updateSliderBackground(unitsSlider);
      updateSliderBackground(rateSlider);
    }

    calculate();
    unitsSlider.addEventListener("input", calculate);
    rateSlider.addEventListener("input", calculate);
  }
  initSolarCalculator();

  // ---------- 10. MOBILE HAMBURGER MENU ENGINE ----------
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", function(e) {
      e.stopPropagation(); // prevent immediate closing
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
    });

    // Close menu when clicking outside
    document.addEventListener("click", function(e) {
      if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
      }
    });

    // Close menu when a link is clicked
    navMenu.querySelectorAll("a").forEach(function(link) {
      link.addEventListener("click", function() {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
      });
    });
  }

  // ---------- 11. CONTACT FORM (Home & Contact pages) ----------
  const leadForm = document.getElementById("leadForm");
  const formStatus = document.getElementById("formStatus");

  if (leadForm && formStatus) {
    leadForm.addEventListener("submit", function(event) {
      const phone = document.getElementById("customerPhone")?.value.trim();
      const email = document.getElementById("customerEmail")?.value.trim();

      // Validate phone (10 digits)
      if (!/^[0-9]{10}$/.test(phone)) {
        formStatus.className = "form-status error";
        formStatus.textContent = "Please enter a valid 10-digit mobile number.";
        event.preventDefault();
        return;
      }

      // Validate email
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formStatus.className = "form-status error";
        formStatus.textContent = "Please enter a valid email address.";
        event.preventDefault();
        return;
      }

      // Show submitting status (feedback only; form will submit normally)
      formStatus.className = "form-status success";
      formStatus.textContent = "Submitting your enquiry...";

      // Optional: disable submit button to prevent double submission
      const submitBtn = leadForm.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      // The form will submit to the action URL (Google Apps Script) via iframe.
      // We will show success after a short delay assuming submission works.
      // Note: The actual form submission is handled by the browser.
      // We cannot reliably detect completion, so we show a success message after a timeout.
      // If you want to detect actual response, you'd need to listen to the iframe load event.
      setTimeout(function() {
        formStatus.className = "form-status success";
        formStatus.textContent = "Thank you! Your enquiry has been submitted successfully.";
        leadForm.reset();
        if (submitBtn) submitBtn.disabled = false;
      }, 1500);
    });
  }

  // ---------- 12. FLOATING CONTACT POPUP ----------
  const popup = document.getElementById("contactPopup");
  const openBtn = document.getElementById("openContactPopup");
  const closeBtn = document.getElementById("closeContactPopup");
  const floatingForm = document.getElementById("floatingLeadForm");
  const popupStatus = document.getElementById("popupStatus");

  if (popup && openBtn) {
    // Open popup
    openBtn.addEventListener("click", function() {
      popup.classList.add("active");
    });

    // Close popup
    if (closeBtn) {
      closeBtn.addEventListener("click", function() {
        popup.classList.remove("active");
      });
    }

    // Close on outside click
    popup.addEventListener("click", function(e) {
      if (e.target === popup) {
        popup.classList.remove("active");
      }
    });

    // Auto popup on Home + Contact pages
    const page = window.location.pathname.split("/").pop().toLowerCase();
    if (page === "" || page === "index.html" || page === "contact.html") {
      setTimeout(function() {
        popup.classList.add("active");
      }, 1500);
    }

    // Handle floating form submission
    if (floatingForm && popupStatus) {
      floatingForm.addEventListener("submit", function(event) {
        // Validation can be added here if needed, but we trust the HTML required attributes.
        // Show submitting status
        popupStatus.className = "popup-status success";
        popupStatus.textContent = "Submitting your enquiry...";

        // Disable submit button to prevent double submission
        const submitBtn = floatingForm.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.disabled = true;

        // After a timeout, show success, reset form, and close popup
        setTimeout(function() {
          popupStatus.textContent = "Thank you! Your enquiry has been submitted successfully.";
          floatingForm.reset();
          if (submitBtn) submitBtn.disabled = false;
          // Close popup after 2 more seconds
          setTimeout(function() {
            popup.classList.remove("active");
          }, 2000);
        }, 1500);
      });
    }
  }

}); // end DOMContentLoaded