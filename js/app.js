/**
 * BIRTHDAY GIFT PROCUREMENT — ASSIGNMENT 001 (BG-001)
 * Reusable product card renderer, metadata hydration, and stepped section navigation.
 */

(function () {
  "use strict";

  const FALLBACK_IMAGES = {
    watch: "assets/images/watches/watch-placeholder-1.svg",
    backpack: "assets/images/backpacks/backpack-placeholder-1.svg"
  };

  const EXIT_DURATION_MS = 200;

  /**
   * Populates the Assignment Overview metadata from window.ASSIGNMENT_DATA.meta.
   */
  function renderAssignmentMeta(meta) {
    if (!meta) return;

    const fieldMap = {
      "meta-title": meta.assignmentTitle,
      "meta-number": meta.assignmentNumber,
      "meta-issued-by": meta.issuedBy,
      "meta-assigned-to": meta.assignedTo,
      "meta-deadline": meta.submissionDeadline,
      "meta-status-text": meta.assignmentStatus,
      "header-status-pill": meta.assignmentStatus
    };

    Object.entries(fieldMap).forEach(([elementId, value]) => {
      const el = document.getElementById(elementId);
      if (el && typeof value === "string" && value.trim().length > 0) {
        el.textContent = value;
      }
    });
  }

  /**
   * Builds a single reusable product card DOM element.
   */
  function createProductCard(product, category) {
    const card = document.createElement("article");
    card.className = "product-card";

    // Media wrapper
    const media = document.createElement("div");
    media.className = "product-card__media";

    const img = document.createElement("img");
    img.className = "product-card__img";
    img.src = product.image || FALLBACK_IMAGES[category];
    img.alt = product.name || "Reference item";
    img.loading = "lazy";
    img.addEventListener("error", () => {
      const fallback = FALLBACK_IMAGES[category];
      if (img.getAttribute("src") !== fallback) {
        img.src = fallback;
      }
    });
    media.appendChild(img);

    if (product.id) {
      const refBadge = document.createElement("span");
      refBadge.className = "product-card__ref";
      refBadge.textContent = product.id;
      media.appendChild(refBadge);
    }

    // Body wrapper
    const body = document.createElement("div");
    body.className = "product-card__body";

    const name = document.createElement("h4");
    name.className = "product-card__name";
    name.textContent = product.name || "Untitled Reference";
    body.appendChild(name);

    const price = document.createElement("p");
    price.className = "product-card__price";
    price.textContent = product.price || "Price TBD";
    body.appendChild(price);

    // Optional external product link
    if (typeof product.link === "string" && product.link.trim().length > 0) {
      const actions = document.createElement("div");
      actions.className = "product-card__actions";

      const link = document.createElement("a");
      link.className = "product-card__link";
      link.href = product.link.trim();
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "View Reference \u2197";

      actions.appendChild(link);
      body.appendChild(actions);
    }

    card.appendChild(media);
    card.appendChild(body);
    return card;
  }

  /**
   * Renders a list of reference items into a target grid container.
   */
  function renderCatalogue({ items, gridId, countId, category }) {
    const grid = document.getElementById(gridId);
    const countEl = document.getElementById(countId);
    if (!grid) return;

    const list = Array.isArray(items) ? items : [];
    grid.replaceChildren();

    if (countEl) {
      countEl.textContent = `${list.length} ${list.length === 1 ? "Item" : "Items"}`;
    }

    if (list.length === 0) {
      const emptyState = document.createElement("div");
      emptyState.className = "catalogue-empty";
      emptyState.textContent = "No reference items currently listed in js/catalogue.js.";
      grid.appendChild(emptyState);
      return;
    }

    const fragment = document.createDocumentFragment();
    list.forEach((item) => {
      fragment.appendChild(createProductCard(item, category));
    });
    grid.appendChild(fragment);
  }

  /**
   * Formats zero-padded step numbers (e.g., 01, 02).
   */
  function padStep(num) {
    return String(num).padStart(2, "0");
  }

  /**
   * Initializes stepped Next / Back section navigation with directional animations.
   */
  function initStepNavigation() {
    const panels = Array.from(document.querySelectorAll(".step-panel"));
    if (panels.length === 0) return;

    const prevBtn = document.getElementById("prev-step-btn");
    const nextBtn = document.getElementById("next-step-btn");
    const prevLabel = document.getElementById("prev-step-label");
    const nextLabel = document.getElementById("next-step-label");
    const counterCurrent = document.getElementById("step-counter-current");
    const counterTotal = document.getElementById("step-counter-total");
    const progressLabel = document.getElementById("step-progress-label");
    const progressFill = document.getElementById("step-progress-fill");
    const progressStrip = document.querySelector(".step-progress");
    const dots = Array.from(document.querySelectorAll(".step-dot"));
    const navLinks = Array.from(document.querySelectorAll(".portal-nav a[data-step-index]"));
    const jumpLinks = Array.from(document.querySelectorAll("[data-jump-step]"));

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const totalSteps = panels.length;
    let currentStep = 0;
    let isTransitioning = false;

    if (counterTotal) {
      counterTotal.textContent = padStep(totalSteps);
    }

    function getStepTitle(index) {
      const panel = panels[index];
      return panel ? panel.dataset.stepTitle || `Section ${padStep(index + 1)}` : "";
    }

    function updateChrome(index) {
      const humanIndex = padStep(index + 1);
      const totalStr = padStep(totalSteps);
      const currentTitle = getStepTitle(index);

      if (counterCurrent) {
        counterCurrent.textContent = humanIndex;
      }

      if (progressLabel) {
        progressLabel.textContent = `SECTION ${humanIndex} OF ${totalStr} \u2014 ${currentTitle.toUpperCase()}`;
      }

      if (progressFill) {
        progressFill.style.width = `${((index + 1) / totalSteps) * 100}%`;
      }

      dots.forEach((dot, dotIdx) => {
        dot.classList.toggle("is-active", dotIdx === index);
        dot.classList.toggle("is-visited", dotIdx < index);
        dot.setAttribute("aria-selected", dotIdx === index ? "true" : "false");
      });

      navLinks.forEach((link) => {
        const linkIdx = Number(link.dataset.stepIndex);
        link.classList.toggle("is-active", linkIdx === index);
      });

      if (prevBtn) {
        prevBtn.disabled = index === 0;
      }
      if (prevLabel) {
        prevLabel.textContent = index === 0 ? "Start of Brief" : getStepTitle(index - 1);
      }

      if (nextBtn) {
        nextBtn.disabled = index === totalSteps - 1;
      }
      if (nextLabel) {
        nextLabel.textContent =
          index === totalSteps - 1 ? "End of Brief" : getStepTitle(index + 1);
      }
    }

    function scrollToAnchorOrTop(anchorId) {
      if (anchorId) {
        const anchorEl = document.getElementById(anchorId);
        if (anchorEl) {
          anchorEl.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
          return;
        }
      }

      if (progressStrip) {
        const rect = progressStrip.getBoundingClientRect();
        // Only scroll up if the user scrolled past the progress bar
        if (rect.top < 56) {
          window.scrollTo({
            top: Math.max(0, window.scrollY + rect.top - 72),
            behavior: prefersReducedMotion ? "auto" : "smooth"
          });
        }
      }
    }

    function clearAnimationClasses(panel) {
      panel.classList.remove(
        "is-entering-forward",
        "is-entering-backward",
        "is-leaving-forward",
        "is-leaving-backward"
      );
    }

    function goToStep(targetIndex, { anchorId = null, updateHash = true } = {}) {
      if (
        isTransitioning ||
        targetIndex < 0 ||
        targetIndex >= totalSteps ||
        targetIndex === currentStep
      ) {
        if (targetIndex === currentStep && anchorId) {
          scrollToAnchorOrTop(anchorId);
        }
        return;
      }

      const direction = targetIndex > currentStep ? "forward" : "backward";
      const outgoing = panels[currentStep];
      const incoming = panels[targetIndex];

      currentStep = targetIndex;
      updateChrome(currentStep);

      if (updateHash && incoming.id) {
        history.replaceState(null, "", `#${incoming.id}`);
      }

      if (prefersReducedMotion) {
        clearAnimationClasses(outgoing);
        outgoing.classList.remove("is-active");
        outgoing.hidden = true;

        clearAnimationClasses(incoming);
        incoming.hidden = false;
        incoming.classList.add("is-active");
        scrollToAnchorOrTop(anchorId);
        return;
      }

      isTransitioning = true;
      clearAnimationClasses(outgoing);
      outgoing.classList.remove("is-active");
      outgoing.classList.add(
        direction === "forward" ? "is-leaving-forward" : "is-leaving-backward"
      );

      window.setTimeout(() => {
        outgoing.hidden = true;
        clearAnimationClasses(outgoing);

        clearAnimationClasses(incoming);
        incoming.hidden = false;
        incoming.classList.add(
          "is-active",
          direction === "forward" ? "is-entering-forward" : "is-entering-backward"
        );

        scrollToAnchorOrTop(anchorId);

        window.setTimeout(() => {
          clearAnimationClasses(incoming);
          isTransitioning = false;
        }, 420);
      }, EXIT_DURATION_MS);
    }

    function resolveInitialStepFromHash() {
      const hash = window.location.hash.replace("#", "");
      if (!hash) return 0;

      if (hash === "watch-catalogue" || hash === "backpack-catalogue") {
        return 3;
      }

      const matchIndex = panels.findIndex((panel) => panel.id === hash);
      return matchIndex >= 0 ? matchIndex : 0;
    }

    // Event bindings
    if (prevBtn) {
      prevBtn.addEventListener("click", () => goToStep(currentStep - 1));
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => goToStep(currentStep + 1));
    }

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = Number(dot.dataset.stepIndex);
        goToStep(idx);
      });
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const idx = Number(link.dataset.stepIndex);
        goToStep(idx);
      });
    });

    jumpLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const idx = Number(link.dataset.jumpStep);
        const anchorId = link.dataset.jumpAnchor || null;
        goToStep(idx, { anchorId });
      });
    });

    // Keyboard Left / Right arrow navigation
    document.addEventListener("keydown", (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const tag = document.activeElement ? document.activeElement.tagName : "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (event.key === "ArrowRight") {
        goToStep(currentStep + 1);
      } else if (event.key === "ArrowLeft") {
        goToStep(currentStep - 1);
      }
    });

    // Initialize initial step without transition delay
    const initialIndex = resolveInitialStepFromHash();
    panels.forEach((panel, idx) => {
      const active = idx === initialIndex;
      panel.hidden = !active;
      panel.classList.toggle("is-active", active);
    });
    currentStep = initialIndex;
    updateChrome(currentStep);

    const initialHash = window.location.hash.replace("#", "");
    if (initialHash === "watch-catalogue" || initialHash === "backpack-catalogue") {
      scrollToAnchorOrTop(initialHash);
    }
  }

  function init() {
    const data = window.ASSIGNMENT_DATA || {};

    renderAssignmentMeta(data.meta);

    renderCatalogue({
      items: data.watches,
      gridId: "watch-grid",
      countId: "watch-count",
      category: "watch"
    });

    renderCatalogue({
      items: data.backpacks,
      gridId: "backpack-grid",
      countId: "backpack-count",
      category: "backpack"
    });

    initStepNavigation();

    const printBtn = document.getElementById("print-brief-btn");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
