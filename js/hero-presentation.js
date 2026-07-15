/* ================================================================================
 
 
   ================================================================================
   HERO-PRESENTATION.JS STARTS HERE — COPY/PASTE THE ENTIRE SECTION BELOW
   INTO YOUR ORIGINAL hero-presentation.js FILE
   ================================================================================
 
 
   ================================================================================ */
 
/* ============================================================
   THRIVENI ENTERPRISE — HERO MONITOR PRESENTATION CONTROLLER
   Controls: boot sequence, scene timeline/looping, progress
   dots, per-scene cursor/drawing/counter choreography, mouse
   parallax tilt, and scroll-based pause/resume.
 
   RULES THIS FILE FOLLOWS:
   - Never creates or removes DOM elements.
   - Only toggles classes, sets CSS custom properties, or
     updates text content of nodes that already exist in the
     markup.
   - All actual visual styling/motion lives in CSS; this file
     only decides WHEN things happen.
 
   Include this script AFTER script.js, once, on pages
   containing #home (currently just the homepage).
   ============================================================ */
 
(function () {
  "use strict";
 
  const screen = document.getElementById("presentation-screen");
  if (!screen) return; // Hero not present on this page — bail out safely.
 
  const assembly = document.getElementById("monitor-assembly");
  const heroSection = document.getElementById("home");
  const bootFill = document.getElementById("boot-progress-fill");
  const bootStatus = document.getElementById("boot-status-text");
  const glassSweep = document.getElementById("glass-sweep");
  const dots = document.querySelectorAll("#scene-progress-dots .scene-dot");
 
  const scenes = Array.from(
    screen.querySelectorAll(".screen-scene[data-scene]"),
  );
  const bootScene = screen.querySelector('.screen-scene[data-scene="boot"]');
  const storyScenes = scenes.filter(function (s) {
    return s.dataset.scene !== "boot";
  });
 
  // Respect reduced-motion preference: skip straight to a calm static state.
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
 
  /* ----------------------------------------------------------
     SECTION 0 — CONFIG
     Durations in milliseconds. Tweak freely without touching
     any of the logic below.
     ---------------------------------------------------------- */
  const CONFIG = {
    bootDuration: prefersReducedMotion ? 400 : 2200,
    sceneDuration: prefersReducedMotion ? 6000 : 7000, // time each story scene stays active
    sceneTransition: 900, // must roughly match the CSS crossfade duration
    bootStatusMessages: [
      { at: 0, text: "Starting up…" },
      { at: 0.35, text: "Loading workspace…" },
      { at: 0.7, text: "Preparing presentation…" },
      { at: 0.95, text: "Almost ready…" },
    ],
  };
 
  let currentSceneIndex = 0;
  let sceneTimerId = null;
  let isPaused = false;
 
  /* ----------------------------------------------------------
     SECTION 0.5 — SCENE-TIMER REGISTRY
     Every setTimeout/setInterval created by a scene's own
     choreography (drawing lines appearing, the AutoCAD
     crosshair sweeping, the cursor walking across the browser
     mockup, floors rising, etc.) is registered here so it can
     be cancelled in one place — either when a new scene starts
     (so two scenes' choreography can never overlap) or when the
     hero scrolls off-screen (so nothing keeps ticking in the
     background once the visitor can't see it).
     ---------------------------------------------------------- */
  let activeSceneTimers = [];
 
  function trackTimeout(callback, delay) {
    const id = window.setTimeout(function () {
      activeSceneTimers = activeSceneTimers.filter(function (t) {
        return t !== id;
      });
      callback();
    }, delay);
    activeSceneTimers.push(id);
    return id;
  }
 
  function trackInterval(callback, delay) {
    const id = window.setInterval(callback, delay);
    activeSceneTimers.push(id);
    return id;
  }
 
  function clearActiveSceneTimers() {
    activeSceneTimers.forEach(function (id) {
      window.clearTimeout(id);
      window.clearInterval(id);
    });
    activeSceneTimers = [];
  }
 
  /* ----------------------------------------------------------
     SECTION 1 — BOOT SEQUENCE
     Animates the progress bar + status text from 0% to 100%,
     then hands off to the scene loop once complete.
     ---------------------------------------------------------- */
  function runBootSequence() {
    const start = performance.now();
 
    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / CONFIG.bootDuration, 1);
 
      if (bootFill) {
        bootFill.style.width = (progress * 100).toFixed(1) + "%";
      }
 
      if (bootStatus) {
        for (let i = CONFIG.bootStatusMessages.length - 1; i >= 0; i--) {
          if (progress >= CONFIG.bootStatusMessages[i].at) {
            bootStatus.textContent = CONFIG.bootStatusMessages[i].text;
            break;
          }
        }
      }
 
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        finishBoot();
      }
    }
 
    requestAnimationFrame(tick);
  }
 
  function finishBoot() {
    screen.dataset.state = "desktop";
 
    if (bootScene) {
      bootScene.classList.remove("is-active");
      bootScene.classList.add("is-booted-out");
    }
 
    // Small glass "power-on" sweep — purely cosmetic, the CSS keyframe handles the motion.
    if (glassSweep) {
      glassSweep.classList.add("sweep-once");
    }
 
    // Begin the cinematic loop with the first story scene.
    activateScene(0, { immediate: true });
    startSceneLoop();
  }
 
  /* ----------------------------------------------------------
     SECTION 2 — SCENE TIMELINE / LOOP
     Crossfades between story scenes (AutoCAD → Solar → Web →
     Construction → repeat) on a fixed interval, and keeps the
     progress dots in sync with whichever scene is active.
     ---------------------------------------------------------- */
  function activateScene(index, opts) {
    opts = opts || {};
    const next = storyScenes[index];
    if (!next) return;
 
    // Starting a new scene always cancels any leftover timers
    // from whichever scene was running before it.
    clearActiveSceneTimers();
 
    storyScenes.forEach(function (scene, i) {
      if (i === index) return;
      scene.classList.remove("is-active");
      scene.classList.remove("is-entering");
    });
 
    if (opts.immediate) {
      next.classList.add("is-active");
    } else {
      next.classList.add("is-entering");
      // Force a reflow so the "entering" transition reliably triggers.
      void next.offsetWidth;
      next.classList.add("is-active");
      trackTimeout(function () {
        next.classList.remove("is-entering");
      }, CONFIG.sceneTransition);
    }
 
    updateProgressDots(next.dataset.scene);
    runSceneChoreography(next.dataset.scene);
    currentSceneIndex = index;
  }
 
  function goToNextScene() {
    const nextIndex = (currentSceneIndex + 1) % storyScenes.length;
    activateScene(nextIndex);
  }
 
  function startSceneLoop() {
    stopSceneLoop();
    sceneTimerId = window.setInterval(function () {
      if (!isPaused) goToNextScene();
    }, CONFIG.sceneDuration);
  }
 
  function stopSceneLoop() {
    if (sceneTimerId) {
      window.clearInterval(sceneTimerId);
      sceneTimerId = null;
    }
  }
 
  function updateProgressDots(sceneName) {
    dots.forEach(function (dot) {
      dot.classList.toggle("is-active", dot.dataset.dot === sceneName);
    });
  }
 
  /* ----------------------------------------------------------
     SECTION 3 — PER-SCENE MICRO-CHOREOGRAPHY
     Each scene gets a short internal sequence (drawing lines
     appearing, floors rising, metrics counting up, a cursor
     moving and clicking) driven purely by staggered class
     toggles and CSS custom-property writes. Every timer these
     create is registered via trackTimeout/trackInterval (see
     Section 0.5) so it's automatically cleaned up.
     ---------------------------------------------------------- */
  function runSceneChoreography(sceneName) {
    switch (sceneName) {
      case "autocad":
        choreographAutocad();
        break;
      case "solar":
        choreographSolar();
        break;
      case "web":
        choreographWeb();
        break;
      case "construction":
        choreographConstruction();
        break;
    }
  }
 
  // -- AutoCAD: reveal drawing elements one by one, sweep the crosshair --
  function choreographAutocad() {
    const drawing = document.getElementById("autocad-drawing");
    const crosshair = document.getElementById("autocad-crosshair");
    if (!drawing) return;
 
    const parts = drawing.querySelectorAll("[data-draw]");
    parts.forEach(function (el) {
      el.classList.remove("is-drawn");
    });
 
    parts.forEach(function (el, i) {
      trackTimeout(function () {
        el.classList.add("is-drawn");
      }, 150 * i);
    });
 
    if (crosshair) {
      const path = [
        { x: 20, y: 25 },
        { x: 65, y: 20 },
        { x: 70, y: 60 },
        { x: 30, y: 68 },
      ];
      let step = 0;
      const moveCrosshair = function () {
        const p = path[step % path.length];
        crosshair.style.setProperty("--cx", p.x + "%");
        crosshair.style.setProperty("--cy", p.y + "%");
        step++;
      };
      moveCrosshair();
      trackInterval(moveCrosshair, 900);
    }
  }
 
  // -- Solar: fill the metric bars, count up the output readout --
  function choreographSolar() {
    const fill1 = document.getElementById("metric-fill-1");
    const fill2 = document.getElementById("metric-fill-2");
    const readout = document.getElementById("solar-output-readout");
 
    if (fill1) fill1.style.setProperty("--fill", "0%");
    if (fill2) fill2.style.setProperty("--fill", "0%");
 
    window.requestAnimationFrame(function () {
      if (fill1) fill1.style.setProperty("--fill", "82%");
      if (fill2) fill2.style.setProperty("--fill", "64%");
    });
 
    if (readout) {
      const target = 6.4;
      const duration = 1600;
      const start = performance.now();
      function tick(now) {
        const p = Math.min((now - start) / duration, 1);
        readout.textContent = (target * p).toFixed(1) + " kW";
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
  }
 
  // -- Web design: walk a virtual cursor to a few natural stops and "click" one --
  function choreographWeb() {
    const cursor = document.getElementById("presentation-cursor");
    const body = document.getElementById("browser-body");
    const btnTarget = document.getElementById("mock-btn-target");
    if (!cursor || !body) return;
 
    const stops = [
      { x: 30, y: 20 },
      { x: 70, y: 45 },
      { x: 50, y: 62, click: !!btnTarget },
      { x: 20, y: 78 },
    ];
 
    let i = 0;
    cursor.classList.add("is-visible");
 
    function moveNext() {
      if (i >= stops.length) {
        cursor.classList.remove("is-visible");
        return;
      }
      const s = stops[i];
      cursor.style.setProperty("--cx", s.x + "%");
      cursor.style.setProperty("--cy", s.y + "%");
 
      if (s.click) {
        trackTimeout(function () {
          cursor.classList.add("is-clicking");
          if (btnTarget) btnTarget.classList.add("is-pressed");
          trackTimeout(function () {
            cursor.classList.remove("is-clicking");
            if (btnTarget) btnTarget.classList.remove("is-pressed");
          }, 220);
        }, 500);
      }
 
      i++;
      trackTimeout(moveNext, 1300);
    }
    moveNext();
  }
 
  // -- Construction: reveal foundation, floors, and roof in sequence --
  function choreographConstruction() {
    const structure = document.getElementById("building-structure");
    if (!structure) return;
 
    const parts = structure.querySelectorAll("[data-build]");
    parts.forEach(function (el) {
      el.classList.remove("is-built");
    });
 
    parts.forEach(function (el, i) {
      trackTimeout(function () {
        el.classList.add("is-built");
      }, 500 * i);
    });
  }
 
  /* ----------------------------------------------------------
     SECTION 4 — MOUSE PARALLAX
     The monitor assembly stays fixed in place; only a very
     subtle 3D tilt is applied via CSS custom properties, eased
     smoothly toward the pointer's position and automatically
     stopping once it settles (no motion, no cost, while the
     pointer isn't moving).
     ---------------------------------------------------------- */
  function initParallax() {
    if (prefersReducedMotion || !assembly || !heroSection) return;
 
    let rafId = null;
    let targetX = 0,
      targetY = 0,
      currentX = 0,
      currentY = 0;
 
    heroSection.addEventListener("mousemove", function (e) {
      const rect = heroSection.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = relX * 6; // max ~6deg tilt
      targetY = relY * -6;
 
      if (!rafId) rafId = requestAnimationFrame(applyParallax);
    });
 
    heroSection.addEventListener("mouseleave", function () {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = requestAnimationFrame(applyParallax);
    });
 
    function applyParallax() {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      assembly.style.setProperty("--tiltX", currentY.toFixed(2) + "deg");
      assembly.style.setProperty("--tiltY", currentX.toFixed(2) + "deg");
 
      if (
        Math.abs(targetX - currentX) > 0.01 ||
        Math.abs(targetY - currentY) > 0.01
      ) {
        rafId = requestAnimationFrame(applyParallax);
      } else {
        rafId = null;
      }
    }
  }
 
  /* ----------------------------------------------------------
     SECTION 5 — PAUSE WHILE OFFSCREEN
     Saves CPU and avoids a janky resume: the scene-advance loop
     stops entirely while the hero isn't visible, and any
     in-progress scene choreography timers are cancelled at the
     same moment rather than being left to finish in the
     background.
     ---------------------------------------------------------- */
  function initVisibilityPause() {
    if (!("IntersectionObserver" in window) || !heroSection) return;
 
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          isPaused = !entry.isIntersecting;
          if (!entry.isIntersecting) {
            clearActiveSceneTimers();
          }
        });
      },
      { threshold: 0.2 },
    );
    observer.observe(heroSection);
  }
 
  /* ----------------------------------------------------------
     SECTION 6 — INIT
     Kicks everything off once the DOM is ready: starts the
     parallax + visibility-pause listeners immediately, then
     either jumps straight to a calm static scene (reduced
     motion) or plays the full boot sequence.
     ---------------------------------------------------------- */
  function init() {
    initParallax();
    initVisibilityPause();
 
    if (prefersReducedMotion) {
      // Skip the boot animation, jump straight to a calm first scene, no looping.
      screen.dataset.state = "desktop";
      if (bootScene) bootScene.classList.remove("is-active");
      activateScene(0, { immediate: true });
      return;
    }
 
    runBootSequence();
  }
 
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
 
/* ============================================================
   END OF hero-presentation.js — SAVE THIS PART AS
   hero-presentation.js
   ============================================================ */