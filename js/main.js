const root = document.documentElement;
const header = document.querySelector(".site-header");
const themeToggle = document.querySelector(".theme-toggle");
const carousel = document.querySelector("[data-carousel]");
const prevButton = document.querySelector("[data-carousel-prev]");
const nextButton = document.querySelector("[data-carousel-next]");
const cursorDot = document.querySelector(".cursor-dot");
const cursorLabel = document.querySelector(".cursor-label");
const cursorLabelText = document.querySelector(".cursor-label__text");
const rotatingWord = document.querySelector("[data-rotating-word]");
const videoModal = document.querySelector("[data-video-modal]");
const videoModalPlayer = videoModal?.querySelector(".video-modal__player");
const videoModalTriggers = document.querySelectorAll("[data-video-modal-trigger]");
const videoModalCloseButtons = document.querySelectorAll("[data-video-modal-close]");
let lastFocusedElement = null;

// Theme is applied before paint in index.html; this keeps controls and storage in sync.
function setTheme(isDark, shouldStore = true) {
  root.classList.toggle("dark", isDark);
  themeToggle?.setAttribute("aria-pressed", String(isDark));
  themeToggle?.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");

  if (shouldStore) {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }
}

// Header border appears only after the page starts moving, keeping the hero clean.
function updateHeaderState() {
  header?.classList.toggle("is-scrolled", window.scrollY > 12);
}

// One card step keeps arrow navigation aligned with CSS snap points.
function getCardStep() {
  const firstCard = carousel?.querySelector(".project-card");
  if (!carousel || !firstCard) return 0;

  const styles = window.getComputedStyle(carousel);
  const gap = parseFloat(styles.columnGap || styles.gap || "0");
  return firstCard.getBoundingClientRect().width + gap;
}

function scrollProjects(direction) {
  carousel?.scrollBy({
    left: getCardStep() * direction,
    behavior: "smooth",
  });
}

function snapProjectsToNearest() {
  if (!carousel) return;

  const step = getCardStep();
  if (!step) return;

  carousel.scrollTo({
    left: Math.round(carousel.scrollLeft / step) * step,
    behavior: "smooth",
  });
}

function initProjectDrag() {
  if (!carousel) return;

  let isDragging = false;
  let didDrag = false;
  let suppressClickUntil = 0;
  let startX = 0;
  let startY = 0;
  let startScrollLeft = 0;
  let activePointerId = null;
  let hasPointerCapture = false;

  carousel.addEventListener("pointerdown", (event) => {
    if (event.button !== undefined && event.button !== 0) return;

    isDragging = true;
    didDrag = false;
    startX = event.clientX;
    startY = event.clientY;
    startScrollLeft = carousel.scrollLeft;
    activePointerId = event.pointerId;
    hasPointerCapture = false;
  });

  carousel.addEventListener(
    "pointermove",
    (event) => {
      if (!isDragging || event.pointerId !== activePointerId) return;

      const deltaX = event.clientX - startX;
      const deltaY = event.clientY - startY;

      if (!didDrag && Math.abs(deltaX) < 10) return;
      if (!didDrag && Math.abs(deltaY) >= Math.abs(deltaX)) return;

      didDrag = true;
      if (!hasPointerCapture) {
        carousel.setPointerCapture?.(event.pointerId);
        hasPointerCapture = true;
      }
      event.preventDefault();
      carousel.scrollLeft = startScrollLeft - deltaX;
    },
    { passive: false }
  );

  function endDrag(event) {
    if (!isDragging || event.pointerId !== activePointerId) return;

    isDragging = false;
    activePointerId = null;
    if (hasPointerCapture) {
      carousel.releasePointerCapture?.(event.pointerId);
      hasPointerCapture = false;
    }

    if (didDrag) {
      snapProjectsToNearest();
      suppressClickUntil = Date.now() + 250;
    }
  }

  carousel.addEventListener("pointerup", endDrag);
  carousel.addEventListener("pointercancel", endDrag);
  carousel.addEventListener("lostpointercapture", () => {
    if (!isDragging) return;

    isDragging = false;
    activePointerId = null;
    hasPointerCapture = false;

    if (didDrag) {
      snapProjectsToNearest();
      suppressClickUntil = Date.now() + 250;
    }
  });

  carousel.addEventListener(
    "click",
    (event) => {
      if (Date.now() > suppressClickUntil) {
        suppressClickUntil = 0;
        return;
      }

      // A real horizontal drag can emit a trailing click on the card anchor.
      // Cancel only that next click, then immediately restore normal navigation.
      event.preventDefault();
      event.stopPropagation();
      suppressClickUntil = 0;
      didDrag = false;
    },
    true
  );
}

function closeVideoModal() {
  if (!videoModal) return;

  videoModal.classList.remove("is-open");
  videoModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");

  if (videoModalPlayer) {
    videoModalPlayer.pause();
    videoModalPlayer.currentTime = 0;
  }

  lastFocusedElement?.focus?.();
  lastFocusedElement = null;
}

function openVideoModal() {
  if (!videoModal || !videoModalPlayer) return;

  lastFocusedElement = document.activeElement;
  videoModal.classList.add("is-open");
  videoModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  videoModalPlayer.currentTime = 0;

  // Autoplay is started in response to the card click, so browsers allow it
  // while keeping native controls available for desktop and mobile users.
  videoModalPlayer.play().catch(() => {
    videoModalPlayer.controls = true;
  });
}

function initVideoModal() {
  if (!videoModal || !videoModalTriggers.length) return;

  videoModalTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      openVideoModal();
    });
  });

  videoModalCloseButtons.forEach((button) => {
    button.addEventListener("click", closeVideoModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && videoModal.classList.contains("is-open")) {
      closeVideoModal();
    }
  });
}

// Scroll reveals recreate the original FadeIn component without framework code.
function initReveal() {
  const revealItems = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
  );

  revealItems.forEach((item) => observer.observe(item));
}

// The custom cursor preserves the current interaction language for precise pointers.
function initCursor() {
  if (!window.matchMedia("(pointer: fine)").matches || !cursorDot || !cursorLabel) return;

  let hovering = false;

  window.addEventListener("mousemove", (event) => {
    const x = `${event.clientX}px`;
    const y = `${event.clientY}px`;

    cursorDot.style.left = x;
    cursorDot.style.top = y;
    cursorLabel.style.left = x;
    cursorLabel.style.top = y;

    cursorDot.style.opacity = hovering ? "0" : "1";
    cursorLabel.style.opacity = hovering ? "1" : "0";
  });

  window.addEventListener("mouseover", (event) => {
    const target = event.target.closest("[data-cursor-text]");
    hovering = Boolean(target);

    if (target && cursorLabelText) {
      cursorLabelText.textContent = target.getAttribute("data-cursor-text");
    }

    cursorDot.style.opacity = hovering ? "0" : "1";
    cursorLabel.style.opacity = hovering ? "1" : "0";
  });

  document.addEventListener("mouseleave", () => {
    cursorDot.style.opacity = "0";
    cursorLabel.style.opacity = "0";
  });
}

function initRotatingWord() {
  if (!rotatingWord) return;

  const words = ["solve", "create", "explore", "imagine", "design"];
  const changeDelay = 2000;
  const transitionHalf = 250;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let wordIndex = 0;

  rotatingWord.textContent = words[wordIndex];

  window.setInterval(() => {
    const nextIndex = (wordIndex + 1) % words.length;

    if (reduceMotion.matches) {
      wordIndex = nextIndex;
      rotatingWord.textContent = words[wordIndex];
      return;
    }

    rotatingWord.classList.add("is-exiting");

    window.setTimeout(() => {
      wordIndex = nextIndex;
      rotatingWord.textContent = words[wordIndex];
      rotatingWord.classList.remove("is-exiting");
      rotatingWord.classList.add("is-entering");

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          rotatingWord.classList.remove("is-entering");
        });
      });
    }, transitionHalf);
  }, changeDelay);
}

const storedTheme = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
setTheme(storedTheme ? storedTheme === "dark" : prefersDark, false);

themeToggle?.addEventListener("click", () => {
  setTheme(!root.classList.contains("dark"));
});

prevButton?.addEventListener("click", () => scrollProjects(-1));
nextButton?.addEventListener("click", () => scrollProjects(1));

carousel?.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    scrollProjects(-1);
  }

  if (event.key === "ArrowRight") {
    event.preventDefault();
    scrollProjects(1);
  }
});

window.addEventListener("scroll", updateHeaderState, { passive: true });
updateHeaderState();
initProjectDrag();
initVideoModal();
initReveal();
initCursor();
initRotatingWord();
